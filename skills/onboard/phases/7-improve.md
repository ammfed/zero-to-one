# Phase 7: Improve

**Goal.** What the release taught reaches the project: feedback becomes issues, the agents' working environment gets better, and the verification stays true.

**Why, in words for the builder.** The first release is where real use starts. Feedback that stays in someone's head is lost, and rules that were right in week one become stale. A short review after each release keeps both the product and the workflow honest.

## Steps

1. The builder types `/retro` (type it) in the session that did the most work, or names that session. It proposes improvements to the agents' environment: missing checks, rules to add or remove, slow tools.
2. Record each piece of feedback from stakeholders and users as an issue. The builder types `/triage` (type it) to sort them, together with the changes that `handle-change` moved to after the release, which carry the label `enhancement`.
3. The builder types `/maintain-verification-skill` (type it), so that the feature map matches the product as it is now.
4. Read `AGENTS.md` once. Remove each rule that is stale or said twice, and apply the file's own rule about a rule that became a check. Short rules get followed.
5. A new need, or a problem that changed, starts a new loop. Use the `handle-change` skill. It names the earliest phase the change reaches.

## Done when

This phase has no end of its own. It ends when `handle-change` opens a new loop, or when the stakeholder says that the product is complete.
