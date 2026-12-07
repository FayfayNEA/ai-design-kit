---
name: layout-stability
description: Stress-test a layout with worst-case data and stop it jumping while content loads or changes. Use before handoff on any product screen, table, list or page with live data.
---

# Layout stability

## Worst-case data

- **Names:** long hyphenated names with accents, one-letter names, Chinese, Japanese or Korean names, right-to-left names.
- **Text:** unbreakable emails and URLs, 30-letter compound words, copy about 30% longer as a translation.
- **Numbers:** 0, 1, 1,284 and 1,000,000, negatives, and null. Show negatives in grey or parentheses, not red.
- **Lists:** 0 items, 1 item, exactly one page, one page plus one.
- **Dates:** in the future and very old.

## Stress environments

Check at 320px, inside a 280px sidebar, at 2560px, at 200% zoom, in dark mode, right to left, and on touch.

## Copy from live data

- Switch from relative to absolute dates after 7 days.
- Use real plural rules, so it never says "1 members".
- Take initials by whole character so accents and other multi-byte characters don't break.

## Reserve space before content arrives

- **Give images and inline SVGs a width and height,** and video and embeds an aspect ratio. A conditional banner gets its slot before the data decides it appears.
- **Fonts without a jump.** Use a fallback with matched metrics, and preload only the one or two fonts used above the fold.
- **Labels that change don't resize.** Stack every state (Save, Saving, Saved) in one cell and hide the inactive ones. Lay spinners over hidden text. Reserve the bold width for text that turns bold.
- **Numbers that update** use tabular figures and a minimum width in `ch` for the realistic maximum. Fixed table layout stops columns shifting as rows arrive.
- **Skeletons are the real component in a loading state.** Bars as tall as the full line height, row count matching the page size. Keep previous results visible while new ones load.
- **Don't hide a jump.** Fading, delaying or hiding content to mask it only makes it slower. Fix the cause.

## Testing

- Test on slow 4G with the cache off, at 390px and 1440px, and record before and after each fix. Movement the person caused, like opening an accordion, isn't a shift.
- Touch targets are at least 44px, with an invisible hit area if the visible control is smaller. Never disable zoom; fix the input font size that triggers it instead.
