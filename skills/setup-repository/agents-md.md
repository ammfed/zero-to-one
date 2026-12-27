# The AGENTS.md of a zero-to-one project

`AGENTS.md` is the first file every coding agent reads in the repository. Write the template below to the root of the project and fill in each `<...>` field. Claude Code reads `AGENTS.md` when the project has no `CLAUDE.md`, so one file serves every agent.

Keep the file short. Each rule carries its reason, so that an agent can apply the rule to a case the rule did not name. When the project already has an `AGENTS.md`, add the sections that are missing and leave the project's own text as it is.

When the project already has a `CLAUDE.md`, Claude Code reads that file and skips `AGENTS.md`. Add the line `@AGENTS.md` at the top of `CLAUDE.md`, which makes Claude Code read both.

````markdown
# <Project name>

<One sentence: what this product is, and who it is for.>

## zero-to-one

This project follows the zero-to-one workflow, version <version>. The `onboard` skill names the current phase and the next step.

- Board: <link, added when the board exists>
- Brief: `docs/brief.md`

## The shared record

Five files keep each ticket consistent with the tickets before it. A session starts with no memory of earlier work, so read them before you plan or write code for a ticket:

- `AGENTS.md`, this file: how work is done here.
- `GLOSSARY.md`: the project's words. Use them in code, tests and text.
- `docs/design.md`: the look, the layout rules and the voice of the product.
- `docs/architecture.md`: the parts, their boundaries and the stack.
- `docs/adr/`: the hard decisions and their reasons.

Each ticket ends with the heading `## Follow`, which names a finished slice. Read the code and the tests of that slice, and build the same way: the same structure, names, error handling and test style. The first ticket has no slice to follow, and says so there. It sets the patterns and records them in the shared record.

When your change adds a pattern that later tickets should follow, such as a new kind of component, a new way to call a service or a new term, record it in the file it belongs to in the same pull request. A pattern that lives only in the code gets built differently by the next session.

When the shared record and a ticket disagree, name the difference in the pull request and ask which one holds. A silent choice leaves one of them wrong for the next session.

## Work

- One ticket, one short branch, one pull request, so that each change is small enough to review and two builders' changes do not collide. Name the branch `<issue number>-<few-words>`, so that anyone can find its ticket.
- Claim a ticket before you start: assign it to yourself, so that two builders do not build the same ticket. A ticket with an assignee belongs to someone else, so take another.
- Keep the ticket's status on the board true, with the commands in `docs/agents/board.md`: In progress when you claim it, In review when its pull request opens, Done when it merges. Stakeholders read the board, so a wrong status misleads them.
- A pull request body follows `.github/pull_request_template.md`. Its first line is `Closes #<ticket>`, so that the merge closes the ticket.
- Work in your own copy of the code, a clone or a worktree, so that two agents never edit the same folder.
- Commit messages and pull request titles follow Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`), because the release notes are built from them.
- The main branch takes changes only through a pull request with passing checks, merged by squash. Once the pipeline exists, each merge deploys to staging, so the main branch must always work.
- A new issue goes on the board with a phase, as `docs/agents/board.md` shows, because the board is where stakeholders look for it. The spec issue carries the label `spec`, which is how the skills find it.
- A stakeholder with no GitHub account decides through a builder. The builder posts the stakeholder's words on the issue, with the name and the date, so that the decision has a record.

## Checks

- While you work, run the tests for what you changed. Run the full suite once before the pull request, so that the pipeline's run of it brings no surprise.
- Do what the ticket asks, so that the pull request stays small enough to review. List other work you noticed at the end of the pull request, for a new ticket.
- A risky change (stored data, sign-in, payments, deletion) gets as much checking as it needs, because a mistake there is hard to undo. Say in the pull request what you checked, so that the reviewer can judge it.
- A review runs in a clean session that reads the change, the ticket and the shared record. The session that wrote the code judges it too kindly.
- Prefer an automatic check to a written rule, because a check cannot be forgotten. When a rule in this file becomes a check, remove the rule.

## Project rules

<Rules that only this project has: the regulations of its sector, where its data may live, the standards of its organization. `docs/security.md` holds the detail.>
````

`/setup-matt-pocock-skills` later adds its own section, `## Agent skills`. It names the issue tracker, the triage labels and the place of the glossary. That skill writes the section into `CLAUDE.md` when the project has one, and into this file otherwise. Leave it where that skill puts it.
