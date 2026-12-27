# Phase 0: Set up

**Goal.** A GitHub repository that several builders and their agents can share safely: a protected main branch, clear labels, one board, and the rules every agent reads.

**Why, in words for the builder.** Every later step leaves a trace here. Rules on the main branch stop an agent from breaking working code by accident, and labels and a board let you and your stakeholders see progress without asking anyone.

## Steps

1. Use the `setup-repository` skill in this session. It asks a few questions, creates the repository, the rules file `AGENTS.md`, the labels, the board and the branch rules, and reads each one back from GitHub.
2. Ask the builder to type `/setup-matt-pocock-skills` (type it). Recommend these answers: GitHub as the issue tracker, the default triage labels, and one glossary for the whole repository. That skill adds its section `## Agent skills` to the rules file that exists and writes `docs/agents/`.
3. Put the files from step 2 on the main branch through a pull request. This is the builder's first pull request, so walk through it: a branch, a pull request, a squash merge. The automatic checks arrive in Build.

## Done when

- The sign of this phase holds. The phase table of the `onboard` skill states it.
- The "Done when" list of the `setup-repository` skill holds.
- The section `## Agent skills` exists, in the file where `/setup-matt-pocock-skills` put it.

Then go to [Research](1-research.md).
