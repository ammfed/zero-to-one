# zero-to-one

This repository is a skill set for coding agents. It leads a builder from a problem or an idea to deployed production software in eight phases. The README describes it for people. This file is for agents that change it. The repository is the skill set itself and not a zero-to-one project, so the `onboard` skill has no phase to find here.

## The check

Run `node scripts/check.mjs && node --test` before every commit. A pull request and a release tag run the same two commands.

## Two kinds of skills

- **Pinned copies** come from outside sources and are listed under `copied` in `sources.json`. Leave their files as they are: the check compares each file with its recorded hash, so that a reader can trust the copy matches its source. To take a newer upstream version, follow "Refresh a pinned copy" in the README.
- **Skills of this set** are listed under `own` in `sources.json`: `onboard`, `setup-repository`, `write-brief`, `design-direction`, `write-system-docs`, `setup-pipeline`, `ship` and `handle-change`.

## Writing a skill of this set

Open the `writing-for-agents` skill in `skills/` before you write or edit one. `docs/research/prompt-patterns.md` lists the patterns the skills follow, with their sources. The rules that the check or a review enforces:

- Open with the result, and end with "Done when" as facts someone can check. The steps between may stay open. The `onboard` skill is the exception: it hands over to a phase, and each phase file ends with "Done when".
- Put the reason beside a rule. A reader can then apply it to a case the rule did not name.
- Keep the main `SKILL.md` under 200 lines. Templates, commands and long lists go in linked files beside it.
- Give each fact one home, and point to it from other files. The rules of the shared record live in `skills/setup-repository/agents-md.md`. The sign of each phase lives in the phase table of `skills/onboard/SKILL.md`, and the rest of its "Done when" list in `skills/onboard/phases/`. How to ask the builder lives in "How to talk with the builder" of the same file. What each GitHub plan offers lives in `skills/setup-repository/rules.md`.
- Write short sentences in plain words and the active voice, for readers whose first language is not English. Use no em dash.
- Put a template for a workflow, a form or a script inside a Markdown code block. The skills folder is copied into an Infinitary runbook, which accepts Markdown, text, JSON, HTML, CSS and picture files only.
- Refer to another skill by its name. A person may install the skills through an installer that changes the folder layout.

## Versions

One version number covers the set. Change it in `.claude-plugin/plugin.json`, `runbook.json`, the top entry of `CHANGELOG.md` and the `metadata.version` of each skill of this set, in the same commit. The check fails when they differ. The version rule is in the README.

Before a release, read every skill of this set once for rules that are stale, said twice, or absolute without a reason, and remove them. A fresh session does this better than the session that wrote the text.

## Commits

Commit messages and pull request titles follow Conventional Commits, such as `feat: add a skill` or `fix(onboard): correct the Plan phase check`.
