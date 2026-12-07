---
name: better-layout
description: Sets grouping, alignment, reading order, responsive structure and room for translated text, so a layout holds up when it is resized, translated or mirrored.
---

# Layout

This skill sets grouping, alignment, spacing and responsive structure. It then stress-tests that structure by resizing it, translating it and mirroring it for RTL.

Write every fix in the project's styling system. The numbers below apply only where the project has no spacing scale or density system; otherwise use its tokens. A finding needs a failure you can show, such as a clip, an overlap, a broken mirror or a misread group. A value that differs from these starting points is not one.

Hit areas and focus behavior belong to `better-accessibility`. Radius and shadows belong to `better-ui`, and animation to `better-motion`. Line length, text spacing and truncation mechanics belong to `better-typography`. The words themselves belong to `better-writing`.

## Group with space, not lines

Space groups first, background shapes second, separator lines last and only where space alone can't carry the structure. The gap between groups is at least 2× the gap within one, so `8px` inside a group means `16px` or more between groups. Recipes are in [grouping-and-alignment.md](grouping-and-alignment.md#group-with-space-not-lines).

## Keep controls distinct from content

Give every interactive element a background shape, a border, an underline or a consistent placement zone such as a toolbar. A control styled like the static text beside it does not read as a control. See [grouping-and-alignment.md](grouping-and-alignment.md#keep-controls-distinct-from-content).

## Align to shared edges

Pick a small set of alignment edges and put everything on them. Use one project spacing step per level of nesting, where `16px` is a useful default. See [grouping-and-alignment.md](grouping-and-alignment.md#align-to-shared-edges).

## Logical properties for anything that mirrors

Write direction-dependent layout as leading and trailing: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`. Reserve physical left and right for physical geometry such as safe-area insets. The mapping table and the RTL progression rules are in [grouping-and-alignment.md](grouping-and-alignment.md#logical-properties-for-anything-that-mirrors).

## Order by importance

The most important content sits near the top and the leading edge. Within a row, identifying content leads and metadata and actions trail. Visual order matches DOM order, so never move content out of source sequence with `order`, `row-reverse` or grid placement. See [grouping-and-alignment.md](grouping-and-alignment.md#order-by-importance).

## One primary action per view

Give each view one primary action. Once a view has more than 3 secondary actions, put them behind a menu. Prefer a short view that links deeper over one long view that shows everything at the top level. `better-colors` owns how color marks the primary action.

## Hint at hidden content

Every piece of off-screen or collapsed content needs a visible cue. Use the project's established cue, let the next item peek `16–32px` past the scroll edge or show a disclosure control.

A truncated value the user needs has a way to the full text: an expand control, a detail view or a tooltip that is also keyboard-reachable. Truncation mechanics are `better-typography`'s. Recipes are in [spacing-and-adaptivity.md](spacing-and-adaptivity.md#hint-at-hidden-content).

## Borderless controls need more clearance

Without an established density system, start with `12px` between adjacent bordered or filled controls. Leave `24px` between the visible glyphs of borderless text and icon controls, counting each button's own padding. Compact layouts may use less, as long as hit areas never overlap and the controls stay distinct. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#borderless-controls-need-more-clearance).

## Inset buttons from the edges

In content layouts, keep full-width buttons inside the layout margins, starting near `16px` inline on mobile. Edge-to-edge actions work when they follow established platform chrome, account for safe areas and stay distinguishable from system UI. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#inset-buttons-from-the-edges).

## Content bleeds, controls float

Backgrounds and media extend to the viewport edges. Controls and text stay inside the layout margins and safe areas. `env(safe-area-inset-*)` is non-zero only when the viewport meta includes `viewport-fit=cover`.

Content scrolls beneath sticky chrome. Set `scroll-padding-block-start` to the sticky header's height, so anchored targets and focused elements never land under it. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#content-bleeds-controls-float).

## Hold structure until it breaks

Breakpoints come from the content, not device presets. Keep the expanded layout until it stops fitting, then collapse. Prefer container queries for component-level adaptation, and test the smallest and largest supported sizes first. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#hold-structure-until-it-breaks).

## Say which children shrink

Flex items shrink by default, but never below their content's minimum width. A row that pairs a fixed-size item with text needs both defaults overridden.

Set `flex-shrink: 0` on icons, avatars, checkboxes and icon buttons, or a tight row squashes a circle into a capsule. It goes on the flex item, which is the wrapper when there is one.

Set `min-width: 0` on the child that holds text and `minmax(0, 1fr)` on a `1fr` grid track. Without them a long word, URL, ID or wide table pushes the layout past the viewport. Ellipsis and `overflow-wrap: break-word` do nothing in a flex child until it has `min-width: 0`. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#say-which-children-shrink).

## Plan for growth and clipping

Translated strings grow, and short ones grow proportionally more, so a one-word button label is the riskiest thing on the screen. Size text containers with `max-width` and `min-height`, never a fixed width or height, and let rows wrap. Test with pseudo-localization and one long-string locale such as German.

Never park a critical action where resizing, zoom or scrolling clips it. Keep it in the normal flow or in stable chrome. See [spacing-and-adaptivity.md](spacing-and-adaptivity.md#plan-for-growth-and-clipping).

## Before you finish

| Detection pattern | Fix |
| --- | --- |
| `grid-template-columns: … 1fr` on a track holding long text or a wide table | `minmax(0, 1fr)` |
| `text-overflow: ellipsis`, `truncate` or `overflow-wrap` on a flex child with no `min-width: 0` | `min-width: 0` on the flex child |
| `border-radius: 50%`, `rounded-full` or an `<svg>` on a flex child with no `flex-shrink: 0` | `flex-shrink: 0` on the flex item |
| `width: 100vw` | `width: 100%`; `100vw` includes the scrollbar and scrolls horizontally on desktop |
| `height: 100vh` on a full-height mobile pane | `100dvh` tracks the toolbar. The on-screen keyboard resizes only the visual viewport, so keep the bottom action in stable chrome |
| `height:` with a fixed length on a box holding text | `min-height`, or `max-height` with `overflow-y: auto` |
| `@media (max-width: …)` inside a reusable component | `@container` on the component's parent |
| `container-type: inline-size` on a flex item, inline-block or absolute element with no width | Give it a definite width; size containment collapses a shrink-to-fit box to zero |
| `env(safe-area-inset-*)` with no `viewport-fit=cover` in the viewport meta | Add it, or the insets resolve to `0` |
| `inset-inline-*` or `*-inline-*` combined with `safe-area-inset-left` or `-right` | Physical `left` or `right` with the matching inset, plus a `[dir="rtl"]` override |
| `float: left` on mirrored UI | `float: inline-start` |
| `translateX` or `background-position: left` on mirrored UI | A `[dir="rtl"]` override; neither has a logical form |
| Sticky header with no `scroll-padding-block-start` | Set it to the header height |

## Reporting

**Verification.** Without a browser, check logical properties in place of physical ones, container and media queries against the supported viewport list and DOM order against visual order. With one, check every supported width, 320px, 200% zoom and the RTL mirror. Report every check you could not run as `Not verified`.

A standalone review takes its severity ladder and format from [reporting.md](reporting.md).

## Kit additions

These rules were added for this kit and are not part of the original guide.

- **More space above a heading than below it** (about 48px to content on desktop, 32px on a phone).
- **Rhythm from tight against generous.** Groups hold tight, separation stays generous. Outer margins stay equal everywhere; this is about the intervals inside.
- **A 4-based scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Squint test.** With detail blurred you still find the primary element, the secondary element and the major groups, in that order.
- **On sales pages, plan in screens.** The hero is alone on the first screen. Each section is one or two screens tall and at least 55% filled. A block too short for a screen joins the section above. Never centre a short block in an empty screen.
- **Top-align section content.** Never centre it vertically.
- **Two text start lines per page:** the left edge and one split line, used for every split. No centred or right-aligned block wider than half the content width. Text stays on one side and the visual on the other; splits never alternate down the page.
- **Anything wider than half the content runs full width.** In card rows the first card sits on the left line and the last on the right, every row one height and complete.
- **Bleed both sides or neither.** Only background layers go edge to edge. One image ratio per row.
- **At the fold a picture is whole or clearly cut.** It ends 24px or more above the fold, or bleeds well past it on purpose. Never a sliver under about 96px.
- **No more than four options at a decision point.** Group at 5 to 7. Aim for 5 top-level nav items or fewer, one primary action, one or two secondaries, a menu for the rest.
- **No memory bridges.** If step 3 needs something from step 1, keep it visible at step 3.
- **Show each action at most twice per screen.** A fixed bottom bar hides while the same action is on screen.
- **Card internals:** 24px padding or more, a one-line title, at most two lines of 16px body. Titles line up across a row.
- **Overlays escape their container.** Use a dialog, the popover API, fixed positioning or a portal, not a dropdown clipped by overflow.
- **Skeletons, not a centred spinner,** while loading. Empty states teach the next action.
- **App screens have their own density.** Controls 32 to 40px tall with a 44px hit target; marketing controls 44 to 52px. At most two button sizes, at least 6px apart.
- **A sidebar must be earned.** Start with a top bar. Add a sidebar only past about seven destinations and collapse it below about 960px. Never mix tabs, a sidebar and a bottom bar at the same level. A bottom bar holds at most five destinations.
- **Tables before cards.** Headers in sentence case that never wrap, horizontal rules only. On a phone keep the column that names the row and the one that acts on it in view.
- **State lives in the URL.** Filters, tabs, sort and pagination survive refresh and sharing. Back restores scroll, filters and typed input.
- **The surface ladder.** Separate with whitespace first, then a hairline, then a tinted well, then a card. Cards are for content that is independently interactive or a different kind of thing. Border or shadow, never both. Never a card inside a card.
- **Padding inside filled boxes has a floor:** sides at least the larger of 8px and half the font size, top and bottom at least the larger of 4px and 0.3 of the font size. Running text never sits within 16px of a phone's edge.
- **No orphans in a grid.** If the last row is short, change the column count. Split logos evenly (3 and 3, never 5 and 1).
- **A fixed stacking order:** base, raised, dropdown, sticky, sticky nav, modal, toast, tooltip. Two elements stuck to the same top edge offset by the first one's height.
- **Chips wrap before they shrink.** A "+3 more" is a working disclosure. Destructive items sit apart from normal navigation.
- **A modal is the last answer.** Try inline editing and disclosure first, and never put a primary navigation path in a modal.
