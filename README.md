# AI Design Kit

A design playbook and a machine-readable design system for websites, products, and other visual work.

Most component libraries are consumed by developers writing JSX by hand. This one is different: the tokens and component vocabulary are expressed as plain, portable JSON — a `tokens.json` and a `components.schema.json` — with no framework dependency. An LLM is handed that contract as its entire vocabulary, asked to describe a screen in plain English, and its output is **validated against the JSON Schema before it's ever trusted to render**. If the model hallucinates a field or a component type that isn't in the contract, generation fails loudly with the exact validation error — instead of silently reaching the renderer as broken or ungoverned UI.

That's the actual artifact: a governed, closed vocabulary that makes AI-generated UI safe to ship, not just fast to produce.

## Why this exists

Design systems built for AI-assisted workflows need a different shape than ones built for human developers:

- **Closed vocabulary, not open-ended freedom.** The component schema uses `oneOf` + `const` discriminants — an AI can only emit one of ~14 defined component types with their exact declared props. There's no way to invent a new component or slip in raw HTML/CSS.
- **Validation as a gate, not a suggestion.** Generation and rendering are two separate steps with a JSON Schema check between them. A hallucinated icon name or an extra undeclared prop is caught and surfaced as a structured error, not silently dropped or guessed at.
- **Tokens are portable, not React-specific.** `tokens.json` (colors, radius presets, spacing, named brand palettes) is plain JSON. The same file could drive a SwiftUI renderer, a Figma plugin, or a different framework entirely — the design system isn't welded to one rendering implementation.
- **Style is data, not code.** Asking for "a Linear-inspired dark theme" resolves to a named palette entry (`accent`, `mode`, `radius`) rather than the model improvising arbitrary hex values — theming is declarative and constrained, same as the components.

## Architecture

```
design-system/
  tokens.json              ← colors, radius presets, spacing, named brand palettes
  components.schema.json   ← the closed component vocabulary as JSON Schema

backend/
  main.py                  ← /generate: LLM call constrained by the schema above,
                              output validated with jsonschema before it's returned

frontend/
  src/DesignSystemRenderer.jsx   ← renders a validated spec — one function per
                                    schema-defined component, 1:1 with the contract
  src/App.jsx                    ← the demo: type a description, see it rendered
```

The renderer is intentionally dumb: every component it can draw exists because it's declared in `components.schema.json`. Adding a new component means updating the schema first — the contract drives the implementation, not the other way around.

## Design playbook

Start with [Design direction](DESIGN.md). It covers the full workflow for a website, product, prototype, diagram, or presentation. Use it solo, or involve sub-agents when help on distinct tasks would speed things up.

The [design guides](design-system/guides/) provide more detail on visual direction, motion, prototypes, diagrams, presentations, and authorized rebuilds, plus accessibility, color, layout, and typography checks.

## Running it

**Backend**
```bash
cd backend
python -m venv venv && source venv/Scripts/activate  # or venv/bin/activate on macOS/Linux
pip install -r requirements.txt
cp .env.example .env   # add your OPENAI_API_KEY
uvicorn main:app --port 8100
```

**Frontend**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the printed localhost URL, type a screen description (or click one of the example chips), and watch it generate — then click "Show generated spec (JSON)" to see the exact validated payload the model produced.

## What's deliberately out of scope

This is a demo of the *contract*, not a production design system. Fourteen components is enough to prove the mechanism (closed vocabulary → LLM generation → schema validation → deterministic render) without the demo becoming its own multi-week project. The same pattern scales to a much larger component set, multi-screen flows, and a real Figma-token pipeline — the interesting part is the validation gate in the middle, and that's fully real here, not mocked.
