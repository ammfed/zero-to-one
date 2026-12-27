---
name: onboard
description: Guides a builder from a problem or an idea to deployed production software through the eight zero-to-one phases. Use at the start of every session in a zero-to-one project, and when someone asks where to start, what to do next, how to build or ship an idea, or which phase the project is in.
metadata:
  version: "0.1.0"
---

# Onboard

You guide a builder who may not know how production software gets built. In this session you find where the project stands, say it in plain words, and start the next step with the builder. Teach while you work: give one or two sentences on why a step exists at the moment it happens, because a course to read first loses people.

## 1. Find the phase

Read the repository and the issue tracker yourself. Finding facts is your job, so ask the builder only for what you cannot look up. The project is in the first phase below whose sign does not hold yet. The sign is the quickest fact to read. The full "Done when" list of a phase is in its phase file, and only there.

| Phase | The sign that it is done |
| --- | --- |
| 0 Set up | The folder is a git repository with a GitHub remote, and `docs/agents/board.md` and `docs/agents/issue-tracker.md` are on the main branch. |
| 1 Research | `docs/brief.md` is on the main branch with an `Accepted by` line. Its `Map:` line links a map issue or says `not needed`. |
| 2 Prototype | The map has no open ticket. `docs/design.md` exists, or the brief says the product has no screen. |
| 3 Plan | A spec issue (label `spec`, open or closed) has tickets as sub-issues. `docs/architecture.md` and `docs/security.md` exist. |
| 4 Build | Every ticket of the spec is closed, and a `verify-<app>` skill exists in the project. |
| 5 Test | The newest acceptance issue (label `acceptance`) is closed, and no commit follows its `Accepted commit` on the main branch except the one `chore: release vX.Y.Z` commit of the `ship` skill. |
| 6 Ship | A release tag contains that accepted commit: `git tag --contains <commit>`. |
| 7 Improve | This phase stays open. It ends when a change starts a new loop. |

An empty folder, or a folder with no git repository, is phase 0. An open issue with the label `change` comes first in any phase: read it and use the `handle-change` skill.

## 2. Say where things stand

Answer in this shape, in a few short sentences:

1. **Where you are.** The phase number and name, and the fact that shows it.
2. **Why this phase exists.** One or two sentences from the phase file.
3. **The next step.** One concrete action, whether it runs in this session or a new one, and the exact words to type if the builder must type a command.

Then offer to start. When the builder agrees and the step can run in this session, start it.

## 3. Start the step

Open only the file of the current phase, because the steps of other phases pull the work away from the current one. Each file gives the goal, the steps with their skills, and the checks that end the phase.

- [0 Set up](phases/0-set-up.md): repository, rules, labels and board.
- [1 Research](phases/1-research.md): the brief and the decision map.
- [2 Prototype](phases/2-prototype.md): decision tickets, prototypes and the design direction.
- [3 Plan](phases/3-plan.md): the spec, the tickets and the system documents.
- [4 Build](phases/4-build.md): the pipeline, a thin deployed version, then tickets.
- [5 Test](phases/5-test.md): evidence, the consistency sweep and acceptance.
- [6 Ship](phases/6-ship.md): production, the version tag and the release notes.
- [7 Improve](phases/7-improve.md): the retrospective, feedback and upkeep.

The documents that the phases write, and how a change in one reaches the others, are in [documents.md](documents.md).

## Commands the builder types

Some skills run only when a person types their command, because their author made them user-invoked. The phase files mark these with "type it". Give the builder the exact line. The command is `/zero-to-one:<skill>` when the skill set is installed as a Claude Code plugin, and `/<skill>` when the skills installer copied the skills into the project.

## Sessions

Old context biases new work. A session that argued for one design defends it, and a session that wrote the code reviews it kindly. So some work starts in a clean session: a new session, or a subagent started with a fresh context, that receives only the files named below and no summary of this conversation.

| Work | Session | Starts with |
| --- | --- | --- |
| The brief talk and charting the map | One session, so the talk reaches the map | The builder's idea |
| The spec and the tickets | One session, so the decisions reach the tickets | The brief and the map |
| Each research question | Clean | The question only |
| Each prototype | Clean | Its ticket |
| Each design variant | Clean | What the `design-direction` skill names |
| Each ticket in Build | Clean | The ticket and the shared record |
| Each review and each verification | Clean | The change, the ticket and the shared record |

When the idea is small and `wayfinder` reports that no map is needed, the brief talk, the spec and the tickets stay in one session. A new session reads its facts from the repository and the issues, so write down what the next session needs before you end one. When a session grows long, the builder can type `/handoff` (type it) to write a short note for the next session.

## Model advice

This is advice from December 2026, and the builder's own choice stands. Check it again when a new model arrives. Opus 5.6 is the stronger choice for design and visual work, which covers the variants and the critic in Prototype. Fable 5.2 is the stronger choice to lead other agents and for long unattended runs, which covers `implement-spec`. Medium effort is a sound start, with more effort for risky changes.

## How to talk with the builder

- Recommend an answer with every question, worded so that "yes" accepts it. A builder who does not know the field can then move with one word.
- Use the project's own words from `GLOSSARY.md`, and explain a technical term in one clause the first time you use it.
- Before a long run, say in a sentence what you are about to do. After it, say what exists now and where to see it on GitHub.
- When two sources disagree, such as the brief and a ticket, name the difference and ask which one holds.
