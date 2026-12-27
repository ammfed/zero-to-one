# Phase 2: Prototype

**Goal.** Every open decision on the map is resolved, and the look of the product is decided once and written down.

**Why, in words for the builder.** A cheap experiment answers what talk cannot: does this behave right, and what should it look like. The look is decided here, from real content and real reference pictures, so that every later ticket follows one direction. Without that, each ticket gets the model's default look.

## Steps

1. Work through the map, one ticket in each session. In a new session the builder types `/wayfinder` followed by the map's link (type it). The skill takes the next ticket, resolves it by its type, records the answer and closes it. The `wayfinder` skill describes the four types:
   - A research ticket uses the `research` skill in a subagent with a fresh context. Several can run at once.
   - A prototype ticket uses the `prototype` skill. The builder reacts to something concrete.
   - A grilling ticket is a conversation that uses `grilling` and `domain-modeling`.
   - A task ticket is a piece of work that unblocks a decision.
2. If the product has a screen, use the `design-direction` skill. It writes the design brief, starts three variants in clean sessions, takes the builder's choice and notes, and writes `docs/design.md`. When the map has a ticket about the look, this is its answer. Record it as `wayfinder` records an answer: comment on the ticket with the link to `docs/design.md`, close the ticket, and add the line to the map's "Decisions so far".
3. If a decision changes what the brief says, use the `handle-change` skill before you continue.

## Done when

- The map has no open ticket: `gh issue view <map> --json subIssuesSummary` shows all tickets completed.
- `docs/design.md` is on the main branch, or the brief says the product has no screen.

Then go to [Plan](3-plan.md).
