"""
AI Design Kit — backend.

The point of this service is narrow: prove that the design system in
design-system/tokens.json and design-system/components.schema.json is a real,
machine-consumable contract — not just documentation. An LLM is given the
schema and tokens as its entire vocabulary, asked to describe a screen, and
its output is validated against the JSON Schema before it's ever trusted.
If the model hallucinates a field or component type that isn't in the
contract, generation fails loudly instead of silently rendering garbage.
"""

import json
import logging
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from jsonschema import Draft7Validator
from openai import OpenAI
from pydantic import BaseModel

load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)-8s | %(message)s", datefmt="%H:%M:%S")
logger = logging.getLogger("ai-design-kit")

DESIGN_SYSTEM_DIR = Path(__file__).parent.parent / "design-system"
TOKENS = json.loads((DESIGN_SYSTEM_DIR / "tokens.json").read_text())
COMPONENT_SCHEMA = json.loads((DESIGN_SYSTEM_DIR / "components.schema.json").read_text())
VALIDATOR = Draft7Validator(COMPONENT_SCHEMA)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = FastAPI(title="AI Design Kit")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


SYSTEM_PROMPT = f"""You are a UI generator constrained to a fixed design system. You may ONLY use \
component types and props defined in the JSON Schema below — there is no escape hatch to invent a \
new component type, add an undeclared prop, or emit raw HTML/CSS. If a screen idea needs something \
outside this vocabulary, approximate it with the closest available component instead of inventing one.

DESIGN TOKENS (colors, radius presets, named brand palettes) you may reference by name in `theme`:
{json.dumps(TOKENS, indent=2)}

COMPONENT SCHEMA — the complete, closed vocabulary. Every component you emit must validate against \
one of the `oneOf` branches under definitions.component:
{json.dumps(COMPONENT_SCHEMA, indent=2)}

Output ONLY a single JSON object matching the top-level schema (optional `theme`, required `screen` \
with `name` and `components`). No prose, no markdown fences, no commentary outside the JSON."""


class GenerateRequest(BaseModel):
    description: str


@app.post("/generate")
async def generate(req: GenerateRequest):
    if not req.description.strip():
        raise HTTPException(status_code=400, detail="description is required")

    logger.info("Generating screen for: %s", req.description[:120])

    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": req.description},
            ],
            temperature=0.4,
            max_tokens=2000,
        )
        spec = json.loads(response.choices[0].message.content)
    except Exception as e:
        logger.exception("Generation failed")
        raise HTTPException(status_code=502, detail=f"generation failed: {e}")

    errors = sorted(VALIDATOR.iter_errors(spec), key=lambda e: e.path)
    if errors:
        # This is the whole point of the demo: a hallucinated field or type gets
        # caught here instead of silently reaching the renderer.
        detail = [{"path": list(err.path), "message": err.message} for err in errors[:5]]
        logger.warning("Schema validation failed: %s", detail)
        raise HTTPException(status_code=422, detail={"error": "schema_validation_failed", "errors": detail})

    logger.info("Generated + validated screen %r with %d components",
                spec.get("screen", {}).get("name"), len(spec.get("screen", {}).get("components", [])))
    return spec


@app.get("/design-system")
async def get_design_system():
    """Expose the raw contract itself — the actual portable artifact."""
    return {"tokens": TOKENS, "componentSchema": COMPONENT_SCHEMA}


@app.get("/health")
async def health():
    return {"status": "ok"}
