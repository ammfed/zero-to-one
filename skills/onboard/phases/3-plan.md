# Phase 3: Plan

**Goal.** A spec that the stakeholder agrees with, tickets that each deliver one thin working slice, and the two documents that security and deployment people need before code exists.

**Why, in words for the builder.** The spec says what to build in the stakeholder's words. Tickets cut it into slices that each work from end to end, so that progress shows after every merge and each slice fits one agent session.

## Steps

Run steps 1 to 3 in one session. Start it by reading `docs/brief.md` and the map's "Decisions so far", so that the decisions reach the tickets.

1. The builder types `/to-spec` (type it). It publishes the spec as an issue. Add the label `spec`, as `AGENTS.md` says.
2. Give the builder the spec's link to show to the stakeholder. Record the stakeholder's yes as a comment on the spec issue, with the name and the date. A spec that only the builder read can miss what the stakeholder meant.
3. The builder types `/to-tickets` (type it). Before it drafts, tell it two things. The first ticket is the thin deployed version: the smallest path through every layer, deployed by the pipeline. Each ticket ends with a `## Follow` section, as `AGENTS.md` says: the first ticket writes "None, this ticket sets the patterns", and every later ticket names the first ticket by its title. It publishes the tickets as sub-issues of the spec with their blocking links.
4. Use the `write-system-docs` skill to write `docs/architecture.md` and `docs/security.md`.
5. Add the spec and the tickets to the board with the phase Build, as `docs/agents/board.md` shows.

## Done when

- `gh issue list --label spec --state all` shows the spec, with the stakeholder's yes as a comment, and its sub-issues are the tickets.
- Each ticket has acceptance criteria and a `## Follow` section.
- `docs/architecture.md` and `docs/security.md` are on the main branch.

Then go to [Build](4-build.md).
