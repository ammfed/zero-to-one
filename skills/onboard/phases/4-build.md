# Phase 4: Build

**Goal.** Tested code on the main branch for every ticket, deployed to staging by the pipeline, with a scripted way to prove that the product works.

**Why, in words for the builder.** The pipeline and a thin deployed version come first, because a slice that cannot be deployed and proven is not done. After that, each ticket is one short branch and one pull request. That is how two builders with two agents work at the same time without a conflict.

## Steps

1. **The first ticket**, the thin deployed version, in one clean session:
   1. Claim it and make its branch, as the Work section of `AGENTS.md` says.
   2. The builder types `/implement` followed by the ticket's link (type it). The repository has no code yet, so this session creates the project of the stack that `docs/architecture.md` names, and builds the smallest path through every layer.
   3. Use the `setup-pipeline` skill on the same branch. It adds the checks, requires them, and deploys the main branch to staging when the pull request merges.
   4. After the merge, name this ticket as the reference slice in `docs/architecture.md`, and write the path of the design tokens into `docs/design.md`. Later tickets follow them.
2. The builder types `/create-verification-skill` followed by this request (type it): "Also take the address of a deployed product, so that the same run works on staging and on production. Mark a few main paths as the smoke run, which changes no data and is safe on production." It generates a `verify-<app>` skill that drives the real product and captures evidence. Where that skill names `.cursor/skills/`, use the folder this agent reads project skills from, which is `.claude/skills/` in Claude Code.
3. For each ticket that nothing blocks, start a clean session:
   1. Claim the ticket, as the Work section of `AGENTS.md` says: `gh issue edit <n> --add-assignee @me`, and move it to In progress on the board.
   2. The builder types `/implement` followed by the ticket's link (type it). The session reads the shared record first, as `AGENTS.md` says. It builds test-first with `tdd` and reviews with `code-review`.
   3. Open the pull request with the body from `.github/pull_request_template.md`. `Closes #<ticket>` is its first line, so that the merge closes the ticket. The `pr` skill shows how to write the summary and the evidence inside that shape. Add the evidence from `verify-<app>`, and add the ticket's feature to that skill's feature map when the feature is new.
   4. When the checks pass, squash merge. The pipeline deploys to staging.
4. A builder who wants agents to run all open tickets unattended can type `/implement-spec` with the spec's link instead (type it). This is the one exception to "one ticket, one pull request": it works on one integration branch and opens one pull request for the whole spec. The tickets then have no claims and no pull requests of their own, so the `ship` skill writes the release notes from the tickets.

Several builders work at once this way: each agent works in its own copy of the code, on its own claimed ticket and its own branch.

## Done when

- Every ticket of the spec is closed: `gh issue view <spec> --json subIssuesSummary`.
- The newest `ci.yml` run and the newest `deploy.yml` run on the main branch passed for its head commit: `gh run list --branch main --limit 4 --json workflowName,headSha,conclusion`.
- The `verify-<app>` skill exists and its own proof run passed.

If a ticket uncovers a question that nobody decided, use the `handle-change` skill. Then go to [Test](5-test.md).
