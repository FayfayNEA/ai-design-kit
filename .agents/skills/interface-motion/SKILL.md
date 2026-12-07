---
name: interface-motion
description: Plan, build, or debug interaction motion for menus, dialogs, drag gestures, state changes, and page transitions. Use for interruptible motion, reduced motion, and performance checks.
---

# Interface Motion

- Name what the motion should communicate. It may show where a panel came from, acknowledge an action, or help someone follow a change in position. Keep repeat actions quick and give longer moments to interactions that need the explanation.
- Start with the project's motion primitives. Simple changes often need only a CSS transition. Use a gesture or spring model when the user can drag, release, or reverse while movement is in progress. Preserve continuity by reversing from the current rendered position.
- Prefer transform or opacity where they achieve the intended result. If motion stutters, reproduce it while the screen is busy and check a performance trace before tuning. Pay attention to transitions that trigger layout and expensive effects over large areas.
- Test entry and exit, rapid clicks, reversal, touch input, and keyboard focus. In reduced-motion mode, use a low-motion or immediate change while keeping the new state and outcome clear.
- Deliver the working interaction and name the paths or devices you actually tested.
