# Phase 4: Build

**Goal.** Tested code on the main branch for every ticket, deployed to staging by the pipeline, with a scripted way to prove that the product works.

**Why, in words for the builder.** The pipeline and a thin deployed version come first, because a slice that cannot be deployed and proven is not done. After that, the tickets follow one by one or side by side, by the Work rules in `AGENTS.md`.

## Steps

Each ticket gets its own session, as the Sessions table of the `onboard` skill says.

1. **The first ticket**, the thin deployed version:
   1. Claim it and make its branch, as the Work section of `AGENTS.md` says.
   2. The builder types `/implement` followed by the ticket's link (type it). The repository has no code yet, so this session creates the project of the stack that `docs/architecture.md` names, and builds the smallest path through every layer.
   3. Use the `setup-pipeline` skill on the same branch. It adds the checks, requires them, and deploys the main branch to staging when the pull request merges.
   4. Before the merge, on the same branch, name this ticket as the reference slice in `docs/architecture.md`, and write the path of the design tokens into `docs/design.md`. Later tickets follow them, and the rule on new patterns in `AGENTS.md` asks for the record in the same pull request.
2. The builder types `/create-verification-skill` followed by this request (type it): "Also take the address of a deployed product, so that the same run works on staging and on production. Mark a few main paths as the smoke run, which changes no data and is safe on production." It generates a `verify-<app>` skill that drives the real product and captures evidence. Where that skill names `.cursor/skills/`, use the folder this agent reads project skills from, which is `.claude/skills/` in Claude Code.
3. For each ticket that nothing blocks:
   1. Claim the ticket and set its status, as the Work section of `AGENTS.md` says. The claim is `gh issue edit <n> --add-assignee @me`.
   2. The builder types `/implement` followed by the ticket's link (type it). The session reads the shared record first, as `AGENTS.md` says. It builds test-first with `tdd` and reviews with `code-review`.
   3. Open the pull request with the body that the Work section of `AGENTS.md` describes. The `pr` skill shows how to write the summary and the evidence inside that shape. Add the evidence from `verify-<app>`, and add the ticket's feature to that skill's feature map when the feature is new.
   4. When the checks pass, squash merge. The pipeline deploys to staging.
4. A builder who wants agents to run all open tickets unattended can type `/implement-spec` with the spec's link instead (type it). This is the one exception to "one ticket, one pull request": it works on one integration branch and opens one pull request for the whole spec. The tickets then have no claims and no pull requests of their own, so the `ship` skill writes the release notes from the tickets.

## Done when

- The sign of this phase holds. The phase table of the `onboard` skill states it. `gh issue view <spec> --json subIssuesSummary` reads its first fact.
- The newest `ci.yml` run and the newest `deploy.yml` run on the main branch passed for its head commit: `gh run list --branch main --limit 4 --json workflowName,headSha,conclusion`.
- The proof run of the `verify-<app>` skill passed.

If a ticket uncovers a question that nobody decided, use the `handle-change` skill. Then go to [Test](5-test.md).
