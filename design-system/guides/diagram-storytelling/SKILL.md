---
name: diagram-storytelling
description: Create readable diagrams for architecture, workflows, data models, journeys, or product explanations. Choose a visual structure, trace real relationships, and verify readable exports.
---

# Diagram Storytelling

- Start with the audience's question. Use a sequence for who talks to whom and in what order, a flow for choices, a state diagram for allowed transitions, a relationship diagram for the data model, or an architecture diagram for ownership and connectivity.
- Base code-backed relationships on routes, data contracts, or other inspectable evidence. Mark proposals and uncertainty. When showing change, use clearly marked before and after views or label the changed relationships on one view.
- Make reading direction obvious. Label arrows when direction alone does not explain the relationship. Use grouping for boundaries and labels for categories. If the overview is hard to scan, break details into a second view.
- Choose the destination around the handoff. Keep an editable source for iteration and use a portable export for sharing where requested. Check long labels, contrast, and legibility at the scale the reader will see.

## Decide whether to draw, and what

- **Draw only when a picture beats prose.** If a table or a paragraph says the same thing, use that. A diagram with one shape is a sentence, and a before and after that only changes attributes is a table.
- **One layout grammar per figure.** When two types seem to fit, pick the one whose main axis carries the story. Borrow at most one small device from the other. If both need full treatment, make two figures.
- **Match the type to the data.** A tree only when every item has one parent and there are no cycles; otherwise a ranked dependency graph. A swimlane for a process passed between owners, an org chart for who owns what.
- **Time has two questions.** A timeline answers "when, and how far apart". A span chart on a shared time axis answers "where did the time go" for one request or run.
- **Some types must earn their place.** A deployment view shows a placement decision (host, zone, replica count) or it is just the architecture again. A journey map needs a real person and a named feeling at each stage or it is a process.
- **State the plan before drawing:** the type, the output size, and what the node budget will force out. Let the person redirect before you build.

## Budget and density

- **About nine nodes and twelve connectors per view.** Past that, split into an overview and a detail view. Tighter limits by type: 5 lifelines, 5 lanes, tree depth 4, 3 Venn circles, 6 stacked layers, 8 entities, about 6 states on a lifecycle's main path, 3 side-by-side zones.
- **Run a deletion pass.** Merge nodes that always travel together. Remove an arrow the layout already implies, and a label the shape already says.
- **Group the long tail.** One node with a count and a name, not one node per item. One box with a replica count, not one box per replica.
- **Never shrink text to make it fit.** Judge at the width it will be read (a document column, a slide). If someone has to zoom to follow the main handoff, rearrange or split. When width runs out, add rows, not columns.

## Layout

- **Place the main path first.** Write it as an ordered list of real relationships, then put those nodes next to each other in reading order. Everything else hangs beside the node that owns it.
- **Branches and stores sit on their owner's axis,** directly above or below, so the edge is one straight segment. Keep all branches of one row on the same side.
- **Returns use the empty side** of the main path, so they cross nothing. Feedback loops go around an open rectangle and close with one short edge.
- **Shared state sits between its users,** not off to one side.
- **Give busy nodes room.** Spread a hub's connections over two or three sides, or make the hub bigger. A second way into a node arrives from another side.
- **Fix tangles by restructuring, not nudging.** Change direction, regroup, shorten labels or merge parallel edges. Stop after two repair rounds and report what is still wrong.
- **Spacing on a time axis matches real time.** Collapse a long quiet stretch into a labelled break that says how much is missing. Name the unit and time zone.
- **Per type:**
  - Flowcharts run top to bottom. A decision has at most three exits, every exit labelled, and shape (not fill) tells a step from a decision.
  - Sequences never send a message upward. Replies are dashed. A branch is one framed region over only the participants involved, nested at most one level.
  - State diagrams show "from any state" as one note, not an arrow from every state. A recoverable failure needs a real transition back.
  - Swimlanes give each step exactly one owning lane. Reorder steps until the flow runs mostly straight.
  - Trees use at most two node widths and never skip a level. Grow rightward when deep, downward when shallow and balanced.

## Connectors

- **Right angles only.** Elbows with a small rounded bend; straight lines only when both ends line up. Lines leave and enter perpendicular to the box edge, clear of corners.
- **Never pass behind a box that isn't an endpoint.** Route around it.
- **Every line is traceable on its own.** Never stack or share strokes. Where two lines must cross, put a small hop on the less important one.
- **Each connection gets its own port,** evenly spaced along the edge, never one shared point.
- **A long detour means a node is in the wrong place.** Move the node rather than growing the canvas.
- **Arrowheads point one way unless both directions are real.** Dashed means optional, async, passive or reply.
- **Don't draw every foreign key.** Cluster related tables instead.

## Labels on connectors

- **A label is data, not decoration.** On collision: move it, then change the spacing or route, then shorten the words. Delete it only if both ends fully imply it.
- **Labels sit beside their own line,** horizontal, with a small gap on an opaque background. Never in distant empty space, never sideways.
- **Plan label space before placing boxes.** Measure the gap between box edges, not centres.
- **A few words, about 14 to 17 characters.** Longer explanation goes in a caption.
- **Say who starts it and what crosses it.** Label a read as a request so it isn't mistaken for the data coming back. A condition that changes behaviour goes on the arrow or node it affects.

## Boundaries, legend and title

- **A boundary states a fact:** a real trust, ownership, runtime, network or storage boundary, never layout convenience. It must not swallow outsiders, and it doesn't replace the arrows.
- **Draw each component where it really lives.** A managed service drawn inside a private network suggests it sits behind that network's rules.
- **Different kinds of boundary differ in line style** (solid against dashed) so they read in greyscale. More than three side-by-side zones wants a swimlane.
- **The legend lists exactly what is used,** in the reader's terms, as a strip below the drawing. Drop it when labels already make the difference clear.
- **At most two callouts, in the margins.** One short title, no restating subtitle. Alt text says what the diagram means, not what shapes it has.

## Honesty

- **Mark numbers as measured or illustrative.** Never work out durations from how code is structured. A span with no recorded end is drawn open.
- **In a before and after, hold unchanged things still** so nothing appears to move that didn't. Each change names the object and the actual difference, never just "updated".
- **Redraw an imported diagram; don't convert it.** Keep the relationships, throw away the old coordinates and styling. Never invent a component to fill space.
- **Sizes are honest.** Areas match real proportions.
- **Say what was left out:** the level of detail, deliberate omissions and missing evidence.

## Review

- **Answer the question from the picture alone.** Trace from the start through every branch and return. Check each arrow shows who starts it, who receives it and what crosses it.
- **Look at a render at real size and name a defect:** clipped or overlapping text, labels away from their line, lines crossing or ending at the wrong box, uneven gaps, a crowded cluster beside an empty band, content cut off. If nothing is wrong, say why.
- **Fix in order:** overlapping boxes, then lines through boxes, then crossings, then label clearance. Don't claim a visual review that didn't happen.
- **Every fact is visible in the default frame.** Exports and prints capture only that, so nothing lives only on hover or click.
- **Keep diagrams static** unless motion is asked for.
