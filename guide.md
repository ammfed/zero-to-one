# Zero to one: guide for the first mate

Use this guide when a person asks to build a product from a problem or an idea, and for every task in a project whose `AGENTS.md` has a `## zero-to-one` section.

The workflow has eight phases: Set up, Research, Prototype, Plan, Build, Test, Ship and Improve. The `onboard` skill reads the project's repository and issues and names the current phase and the next step. Its phase files say what each phase produces and how it ends. Read `skills/onboard/SKILL.md` once before you file the first task.

## How the work maps to tasks

- **Start with one task** whose crewmate opens the `onboard` skill in the project. Its report names the phase and the next step.
- **File one task for each step that needs a clean session.** The Sessions table in `onboard` lists them: each ticket of the map, each design variant, each ticket in Build, each review and each step of Test. A crewmate's session is a clean session, so the table maps directly to tasks.
- **Keep together what the table keeps together.** The brief and the decision map are one task. The spec and the tickets are one task.
- **One ticket is one task, one branch and one pull request.** The crewmate claims the ticket on GitHub before it starts, as the Work section of the project's `AGENTS.md` says.

## Skills that a person normally types

Some skills in this set are marked for a person to type as a command, and the phase files mark them "type it". No person types commands in a crew session. Where a phase file says that the builder types a command, the crewmate opens that skill and follows it.

## Steps on GitHub's website, and secrets

Some steps have no command, and the skills say that the builder does them in the browser: access to a private board, the board's own workflows, and a view that the interface refused. The crewmate does these steps in the task's own browser. The person's part there is the sign-in when GitHub asks for it.

The `setup-pipeline` skill asks the builder to paste each deploy secret at a `gh secret set` prompt. In a crew session, ask for the secret through the app's Secrets request. The person enters the value on its card, and the value stays out of the session.

## What goes to the person

The person is the builder, and often the stakeholder too. The skills ask the builder questions with a recommended answer. Put each such question on a card with that recommendation. The decisions below are the person's own, because they are agreements, costs and public acts made in the person's name:

- Accepting the brief, and accepting the product in the Test phase.
- The choice among the design variants, the notes on them, and the scores.
- Making a repository public, moving to a paid GitHub plan, or inviting people to the repository and the board.
- The version number, and the approval of a production deploy. The person gives the yes on a card, and the crewmate presses the approval in the task's browser.
- Typing the value of a secret.

## Changes

When an ask changes what the brief, the spec or a decision says, file a task that uses the `handle-change` skill before any ticket continues. It names the documents and tickets the change reaches, and only those are repeated.

## Versions

The project's `AGENTS.md` records the version of this skill set that set the project up. When the runbook copy is newer, say so in the next report, and leave the project's files as they are until the person asks for an update.
