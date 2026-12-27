# zero-to-one

A skill set for coding agents that leads a builder from a problem or an idea to deployed production software, in eight phases. It teaches while it works, so a builder who is new to production software can use it. The same Markdown files install as a Claude Code plugin, through the skills installer for other agents, and as an Infinitary runbook.

[CHANGELOG.md](CHANGELOG.md) names the current version and what changed.

## The eight phases

| Phase | Result | Skills |
| --- | --- | --- |
| 0 Set up | A GitHub repository with rules, labels, a board and a protected main branch | `setup-repository`, `setup-matt-pocock-skills` |
| 1 Research | A one-page brief the stakeholder accepts, and a map of open decisions | `write-brief`, `wayfinder`, `grilling`, `domain-modeling` |
| 2 Prototype | Every decision resolved, and the look decided once | `wayfinder`, `research`, `prototype`, `design-direction` |
| 3 Plan | A spec, tickets as thin slices, architecture and security documents | `to-spec`, `to-tickets`, `write-system-docs` |
| 4 Build | Tested code on the main branch, deployed to staging by the pipeline | `setup-pipeline`, `create-verification-skill`, `implement`, `tdd`, `code-review`, `pr` |
| 5 Test | Evidence against the brief, consistent screens, the stakeholder's yes | the project's `verify-<app>` skill, `diagnosing-bugs` |
| 6 Ship | Production after approval, a version tag, release notes, an operations document | `ship` |
| 7 Improve | Feedback as issues, a better agent environment, current verification | `retro`, `triage`, `maintain-verification-skill` |

A change at any point goes through `handle-change`, which repeats only what the change reaches.

## Start

Install the skill set, open your coding agent in an empty folder or in your project, and say:

> I have an idea, where do I start?

The `onboard` skill reads the folder, names the phase and proposes the next step. In Claude Code you can also type `/zero-to-one:onboard`.

## Install

**Claude Code, as a plugin.** The repository is its own plugin marketplace. A private repository works through your git sign-in.

```bash
claude plugin marketplace add ammfed/zero-to-one
claude plugin install zero-to-one@zero-to-one
```

**Other coding agents, through the skills installer.** It copies the skills into the folder your agent reads, and asks which agent when you do not name one.

```bash
npx skills add ammfed/zero-to-one
```

**Infinitary, as a runbook.** Copy `skills/`, `runbook.json` and `guide.md` into a folder `runbooks/zero-to-one/` of the personal workspace.

You also need the GitHub command line `gh`, signed in, because the skills create issues, labels, the board and the rules with it.

## What is inside

- **Eight skills of this set:** `onboard`, `setup-repository`, `write-brief`, `design-direction`, `write-system-docs`, `setup-pipeline`, `ship`, `handle-change`. Each main file stays under 200 lines, with templates and commands in linked files.
- **Nineteen pinned copies of Matt Pocock's skills:** `wayfinder` and the skills the workflow calls.
- **Two pinned copies from pstack by Lauren Tan:** `create-verification-skill` and `maintain-verification-skill`.

[sources.json](sources.json) records each copy with its source, version, commit and file hashes. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) holds the license notices. The pinned copies use the MIT license. The eight skills of this set have no license for reuse yet.

The prompt patterns behind the skills, each with its source, are in [docs/research/prompt-patterns.md](docs/research/prompt-patterns.md).

## Versions

One Semantic Versioning number covers the whole set. It is the same in `.claude-plugin/plugin.json`, in `runbook.json`, at the top of `CHANGELOG.md`, in the `metadata.version` of each of the eight skills, and in the release tag `vX.Y.Z`.

- A change that breaks projects already set up raises the first number.
- A new skill or a new step raises the second.
- A wording fix or a refreshed pinned copy raises the third.

The set stays below 1.0.0 until a pilot project has gone through all eight phases with it. Each project records the version that set it up in its `AGENTS.md`.

## Check

```bash
node scripts/check.mjs && node --test
```

The check needs Node 22 or newer and no packages. It verifies the Agent Skills format of every skill, that the version numbers match, that each pinned copy matches `sources.json`, that every file may sit in an Infinitary runbook, and that links between skill files resolve.

## Refresh a pinned copy

1. Read the changes of the new upstream version, and decide whether the workflow still fits them.
2. Copy the skill's files from the upstream tag, leaving out what `sources.json` lists as omitted and repeating what it lists as changed.
3. Update the version, the commit and the file hashes in `sources.json`, and the version and the commit in `THIRD_PARTY_NOTICES.md`.
4. Run the check, add a line to `CHANGELOG.md`, and raise the version.
