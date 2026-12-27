# Phase 1: Research

**Goal.** A one-page brief that the stakeholder accepts, and a map of the decisions that are still open.

**Why, in words for the builder.** Most failed software solves the wrong problem well. The brief fixes the target in the stakeholder's words: who it is for, what hurts today, and what "done" means. The map shows what you do not know yet, so that you find out before you build.

## Steps

Keep steps 1 and 2 in one session, so that the talk reaches the map.

1. Use the `write-brief` skill. It interviews the builder, proposes an answer to each question, and writes `docs/brief.md`. The stakeholder accepts the brief before the phase ends.
2. Ask the builder to type `/wayfinder` followed by the idea in one sentence (type it). It charts the map as an issue with the label `wayfinder:map` and creates the decision tickets that can be stated now. It starts a subagent for each research ticket.
3. Set the `Map:` line of the brief to the map's link. If `wayfinder` reports that the way is already clear, no map is needed: set the line to `Map: not needed` and say so to the builder. This line is a pointer and not part of the agreement, so setting it needs no new acceptance.
4. Add the map to the board with the phase Research, and its tickets with the phase Prototype, as `docs/agents/board.md` shows.

## Done when

- `docs/brief.md` is on the main branch and has an `Accepted by` line with a name and a date.
- `gh issue list --label wayfinder:map --state all` shows the map, or the brief says `Map: not needed`.

Then go to [Prototype](2-prototype.md). With no map and no screen, go to [Plan](3-plan.md).
