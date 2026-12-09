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

## Brief a motion reference

- Describe the trigger, which object moves, where it starts, what changes midway and where it settles. Identify what stays still. When reviewing a render, point to the first frame that diverges and describe the change there.
- Prototype the uncertain moment first. For a palm tutorial, compare the open hand, fingertip contact and confirmation at phone size. Play just that passage to check whether the gesture reads before rendering the full film.

Example brief: “Use the approved still for the grip and camera angle. Push in as the hand rises. Once the display and gesturing hand are both visible, hold the camera still. Keep the dots inside the display and the instruction above the illustration. Hold the joined dot before showing the check. At 402 px wide with sound off, can someone tell when to bring their fingers together?”

Adapted from [Raksha Tated’s walkthrough of briefing and refining an interaction](https://www.raksha.design/bytes/frontend-coding-with-agents).

## When to animate at all

- **Decide by how often it's seen.** Anything seen 100 or more times a day, or started from the keyboard, gets no animation. Things seen tens of times a day get a barely visible change. Modals, drawers and toasts get normal motion. Only rare or first-run moments get more.
- **Cast before timing.** Give each moving element a role. The lead moves first and travels furthest, supporting elements move less, decoration only fades, everything else stays still. If two elements both want to lead, the hierarchy is the problem.
- **One entrance per container.** If the panel slides in, its contents are already there. Never animate the parent and then stagger the children too.

## Timing and curves

- **Duration by element:** 100 to 160ms for press feedback, 125 to 200ms for tooltips and small popovers, 150 to 250ms for dropdowns, 200 to 500ms for modals and drawers. Other UI motion stays under 300ms. Explanatory or marketing motion can run longer.
- **Strong curves, chosen by job.** Entering or leaving: `cubic-bezier(0.23, 1, 0.32, 1)`. Moving or morphing on screen: `cubic-bezier(0.77, 0, 0.175, 1)`. Never ease-in on UI; it delays the first frames, which are the ones people watch.
- **Sheets.** A full-width sheet on a screen edge: `cubic-bezier(0.32, 0.72, 0, 1)` over 500ms. A small floating drawer: about 200ms with `cubic-bezier(0.165, 0.84, 0.44, 1)`.
- **Springs settle without overshoot by default** (bounce 0, about 0.3 to 0.4s). Add bounce of 0.1 to 0.3 only when a flick or drag supplied the force. Reference: reposition at damping 1.0 and 0.4s response, rotation 0.8 at 0.4s, sheet 0.8 at 0.3s.
- **One timing family per component.** A drawer's open, resize and content swap share one duration and easing family, or it reads as several objects.
- **Scale duration with distance** when a container resizes, clamped (for example 150 to 270ms at about 500px per second).
- **Exits are quicker and simpler** than entrances (enter 250ms, leave 200ms). Everything leaves at once, along the path it came in on.

## Entrances, presses and choreography

- **Never grow from nothing.** Entrances start at scale 0.9 to 0.97 with opacity 0, never scale 0.
- **Press feedback on pointer-down.** Scale to about 0.97 (between 0.95 and 0.98) over 100 to 160ms the moment it's pressed.
- **Grow from the trigger.** Popovers, menus and tooltips scale out from the control that opened them. Modals stay centred.
- **Tooltip warm-up.** The first tooltip waits. Once one is open, neighbours appear instantly.
- **Stagger budget.** Product UI: 30 to 80ms between items, whole group done in about 300ms, only the first handful staggered. A one-time hero can use 100 to 150ms steps. Delays shrink as the group goes on; equal delays tick like a metronome.
- **A leaving element gives up its space at once,** so neighbours close the gap during the exit, not after it.
- **Direction follows meaning.** Forward moves content left, back moves it right. Effects radiate from the point that was touched.
- **Accents land on the cause:** on the click, not the hover before it, finishing in the last fifth of the lead's movement.
- **Idle hint loops** first play after about 2.5s, repeat no more than every 6s, and stop while the person is interacting.
- **Blur hides a messy crossfade.** About 2px during the swap; keep animated blur under 20px. Frosted surfaces animate blur and scale together, not a flat fade.

## Gestures

- **Two phases of a drag.** While the finger is down the element follows 1:1 with no easing and keeps its grab offset. On release, a spring seeded with the finger's speed takes over.
- **Commit after about 10px** before locking a drag direction, and let a press be cancelled by dragging away.
- **Dismiss on distance or speed:** past about 40 to 50% of travel, or a flick faster than about 500px/s. Otherwise spring back quickly.
- **Throw to the projected point.** Estimate where momentum would carry it (deceleration about 0.998) and snap to the stop nearest that point.
- **Soft edges.** Past a boundary the element moves a fraction of the distance (elasticity about 0.2), with growing resistance. Never a dead stop.
- **One source of truth for linked motion.** Drive the backdrop fade and page push-back from the drag position so they stay in step when the gesture reverses.
- **No keyframes on anything interruptible.** Toasts, toggles and anything a gesture touches use transitions or springs, which continue from where they are.

## Reduced motion, hover and checks

- **Reduced motion means collapse, not delete.** Drop delays, travel and bounce; keep the opacity change; let groups appear together. A finger-tracked drag still tracks. Under reduced transparency, frosted surfaces turn solid.
- **Hover motion only for real pointers,** behind `(hover: hover) and (pointer: fine)`. A tap fires a false hover on touch.
- **No spinner or shimmer under 300ms.** The flash looks like a glitch.
- **Feel checks.** Play it at 2 to 5 times its duration and step frame by frame. Test gestures on a real 120Hz phone. Look again the next day.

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
