---
name: reference-rebuild
description: Rebuild an owned or authorized website or interface from a reference, or compare an implementation with an approved design. Use for layout, responsive behavior, and interaction parity.
---

# Reference Rebuild

1. Confirm which reference and routes are in scope and what needs to match. Use assets and copy the user owns or has permission to reuse. For other references, borrow general interaction ideas and create a distinct visual treatment.
2. Inspect the reference at desktop and mobile widths, around meaningful breakpoints, and in key states. Record which behavior comes from scroll, pointer, touch, keyboard, or time. Capture matched screenshots with viewport, position, and state noted.
3. Build using the destination's system and shared components. Preserve the approved content, navigation, and in-scope behavior. Use working controls and verify lazy media and sticky areas when they matter.
4. Compare the two renders at the same viewport, state, and scroll position. Correct large layout and wrapping differences first, then interaction details. Exercise the important path and run the project's normal build or checks.
5. Return the preview or source the user requested and identify meaningful differences or unverified states.

## Observing the reference

- **Each observation is one sample of a rule.** Read the declared values (computed styles, CSS variables, library settings) and vary width, height, input and state until you know what drives each change.
- **Sweep the width** from phone to wider than the design, narrowing in around each change. Max-width caps only show on wide screens. A shrunk desktop screenshot is not a mobile reference.
- **Name the driver of every change:** scroll, click, hover, time or pointer. Scroll before clicking, so a pinned scroll scene isn't mistaken for tabs. A pinned scene needs its scroll distance and release point.
- **Use real input.** Wheel, touch, keyboard and pointer. Scripted scrolling skips handlers attached to those inputs.
- **Record page-wide behaviour** (smooth scrolling, snapping, cursor followers, page transitions) with its settings.

## Assets

- **Use the approved files themselves.** A font or icon with the same name from elsewhere has different metrics. Check each font file's real weights.
- **Verify every asset's bytes.** Record source URL and local path. Take the image actually displayed, at its largest rendered size and crop. Confirm type and dimensions: a ".png" can arrive as AVIF, and a successful response can be an error page.

## Building and comparing

- **Shared parts first,** with every observed state, before splitting section work. Rebuild clean components; minified bundles are evidence, not source.
- **Match first, adjust later.** No taste changes during the matching pass.
- **Fix the font before the widths.**
- **Repair order.** Compare only after fonts, media and reveals have settled. Geometry, then missing layers, then type and wrapping, then image crops, then spacing, then motion. Compare animated areas at start, mid-way and settled, including scrolling back up.
- **Test for stuck states.** Use controls mid-animation, navigate away and back. Motion never widens the page or leaves content hidden.
- **Done means both checks:** a clean production build and a rendered side-by-side comparison. Name any canvas or shader behaviour you didn't rebuild, and never claim pixel-perfect unchecked.
