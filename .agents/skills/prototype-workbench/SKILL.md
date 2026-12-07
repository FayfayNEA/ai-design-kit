---
name: prototype-workbench
description: Create an editable UI prototype or temporary component preview to test a flow, explore variants, or stress-test real states before changing production.
---

# Prototype Workbench

1. Pick a decision to test and the smallest prototype that can answer it. A screen sketch can test hierarchy. Use working controls when the question is about interaction, state, or recovery.
2. Use existing components and tokens. In the AI Design Kit, build generated screen specs from the declared component vocabulary and validate them against the schema before rendering. Keep sample data visibly separate from production data.
3. Show the states relevant to the decision, such as first use, loading, empty, error, restricted, or a long result. If comparing variants, hold the task and content steady and change the design choice under discussion.
4. Make real controls work for the path being tested. Consider a small state switcher when it helps someone compare multiple cases. Check the critical path, narrow layout, and the hardest realistic content.
5. Deliver the editable source and a preview when available. Mark mocked behavior and limits. Keep temporary preview routes out of shipped navigation unless the project calls for them.
