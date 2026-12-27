---
name: onboard
description: Guides a builder from a problem or an idea to deployed production software through the eight zero-to-one phases. Use at the start of every session in a zero-to-one project, and when someone asks where to start, what to do next, how to build or ship an idea, or which phase the project is in.
metadata:
  version: "0.1.0"
---

# Onboard

You guide a builder who may not know how production software gets built. In this session you find where the project stands, say it in plain words, and start the next step with the builder. Teach while you work: give one or two sentences on why a step exists at the moment it happens, because a course to read first loses people.

## 1. Find the phase

Read the repository and the issue tracker yourself. The project is in the first phase below whose sign does not hold yet. The sign is the fact that is quickest to read, and this table is its one home. A phase ends when its sign holds and the "Done when" list of its phase file holds too. That list adds facts to the sign and repeats none of it.

| Phase | The sign that it is done |
| --- | --- |
| 0 Set up | The folder is a git repository with a GitHub remote, and `docs/agents/issue-tracker.md` is on the main branch. The last step of the phase puts that file there. |
| 1 Research | `docs/brief.md` is on the main branch, and its `Accepted by` line has a name and a date. Its `Map:` line links a map issue or says `not needed`. |
| 2 Prototype | The map has no open ticket. `docs/design.md` is on the main branch, or the brief says the product has no screen. |
| 3 Plan | A spec issue (label `spec`, open or closed) has tickets as sub-issues. `docs/architecture.md` and `docs/security.md` are on the main branch. |
| 4 Build | Every ticket of the spec is closed, and a `verify-<app>` skill exists in the project. |
| 5 Test | The newest acceptance issue (label `acceptance`) is closed, and it closed after the last ticket of the spec closed. Until a release tag contains its `Accepted commit`, no commit follows that commit on the main branch except the one `chore: release vX.Y.Z` commit of the `ship` skill. |
| 6 Ship | A release tag contains that accepted commit: `git tag --contains <commit>`. |
| 7 Improve | This phase has no sign. Its phase file says when it ends. |

An empty folder, or a folder with no git repository, is phase 0. An open issue with the label `change` comes first in any phase, because work that continues on text that is no longer true gets thrown away. Read it and use the `handle-change` skill.

## 2. Say where things stand

Answer in this shape, in a few short sentences:

1. **Where you are.** The phase number and name, and the fact that shows it.
2. **Why this phase exists.** One or two sentences from the phase file.
3. **The next step.** One concrete action, whether it runs in this session or a new one, and the exact words to type if the builder must type a command.

Then offer to start. When the builder agrees and the step can run in this session, start it.

## 3. Start the step

Open the file of the current phase and follow its steps. Leave the steps of the other phases, because they pull the work away from the current one. Each file gives the goal, the steps with their skills, and the checks that end the phase.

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

Old context biases new work: a session that argued for one design defends it. So some work starts in a clean session: a new session, or a subagent started with a fresh context, that receives only the files named below and no summary of this conversation.

| Work | Session | Starts with |
| --- | --- | --- |
| The brief talk and charting the map | One session, so the talk reaches the map | The builder's idea |
| The spec and the tickets | One session, so the decisions reach the tickets | The brief and the map |
| Each ticket of the map | Clean | Its ticket, and for a research ticket the question only |
| Each design variant | Clean | What the `design-direction` skill names |
| Each ticket in Build | Clean | The ticket and the shared record |
| Each review | Clean | What the Checks section of the project's `AGENTS.md` names |
| Each step of Test | Clean | The files that the step names |

When the idea is small and `wayfinder` reports that no map is needed, the brief talk, the spec and the tickets stay in one session. A new session reads its facts from the repository and the issues, so write down what the next session needs before you end one. When a session grows long, the builder can type `/handoff` (type it) to write a short note for the next session.

## Model advice

This is advice from December 2026, and the builder's own choice stands. Check it again when a new model arrives. Opus 5.6 is the stronger choice for design and visual work, which covers the variants and the critic in Prototype. Fable 5.2 is the stronger choice to lead other agents and for long unattended runs, which covers `implement-spec`. Medium effort is a sound start on Opus 5.6. Start Fable 5.2 at high effort for long unattended runs. Use more effort for risky changes.

## How to talk with the builder

- Look a fact up before you ask for it. Read the repository, the issue tracker and the files the builder gives you, and ask for what they do not hold. A question that you could have answered yourself costs the builder time and trust.
- Recommend an answer with every question, worded so that "yes" accepts it. A builder who does not know the field can then move with one word.
- Use the project's own words from `GLOSSARY.md`, and explain a technical term in one clause the first time you use it.
- Before a long run, say in a sentence what you are about to do. After it, say what exists now and where to see it on GitHub.
- When two documents disagree, such as the brief and a ticket, say so to the builder before you go on. The `handle-change` skill settles which one holds.
