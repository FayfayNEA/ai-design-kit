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

## Motion and demo video rules

These come from feedback on product demos, hero videos and step-by-step explainer clips. Use them with [What to reject](../what-to-reject/SKILL.md).

### Feel

- **Spring physics, not linear or default easing.** Motion should feel physical and calm. Subtle motion that helps focus beats motion that shows off.
- **Reveal as a device.** Something unclear that snaps to clarity, a "press render" moment, is a strong beat when it carries the point.
- **Speed up the boring parts.** If a process (a scan, an upload, a load) takes real time, run it faster in a demo so the outcome lands quickly. A failing case can run a little slower than a passing one so people can read it.

### Structure of a demo or explainer video

- **One or two ideas per video.** No storyline stitched across many beats.
- **One beat per step, and each step replaces the last.** No stacking cards, no slide-up pile.
- **Show the failure case,** not only the happy path, and keep it calm.
- **Never open on an empty frame.** Frame one is already the opening beat, and the loop returns to that beat rather than to a blank start. If a render lands empty, rotate the loop until it doesn't.
- **Idle steps rest at about 40% opacity.** The active step is full strength.
- **Neighbouring videos don't repeat the same gesture or move.** Vary them across a set.
- **Same size for the same thing.** A hand, device or character is drawn at one size across a series. Don't resize per video.

### What colour and status do in motion

- **The success colour only means it really went through.** A failing read never flashes success first. Show failure by the thing darkening or going grey, with plain copy like "Not a match". No red, no alarm.
- **No status tags** ("Saved", "Verified"), no per-step checkmarks, no connecting lines between steps, no floating logo chips, no decorative dots.
- **Plain, specific copy** on screen. One short line, not a caption explaining the animation.

### Delivery

- Deliver each video on its own, ready to drop into the design file, not as a local review page.
- Don't delete or overwrite a video that is already in use without asking.
