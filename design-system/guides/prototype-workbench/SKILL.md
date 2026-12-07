---
name: prototype-workbench
description: Create an editable UI prototype or temporary component preview to test a flow, explore variants, or stress-test real states before changing production.
---

# Prototype Workbench

1. Pick a decision to test and the smallest prototype that can answer it. A screen sketch can test hierarchy. Use working controls when the question is about interaction, state, or recovery.
2. Use existing components and tokens. If the project has a component schema, validate generated screens against it before rendering. Keep sample data visibly separate from production data.
3. Show the states relevant to the decision, such as first use, loading, empty, error, restricted, or a long result. If comparing variants, hold the task and content steady and change the design choice under discussion.
4. Make real controls work for the path being tested. Consider a small state switcher when it helps someone compare multiple cases. Check the critical path, narrow layout, and the hardest realistic content.
5. Deliver the editable source and a preview when available. Mark mocked behavior and limits. Keep temporary preview routes out of shipped navigation unless the project calls for them.

## Before building

- **Ask only what changes the build.** At most five questions, each with a recommended answer filled in. If nothing is unresolved, state your inferences in one line and start.
- **State the system in one sentence** (background, type, accent, layout approach) so redirecting costs nothing.
- **Read before redesigning.** Screenshot first, then write four lines: what the page is for, what works and stays, what looks generated, and what is broken.
- **Choose a redesign depth and don't blend.** Full keeps content and wiring and changes system and composition. Restyle keeps the layout. Polish fixes only named defects; if it finds the concept wrong, recommend a full redesign instead. Never drop an id, name, route or test hook.
- **Split each reference three ways:** what to keep (density, rhythm, material), what to change (subject, copy, layout), and what not to copy (logos, claims, screenshots).

## While building

- **Greybox first.** Share an early wireframe, say it is one, and refine once the structure is agreed. Then build the nav and first screen, review them, and build the rest.
- **Variants differ on a named axis:** layout, density, personality, motion or interaction model. Every variant fully works with realistic content.
- **A tweaks panel instead of extra files.** A small floating panel for the 3 or 4 most useful variables (accent, type scale, density, layout variant), with defaults in one marked block.
- **Version significant revisions as new files** (screen-v2) so the earlier one stays viewable. Save the current screen or step so a refresh keeps the person's place.
- **Keep prototype controls away from product UI.** Viewport pickers, state switchers and toggles never look like part of the product, and the picker is never itself a design option.
- **Sample data looks like samples.** example.com, round amounts, obvious placeholder names. Totals add up and dates run in order. Never a figure a viewer could take as a real claim.
- **Leave missing facts as visible blanks:** a muted, dash-outlined slot like "Venue to be announced", at most two per page, each listed in the handoff. A link with no known URL points to the section that does that job, never an invented route.

## Review

- **Review in a fresh context.** A reviewer with no build history starts with a verdict: retake screenshots, rebuild, fix or ship. One fix batch and at most one confirming round. When several reviewers run, each scores only its own area and names at least one must-fix.

For loading, empty, error and form states, see [Product states](../product-states/SKILL.md).
