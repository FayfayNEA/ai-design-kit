---
name: product-states
description: Design the states real product screens go through, from loading, empty and error to forms, feedback and dashboards. Use for any app, dashboard or form, and before handing off a screen that only shows the happy path.
---

# Product states

## Every region has five states

- **Loading, empty, error, populated and edge,** for every list, table, card, form and panel. A design that shows only the populated state covers a fraction of the real screen. In a redesign, draw the states the code already supports and list the rest for the owner.

## Loading

- **Pick the indicator by expected wait.** Under 300ms, nothing. 300ms to 2s, a quiet spinner or skeleton. 2s to 10s, a skeleton shaped like the coming content, or a labelled spinner. 10s to 30s, a determinate progress bar with cancel. At 15s, say once that it is taking longer. Past 60s, stop and offer retry, cancel or continue. Every request gets a timeout.
- **No flashing loaders.** Wait 150 to 300ms before showing a spinner, then keep it at least 300ms. Only the region that is fetching shows a loader; the page chrome never blanks.
- **Focus follows a load the person asked for.** Announce loading politely and never move focus to the spinner.

## Empty

- **Three kinds.** First-use says what belongs here and gives the one action that fills it. No-results repeats the query and suggests alternatives. Cleared confirms the work is done and offers a next step.
- **An error is never shown as an empty state,** and "No results" never stands alone. Use the real product or plain text, not an illustration.

## Errors and recovery

- **Answer three questions, in order:** what happened, why (if known), and what the person can do. Keep everything they entered. No "Oops", no exclamation marks, no alarm red.
- **Match the error to its scope.** A field error stays on the field. A failed section shows an inline retry while the rest of the page keeps working.
- **Retries follow a schedule.** The first runs immediately on click, the next back off at 2s, 4s and 8s. After three failures, replace Retry with a support path and a copyable error ID. After the first retry, show how long ago the last attempt was.

## Feedback

- **Undo beats confirm.** Reversible actions happen at once with Undo for 5 to 10 seconds. Irreversible ones keep a confirm step where the person types the name of the thing being destroyed.
- **Optimistic updates roll back.** Change the row at once. Success says nothing. On failure, revert in about 220ms and show a "Try again" message that stays until used.
- **Silent success.** If the result is already visible, no toast. Toasts are for failures and effects the screen can't show: same corner every time, 4 to 6s, paused on hover and focus. An error toast stays until dismissed. A copy button changes its own label to "Copied" for about 2.5s.
- **Never fake an outcome.** An unwired form validates, sends nothing, and says plainly it isn't connected yet.

## Controls and forms

- **Eight states per control:** default, hover, focus, active, disabled, loading, error, success. While loading, the label stays readable and the width doesn't change. Success shows only after a real server answer.
- **Disabled controls explain themselves.** Say why it's unavailable, and show it three ways together: reduced opacity, a not-allowed cursor and the native attribute.
- **The field recipe.** Border width never changes between states. Reserve about 24px at the right edge for a clear button or spinner, and one line for helper text, which an error replaces. A field matches the height of the button beside it.
- **Labels sit above the field and never move.** No floating labels. Placeholders show a format, never an instruction.
- **Validation timing.** Check a field the first time it loses focus after an edit. Once invalid, re-check on every keystroke so the error clears the moment it's fixed. Report empty required fields only on submit. With several errors, a summary at the top links to each field.
- **Forgiving input.** Trim whitespace. Ignore spaces, hyphens and brackets in phone numbers and codes. Accept accents and apostrophes in names. Suggest the fix when it's knowable.
- **Guard real unsaved work only.** Ask before leaving with unsaved edits, never when nothing changed. Long forms autosave drafts. Legal, financial or data-changing submissions get reversibility, a server check with a correction step, or a summary screen before commit.
- **Never ask twice** for information already given in the same flow.

## Dashboards and charts

- **Fewer, truer figures.** One lead figure, one supporting chart, one table. No wall of KPI cards. A stat is a figure and its label in tabular numerals, with no icon tile and no trend arrow nobody measured.
- **Chart form follows the data.** One value is a number in type, never a one-bar chart. Two to five values are a row of figures or horizontal bars. A time series is a line, but fewer than four points are just stated. More than about seven categories become a table. Parts of a whole are a stacked horizontal bar, never a pie, donut or gauge.
- **Honest construction.** Bars start at zero, and a zoomed axis says so. One y-axis; use small multiples instead of dual axes. 3 to 5 quiet gridlines. Highlight one series and keep the rest neutral. Labels stay in text colour with a swatch beside them.
- **Charts need non-visual routes:** a one-sentence summary of the key insight, a table alternative, keyboard-reachable tooltips, and series told apart by line style or shape as well as colour.

## Edge cases to run

- Tables with 10,000 rows, sorted and filtered.
- Cards with a 200-character title and a missing avatar.
- Forms with every optional field empty and every required field at maximum length.
- Search with a one-character query, symbols only, and over 1,000 results.
- Detail views with all optional metadata missing.

For worst-case names, numbers and layout jumps, see [Layout stability](../layout-stability/SKILL.md).
