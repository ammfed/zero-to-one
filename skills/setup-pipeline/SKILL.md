---
name: setup-pipeline
description: Sets up the delivery pipeline of a product on GitHub Actions. Every pull request runs all tests, every merge deploys to staging, and a version tag deploys to production after approval, with a component list and a signed build record. Use in the Build phase of zero-to-one with the first ticket, when a project has no pipeline, or when someone asks for CI, CD, automatic deployment or release evidence.
metadata:
  version: "0.1.0"
---

# Set up the pipeline

The pipeline is the part of the project that does not forget. It checks every change the same way and deploys the same way each time, so a release does not depend on one person's memory.

Build it with the first ticket, the thin deployed version. A pipeline built last meets the whole product at once, and every problem arrives together.

The result: a pull request cannot merge while a check fails, each merge to the main branch is on staging a few minutes later, and a version tag reaches production after the builder approves.

## 1. Read, then decide the hosting

Read `docs/architecture.md` for the stack and the environments, `docs/adr/` for a hosting decision, and the `## zero-to-one` section of `AGENTS.md` for features that GitHub refused on this plan.

If the hosting is not decided, decide it now with the builder, using [hosting.md](hosting.md).

## 2. Checks on every pull request

Write `.github/workflows/ci.yml` from [workflows.md](workflows.md), filled in with the real commands of the stack: install, lint, type check, all tests, build, and the accessibility check when the product has screens. Put the same commands in the "Checks" section of `AGENTS.md`, so that agents run locally what the pipeline runs.

Open the pull request of the first ticket and watch the run pass: `gh pr checks --watch`.

## 3. Require the check, and prove the gate

Add the job `check` as a required status check to the ruleset `main`, with the commands in [workflows.md](workflows.md). That file also says what the up-to-date setting in the command is for.

Then prove once that the gate holds, because a gate that was never seen to fail proves nothing. Push a commit with a failing test to the pull request. See the check fail, and see `gh pr view --json mergeStateStatus` answer `BLOCKED`. Then take the commit back with `git revert HEAD` and push. The squash merge leaves neither commit on the main branch.

## 4. Deploy to staging, and to production after approval

Create the environments and write `.github/workflows/deploy.yml` from [hosting.md](hosting.md).

A deploy needs secrets for most hosts. Ask the builder to set each one with `gh secret set <NAME> --env <environment>` and to paste the value at the prompt. The value then never enters this conversation or the repository.

Merge the first ticket. See the staging run pass, and open the staging address. Give the address to the builder: this is the first time the product is visible to others.

Then run the production path once, while production has no users: `gh workflow run deploy.yml -f ref=main -f environment=production`. The builder approves the run on GitHub. A fault in the production secrets or in the approval step then shows now, and not at the first release.

## 5. Release evidence

Write `.github/workflows/release.yml` from [workflows.md](workflows.md). When a release is published, it creates the list of software components and the signed build record, and attaches them to the GitHub release. The `ship` skill is the first to run it.

Add `.github/dependabot.yml` from the same file, so that the actions and the dependencies get update pull requests.

## 6. Record it

- Write the draft of `docs/operations.md` with the `write-system-docs` skill: the addresses, how a deploy runs, the roll back command, and the names of the secrets.
- Fill in the "Environments" table of `docs/architecture.md`.
- Then the builder types `/create-verification-skill`, as the Build phase of the `onboard` skill describes.

## When something is refused or fails

- **The plan refuses a feature.** Leave that step out, and tell the builder what would enable it. The section "When the plan refuses a feature" in `rules.md` of the `setup-repository` skill lists what each plan offers and names the place of the record. Set the feature's row in the baseline table of `docs/security.md` to "not yet".
- **A run fails.** Read the log of that run: `gh run list --limit 1 --json databaseId --jq '.[0].databaseId'` prints its id for `gh run view <id> --log-failed`. Fix the cause, and run again. A step that fails now and then is a defect to fix. A retry hides it.

## Done when

- `gh pr checks` showed the check passing on the first ticket's pull request, and failing on the test commit.
- `gh api repos/<owner>/<name>/rulesets/<id>` lists `check` under the required status checks, or `AGENTS.md` records that the project has no ruleset.
- The staging address shows the slice of the first ticket.
- The production path ran once and passed.
- `docs/operations.md` names the addresses and how to deploy.
