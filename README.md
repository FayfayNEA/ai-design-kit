# AI Design Kit

A small design system built to be **read and generated from by an AI coding tool**, not just documented for humans.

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

## Design skills

Choose the skill that fits the deliverable. Agent tools that support project skills can load them from `.agents/skills/`.

| Skill | Use it for |
| --- | --- |
| [Design direction](.agents/skills/design-direction/SKILL.md) | Visual concepts, hierarchy, and product-specific art direction |
| [Interface motion](.agents/skills/interface-motion/SKILL.md) | Transitions, gestures, interruption, and reduced motion |
| [Prototype workbench](.agents/skills/prototype-workbench/SKILL.md) | Editable prototypes, component states, and design comparisons |
| [Diagram storytelling](.agents/skills/diagram-storytelling/SKILL.md) | Architecture, flows, and system explanations |
| [Presentation design](.agents/skills/presentation-design/SKILL.md) | Narrative, slide design, and export checks |
| [Reference rebuild](.agents/skills/reference-rebuild/SKILL.md) | Rebuilding authorized designs and verifying parity |

These six guides are independently written. They draw on ideas from [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [Hallmark](https://github.com/Nutlope/hallmark), [Emil Kowalski’s skills](https://github.com/emilkowalski/skills), [Open Design](https://github.com/nexu-io/open-design), [Diagram Design](https://github.com/cathrynlavery/diagram-design), [Archify](https://github.com/tt-a1i/archify), [Frontend Slides](https://github.com/zarazhangrui/frontend-slides), and the [reference rebuild workflow](https://github.com/JCodesMore/ai-website-cloner-template).

### Detailed interface checks

The kit also includes four skills for reviewing rendered interfaces:

- [Accessibility](.agents/skills/better-accessibility/SKILL.md) covers keyboard navigation, focus, forms, and screen-reader behavior.
- [Color](.agents/skills/better-colors/SKILL.md) covers measured contrast and semantic color-token audits.
- [Layout](.agents/skills/better-layout/SKILL.md) covers responsive layout, long translations, and right-to-left reading order.
- [Typography](.agents/skills/better-typography/SKILL.md) covers type scale, wrapping, truncation, and readable labels.

Use them as review guidance alongside the kit’s existing tokens and component schema. Apply recommendations through the kit’s declared vocabulary.

These four skills are copied from [Jakub Krehel’s skills repository at `1029583`](https://github.com/jakubkrehel/skills/tree/102958398bc713f27ac352d84c0d3efce0544e95). See the [upstream MIT license](.agents/skills/LICENSE-jakubkrehel).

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
