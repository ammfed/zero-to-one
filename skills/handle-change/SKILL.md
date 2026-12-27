---
name: handle-change
description: Handles a change after work has started, such as a new need, a changed problem, a wrong spec, a decision that did not hold or a defect that shows a gap. It records the change as an issue, finds the earliest phase and document it reaches, names every document and ticket it affects, and repeats only those. Use in any phase of zero-to-one when an issue has the label change, when a stakeholder changes their mind, when a ticket contradicts the brief or the spec, or when someone asks what a change will cost.
metadata:
  version: "0.1.0"
---

# Handle a change

Requirements change in every real project. A change handled by hand reaches some documents and misses others, and then tickets are built from text that is no longer true. This skill sends the change to the earliest place it touches, follows it down, and repeats only what it reaches.

## 1. Record the change

A change is an issue with the label `change`. If none exists, create it: what is different now, who asked and when, and what stays the same as far as anyone knows. Add it to the board.

## 2. Find how far back it goes

Ask what the change contradicts. Read the rows from the top, and take the first row that fits, which is the earliest phase:

| The change contradicts | It is | Go back to | First thing to update |
| --- | --- | --- | --- |
| The brief: the people, the problem, "Done means" or a constraint. | A changed need | Research | `docs/brief.md` |
| A decision on the map or an ADR, or it raises a question nobody decided. | A new unknown | Prototype | A new decision ticket, or an ADR that replaces the old one |
| The spec. The product matches the spec, and the spec is not what the stakeholder meant. | A wrong spec | Plan | The spec issue |
| Nothing written. The product differs from the spec. | A defect | Build | A ticket with the label `bug`, resolved with `diagnosing-bugs` |

When the builder and you disagree about the row, take the earlier phase. A change fixed too late in the chain leaves the documents above it wrong.

A defect ends here: replace the label `change` with `bug` on the issue, and fix it through a ticket in Build. The other rows continue.

## 3. Name what it affects

Start at the first thing to update and follow the chain downward. `grep -rn "^Comes from:" docs/` shows the lines that name each document's source, and the file `documents.md` of the `onboard` skill shows the whole chain as a table. For each document below the change, read the part that depends on what changed.

Then list:

- **Documents** to change, each with the section.
- **Open tickets** to edit, to close as no longer needed, or to create.
- **Merged work** that must change, as new tickets.
- **Checks** that must change: tests, and the feature map of the `verify-<app>` skill.
- **What stays.** Name it, because people fear that a change restarts everything.

## 4. The builder decides

Show the list with its cost in tickets, and recommend one of three answers. A change to the brief also needs the stakeholder's yes, because the brief is their agreement. Record the decision as a comment on the change issue. Each answer leaves the issue in a state that the `onboard` skill reads:

- **Do it now.** The issue stays open with the label `change`, and step 5 follows.
- **Do it after the current release.** Replace the label `change` with `enhancement`. The issue waits in the backlog, and the Improve phase brings it back.
- **Do not do it.** Close the issue with the reason: `gh issue close <n> --reason "not planned"`.

## 5. Apply it from the top down

Update each affected item in order, from the earliest document down, so that each one is written from a source that is already correct:

1. **Documents:** change the section, and add a dated line under the title that links the change issue. For a changed brief, replace the `Accepted by` line with the new name and date. A replaced decision gets a new ADR that names the one it replaces.
2. **The spec:** edit the spec issue and add a dated comment that says what changed.
3. **Tickets:** close each ticket that is no longer needed with the reason. Edit open tickets. Create new ones as sub-issues of the spec, each with its `## Follow` section. Comment on a ticket that someone is working on, so that its assignee sees the change.
4. **Checks:** the builder types `/maintain-verification-skill` when the features changed.

Repeat the steps of the workflow that the list names, and leave the others, because their results are still true. A changed brief does not mean new design variants unless the design depends on what changed.

When you hand a changed ticket to a session, say three things: what changed, that everything not named stays as it is, and that the checks are the same as before plus the ones for the change. A session that is told only the new state rebuilds what already worked.

## 6. Close the loop

Start a subagent with a fresh context. Give it the change issue and the updated documents, and ask what still describes the old state. Fix what it finds.

Close the change issue with a comment that lists each updated document and ticket. Then use the `onboard` skill: it names the phase the project is in now.

## Done when

- The change issue is closed, by step 6 or by the answer "Do not do it" of step 4, or it is open under the label that step 2 or step 4 put in place of `change`.
- For a change that was applied: the fresh reader found no text that describes the old state, and every new or edited ticket is on the board with its phase.
