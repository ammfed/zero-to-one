# Phase 5: Test

**Goal.** Evidence that the deployed product does what the brief says, one look and one vocabulary across all screens, and the stakeholder's yes.

**Why, in words for the builder.** Passing tests show that the code does what each ticket says. This phase shows that the whole product does what the brief says, on the staging address, and that the person who asked for it agrees. It is cheaper to hear "that is not what I meant" now than after the release.

## Steps

Each numbered step starts in a clean session, as the Sessions table of the `onboard` skill says.

1. **Evidence.** The builder types `/maintain-verification-skill` (type it), so that the feature map of `verify-<app>` holds every feature that Build added. Then run the `verify-<app>` skill against the staging address for every feature on the map. Keep the evidence where that skill says.
2. **Consistency sweep.** Give a fresh session screenshots of every screen side by side, with `docs/design.md` and `GLOSSARY.md`. Ask it to list each difference in words, look or structure. File each difference as a ticket with the label `bug`.
3. **Baseline review.** Go through the list "Manual checks before a release" in `docs/security.md`. It holds the security and accessibility points that no tool can judge.
4. **Acceptance.** Create an issue with the label `acceptance`. Its first line is `Accepted commit: <the commit that staging runs>`, from `git rev-parse origin/main`. Copy each "Done means" line of the brief into a checklist, and link the evidence beside each line. Show the product to the stakeholder on staging. The stakeholder's yes, written as a comment, closes the issue. The Work section of `AGENTS.md` says how a stakeholder with no GitHub account gives it.

A ticket with the label `bug` goes the way of the defect row in the `handle-change` skill. A fix that merges after the yes changes what was accepted, so reopen the acceptance issue, update its `Accepted commit` line and ask the stakeholder again. If the product matches the spec but the spec was wrong, or the stakeholder asks for something new, use the `handle-change` skill from its first step.

## Done when

- The sign of this phase holds. The phase table of the `onboard` skill states it.
- The last comment of the acceptance issue is the stakeholder's yes.
- No issue with the label `bug` is open, or the acceptance issue says that the stakeholder ships with it.

Then go to [Ship](6-ship.md).
