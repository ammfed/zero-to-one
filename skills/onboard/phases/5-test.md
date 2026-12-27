# Phase 5: Test

**Goal.** Evidence that the deployed product does what the brief says, one look and one vocabulary across all screens, and the stakeholder's yes.

**Why, in words for the builder.** Passing tests show that the code does what each ticket says. This phase shows that the whole product does what the brief says, on the staging address, and that the person who asked for it agrees. It is cheaper to hear "that is not what I meant" now than after the release.

## Steps

Each numbered step starts in a clean session that receives only the files it names, because a session that built the product judges it kindly.

1. **Evidence.** The builder types `/maintain-verification-skill` (type it), so that the feature map of `verify-<app>` holds every feature that Build added. Then run the `verify-<app>` skill against the staging address for every feature on the map. Keep the evidence where that skill says.
2. **Consistency sweep.** Give a fresh session screenshots of every screen side by side, with `docs/design.md` and `GLOSSARY.md`. Ask it to list each difference in words, look or structure. File each difference as a ticket with the label `bug`.
3. **Baseline review.** Go through the manual items in `docs/security.md`, and check the accessibility points that no tool can judge: keyboard order, focus that stays visible, and text that makes sense when read aloud.
4. **Acceptance.** Create an issue with the label `acceptance`. Its first line is `Accepted commit: <the commit that staging runs>`, from `git rev-parse origin/main`. Copy each "Done means" line of the brief into a checklist, and link the evidence beside each line. Show the product to the stakeholder on staging. The stakeholder's yes, written as a comment, closes the issue. When the stakeholder has no GitHub account, the builder posts the stakeholder's words with the name and the date.

A defect goes back to Build: reproduce it with the `diagnosing-bugs` skill, and fix it through a ticket and a pull request. A fix that merges after the yes changes what was accepted, so update the `Accepted commit` line and ask the stakeholder again. If the product matches the spec but the spec was wrong, or the stakeholder asks for something new, use the `handle-change` skill.

## Done when

- The acceptance issue is closed, and its last comment is the stakeholder's yes.
- No commit follows its `Accepted commit` on the main branch except the one `chore: release vX.Y.Z` commit of the `ship` skill.
- No issue with the label `bug` is open, or the acceptance issue says that the stakeholder ships with it.

Then go to [Ship](6-ship.md).
