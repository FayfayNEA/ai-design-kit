# Design direction

Use this playbook for websites, product interfaces, prototypes, diagrams, and presentations. Start with the shared workflow below, then use the section that fits the work.

## What good design needs to do

Design to help someone understand a product, complete a task, or make a decision. Fix problems in the flow and information hierarchy before refining copy and visuals. Favor a simpler solution when it meets the same need. Make the tradeoffs visible when user goals, business needs, technical constraints, accessibility, or maintenance pull in different directions.

When design goals compete, use Fay’s order: user understanding, task completion, error prevention, accessibility, trust, performance, consistency, business value, then visual polish. Accessibility and legal requirements still apply. Review the work directly and explain what evidence supports the recommendation and where you’re making an assumption.

## Check the fit

- **Person and task.** Does it make sense to the intended audience in the moment they need it? Test the main path and how people recover if something goes wrong.
- **Product and brand.** Does the design feel specific to this product? Use its real content, approved assets, and established conventions. Keep a visual idea only if it helps tell the story or use the interface.
- **System and platform.** Does it belong with the surrounding screens, work with the platform’s interaction patterns, and hold up across screen sizes, content, and states? Reuse a component when it fits. Explain the gap before extending it.
- **Delivery.** Can the team build and maintain it? Match fidelity to the decision, call out implementation effort when it changes the recommendation, and deliver the editable source when the next person needs to work with it.

This approach comes from Fay’s [Product Design Mission](https://github.com/FayfayNEA/skills/blob/main/product-design-mission/SKILL.md) and [product design workflow](https://github.com/FayfayNEA/agents/blob/main/design/product-designer.md).

## Start with the audience and the job

1. Write down who this is for, what they need to understand or do, and what success looks like. Identify the strongest real material already available, such as product UI, an interaction, photography, or a verified result. List any missing content or proof that affects the design.
2. Decide whether the work is a refinement or a new direction. For a refinement, read the existing components, content, visual rules, and behavior before changing anything. For a new direction, describe the visual choices that support the brief. If two directions could work, compare them with the same real content.
3. Give the first view a clear point. Check whether one distinctive choice says something about this product or audience. If the same composition would work unchanged for an unrelated brief, look again at the product material before choosing a direction.
4. Pick the fidelity that answers the question. Sketch layout to settle hierarchy, build a working prototype to settle interaction, and polish the final artifact once the structure holds.

## Establish the visual system

- Use existing type, spacing, color, and component roles first. Decide which edges align, which groups belong together, and where the emphasis goes. Use a card, divider, badge, or label when it conveys a boundary, state, or information a reader needs.
- Define type roles around actual content. Check headings with realistic wrapping, numbers with changing lengths, and labels at the smallest supported size. Use contrast measured on the rendered foreground and background, including overlays and muted states.
- Link shared decisions to the project’s design system. Document a local exception next to the surface that needs it. When it appears on several surfaces, check the affected consumers before promoting it to a shared rule.
- If the project uses a schema or component contract, validate generated designs against it. When the brief requires a different behavior, document which component or token would need to change.

## Choose the approach for the deliverable

| Deliverable | Design for |
| --- | --- |
| **Website or landing page** | Say what the product or service does, give the visitor a clear next action, and build the page around real material. A demo, screenshot, or photograph can do more work than another grid of claims. Sequence sections around the questions a visitor needs answered. |
| **Product, app, or dashboard** | Prioritize the main task, recognizable controls, clear status, and an easy recovery path. Check loading, empty, success, error, and permission states that can really happen. Keep repeated actions quick and consider dense or long data before shrinking text. |
| **Prototype or component exploration** | Keep competing options comparable by holding content and task steady. Test the design choice with realistic sample data and the states that can expose a problem. Make the tested path interactive and deliver editable work with the mocked parts identified. |
| **Diagram** | Use a flow for choices, a sequence for timing, a state diagram for transitions, or an architecture view for boundaries and relationships. Trace factual relationships to source evidence. Separate the overview from detail when a single view gets crowded. |
| **Deck or presentation** | Decide whether it will be presented live or read alone. Give each slide one job, choose evidence that supports it, and check legibility at presentation size. Test exported files and provide an editable source when useful. |
| **Authorized rebuild** | Capture the reference at matched widths and states. Record what changes with scroll, pointer, touch, or time. Preserve the authorized assets and behavior, then compare the rendered result at matching viewport, scroll position, and state. |

## Make interactions clear

- Put the information people need at the point of action. Use labels that explain the result, give errors a way forward, and keep status clear when an action takes time. Use confirmed claims and approved assets. Mark invented examples as sample content.
- Use motion to show where something came from, what changed, or what happened after an action. Keep frequently repeated transitions quick. When someone reverses direction mid-transition, continue from the current position. Check focus and state during interaction, and keep feedback understandable with reduced motion enabled.
- Keep deliverables editable where it helps the next person. Separate the reusable design choices from a specific example so people can adjust the work without rebuilding it.

## Check the result

- Run the main task in the actual interface when available. Test a narrow and wide view and both sides of any breakpoint that changes the layout. Try long text and realistic data. Check rendered type, clipping, overflow, and after-load changes.
- Walk the main path with the keyboard and check focus visibility, dialog entry and return, and whether controls announce their purpose and state. Check reduced motion and contrast where applicable. For a static mockup, identify which checks still need a working build.
- When reviewing a revision, compare it with the base at matching widths and states. Separate a new regression from a pre-existing issue. Record a concrete reproduction, impact, and fix for each material finding. A screenshot, measurement, or short interaction recording is enough when it proves the point.
- Deliver the source or link the user asked for. Note which flows, sizes, or exports you checked and any limit that affects handoff.

## What to reject

Before handing anything off, run it against [What to reject](design-system/guides/what-to-reject/SKILL.md): one idea per screen, one strong move, colour only where it means something, calm failure states with no red, one corner radius, even spacing, and none of the tells that make work look generated (gradients, emojis, monospace micro-labels, stat triplets, decorative status chips). For motion and demo videos, see the rules at the end of [Interface motion](design-system/guides/interface-motion/SKILL.md).

## Optional collaboration

One person can use the full workflow. Add sub-agents only if parallel work would save time, such as separate desktop and mobile checks or reviewing independent sections. Give each the same brief and design rules, a distinct task, and a clear result to return. The person leading the work integrates the results and checks the finished design.

## Detailed references

Use the [design guides](design-system/guides/) when you need more detail on a specific deliverable or review. The four guides copied from [Jakub Krehel’s skills](https://github.com/jakubkrehel/skills/tree/102958398bc713f27ac352d84c0d3efce0544e95) include their [MIT license](design-system/guides/LICENSE-jakubkrehel).

The playbook is written in original wording. It draws from [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [Hallmark](https://github.com/Nutlope/hallmark), [Emil Kowalski’s skills](https://github.com/emilkowalski/skills), [Open Design](https://github.com/nexu-io/open-design), [Diagram Design](https://github.com/cathrynlavery/diagram-design), [Archify](https://github.com/tt-a1i/archify), [Frontend Slides](https://github.com/zarazhangrui/frontend-slides), and the [website rebuild workflow](https://github.com/JCodesMore/ai-website-cloner-template).
