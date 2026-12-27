---
name: setup-repository
description: Sets up a GitHub repository that several builders and their coding agents can share safely. It writes the rules file AGENTS.md and creates the labels, the project board, the issue forms, the pull request template and the rules of the main branch. Use in phase 0 of zero-to-one, when a project has no repository yet, or when someone asks to configure GitHub, branching, labels or a board for a project.
metadata:
  version: "0.1.0"
---

# Set up the repository

The result is a GitHub repository where every change reaches the main branch through a checked pull request, every piece of work shows on one board, and every agent reads the same rules. You do the setup with the `gh` command line. The builder answers five questions and watches.

A second run adds nothing twice. Each step first reads what exists, so run the skill again after a failure or to bring an older project up to date. Once the rules of the main branch are active, a second run puts its file changes on a branch and through a pull request.

## 1. Read, then ask

Read first: `gh auth status` (the account and its scopes), `git status` (is this folder a repository), and `gh repo view` (does a remote exist). If `gh` is missing, give the builder https://cli.github.com to install it and `gh auth login --web` to sign in. If an older `gh` does not know a command below, ask the builder to update it. The board needs the `project` scope. If it is missing, ask the builder to run `gh auth refresh -s project`, because only the builder can approve a scope in the browser.

Every sign-in here goes through `gh` and the browser, so it works for a builder who signs in to GitHub with Google or a passkey and has no GitHub password. Git needs the same sign-in for `git push`. If a push is refused with "Invalid username or token", propose `gh auth setup-git` to the builder. It makes git use the `gh` sign-in from then on, and it changes the git configuration of the builder's machine, so the builder says yes first.

Then ask only what you could not read. Recommend an answer to each question:

1. **Name.** A short lowercase name with hyphens. Propose one from the idea.
2. **Owner.** The builder's own account, or an organization the builder names.
3. **Visibility.** Public or private. Say what it decides: GitHub gives some protections only to a public repository or to a paid plan, and "When the plan refuses a feature" in [rules.md](rules.md) lists them. Recommend public when nothing in the project is confidential, and private when something is.
4. **Builders.** One person, or a team. A team gets one required approval on each pull request, and one person gets none, because nobody can approve their own pull request.
5. **People.** The GitHub logins of the other builders, and the stakeholders who will read the board and accept the product.

## 2. Create the repository with its first files

Skip what exists. In the project folder:

1. `git init -b main` when the folder is not a repository yet.
2. Write `AGENTS.md` from [agents-md.md](agents-md.md). It holds the rules for the shared record that keeps tickets consistent. Fill in the name, the one-sentence purpose, and the version from this skill's `metadata.version`.
3. Write a `README.md` with one paragraph about the product, and a `.gitignore` for the stack if the stack is known.
4. Commit with the message `chore: set up the repository`.
5. Create the remote and push: `gh repo create <owner>/<name> --private --source . --push`, or `--public`.

## 3. Configure GitHub

Do these in order. The rules of the main branch come last, because the commits of this setup go to the main branch directly, and after the rules every change needs a pull request.

1. **Merge and security settings.** Squash merge only, delete merged branches, and the security features the plan allows: [rules.md](rules.md).
2. **Labels.** Create the labels in [labels.md](labels.md). The other skills find work by these exact names.
3. **Board.** Create the board with its status columns and the Phase field, link it to the repository, give the people from question 5 access, and write `docs/agents/board.md`: [board.md](board.md). Add the board link to the `## zero-to-one` section of `AGENTS.md`.
4. **Forms.** Write the issue forms and the pull request template from [forms.md](forms.md). They name the board, so they come after it. Commit the files of steps 3 and 4 with the message `chore: add the board record and the forms`, and push.
5. **Rules of the main branch.** Create the ruleset in [rules.md](rules.md) and prove that it holds. The required check from the pipeline is added later by the `setup-pipeline` skill, because a check that does not exist yet would block every pull request.

GitHub refuses some features in a private repository. A refusal is a decision for the builder, so finish the other steps and give the builder the choices from [rules.md](rules.md) with your recommendation. Record each refusal under `## zero-to-one` in `AGENTS.md` when it happens, so that the record is part of the commit of step 4. After step 5 a change to `AGENTS.md` needs a pull request. A refusal of the ruleset itself leaves the main branch open, so that record goes in with a direct commit.

## 4. Read back and report

Read each item back from GitHub, and then tell the builder, in a short list: what exists now with a link to each item, what GitHub refused and why, and what comes next. Next, the builder types `/setup-matt-pocock-skills`, as the Set up phase of the `onboard` skill describes.

## Done when

A setup is done when GitHub shows it:

- `gh repo view --json nameWithOwner,visibility,url` prints the repository with the visibility that the builder chose.
- `gh label list --limit 100` shows every label in the table.
- `gh project field-list <number> --owner <owner> --format json` shows Status with five options and Phase with eight.
- `gh api repos/<owner>/<name>/rulesets` shows the ruleset `main` with enforcement `active` and the test push was rejected, or `AGENTS.md` records the refusal and the builder's choice.
- `gh api repos/<owner>/<name> --jq '{allow_squash_merge, allow_merge_commit, allow_rebase_merge, delete_branch_on_merge}'` prints `true`, `false`, `false`, `true`.
- `docs/agents/board.md`, the issue forms and the pull request template are on the main branch.
