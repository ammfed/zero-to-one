# Prompt patterns behind the zero-to-one skills

Each pattern below has its source, what it says, and where this skill set applies it. Use this file when you write or review a skill here: a rule in a skill should trace to a pattern in this list, or to a fact about the project.

The sources were read on 27 December 2026.

## Sources

| Short name | Source |
| --- | --- |
| Opus 5.6 article | Addy Osmani, "Getting the most out of Opus 5.6", 21 December 2026. https://claude.dev/blog/getting-the-most-out-of-opus-5-6/ |
| Prompting best practices | Anthropic, "Prompting best practices". https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices |
| Fable 5.2 guide | Anthropic, "Prompting Claude Fable 5.2". https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 |
| Opus 5.6 guide | Anthropic, "Prompting Claude Opus 5.6". https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 |
| Frontend design skill | Anthropic, the `frontend-design` skill. https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md |
| Agent Skills specification | https://agentskills.io/specification |
| Writing for agents | Matt Pocock, the `writing-for-agents` skill, pinned in this repository at `skills/writing-for-agents/`. https://github.com/mattpocock/skills |
| Grilling | Matt Pocock, the `grilling` skill, pinned at `skills/grilling/`. |
| To tickets | Matt Pocock, the `to-tickets` skill, pinned at `skills/to-tickets/`. |
| Prototype | Matt Pocock, the `prototype` skill and its `UI.md`, pinned at `skills/prototype/`. |
| Verification skill | Lauren Tan, `create-verification-skill` in pstack, pinned at `skills/create-verification-skill/`. https://github.com/cursor/plugins/tree/main/pstack |

## Patterns for instructions

| # | Pattern | Source | Where it is applied |
| --- | --- | --- | --- |
| 1 | **State the result and how it is checked, and leave the steps open.** A model that knows the goal and the test finds its own way. A fixed list of steps breaks on the first case the list did not foresee. | Opus 5.6 article; Writing for agents (completion criteria) | Every skill of this set opens with the result and ends with "Done when", as commands or facts someone can check. |
| 2 | **Put the reason beside each rule.** A rule with its reason can be applied to a new case. A bare "never" or "always" gets applied too widely, or dropped when it seems not to fit. | Prompting best practices (give the context behind an instruction); Fable 5.2 guide | Every rule in the `AGENTS.md` template and in the skills carries a "because" or "so that". The release audit looks for absolute rules without a reason. |
| 3 | **Keep the main file short, with detail in linked files.** The description is always in context, the main file loads when the skill is used, and a linked file loads only when a step needs it. | Agent Skills specification (progressive disclosure); Writing for agents (context load, information hierarchy) | Each main file stays under 200 lines, which `scripts/check.mjs` enforces. Templates and command references are linked files. |
| 4 | **Say what to do.** A sentence that names the wanted behavior works better than a sentence that names the unwanted one. | Prompting best practices; Writing for agents (leading words) | The skills describe the wanted action. A "do not" stays only where the wrong action is likely and costly, with its reason. |
| 5 | **One home for each fact.** A rule written in two places drifts into two rules. | Writing for agents (single source of truth, pruning) | The shared record rules live only in the `AGENTS.md` template. The sign of each phase lives in the phase table of `onboard`, and the rest of its "Done when" list in the phase file. Other files point there. |
| 6 | **A router skill finds the place and hands over.** One entry skill reads the state and sends the work to the skill that owns it. | Writing for agents (when to split) | `onboard` reads the repository, names the phase and opens one phase file. |
| 7 | **Ask each question with a recommended answer.** Word it so that "yes" accepts the recommendation. A person new to the field can then decide. Ask together only the questions that can be answered now, in one numbered round. | Grilling | "How to talk with the builder" in `onboard` holds the rule. `write-brief` and `setup-repository` point to it. |
| 8 | **Say how much checking each kind of change needs.** Without it, a model checks everything every time, or nothing. | Opus 5.6 article | The "Checks" section of the `AGENTS.md` template: tests for the change while working, the full suite once, more for risky changes. |
| 9 | **Do what was asked, and list other work at the end.** | Opus 5.6 article | The same "Checks" section, and the "Other work noticed" part of the pull request template. |
| 10 | **Ask where the sources do not match.** With several inputs, the useful question is what disagrees. | Opus 5.6 article | `write-system-docs` step 1, `write-brief` step 3, and the talk rules of `onboard`. |
| 11 | **For a change, say what changed, that the rest stays, and that the checks are the same.** A session that hears only the new state rebuilds what worked. | Opus 5.6 article | `handle-change` step 5, and the second round of `design-direction`. |
| 12 | **Keep rules in the repository.** A rule passed from one agent to the next in a message gets shortened and lost. A rule in a file is read whole by each session. | Opus 5.6 article | The project's `AGENTS.md` and the five files of the shared record. |
| 13 | **Keep state in files and in the tracker.** A fresh session reads the state of the work from the repository and the issues. | Prompting best practices (state across context windows) | `onboard` finds the phase from files, labels and issues. `docs/agents/board.md` records the board. |
| 14 | **Remove old and repeated instructions.** Rules written for an older model, or for a problem that is gone, pull a newer model the wrong way. | Opus 5.6 article; Fable 5.2 guide; Opus 5.6 guide | The Improve phase prunes `AGENTS.md`. This repository runs a prompt audit before each release. |
| 15 | **Treat notes from other agents as things to check.** A summary from another session is a claim. | Opus 5.6 article; Opus 5.6 guide | Reviews and critics read the change and the documents themselves. The `AGENTS.md` template asks a session to name a mismatch and not to pick a side quietly. |
| 16 | **Name the approval and who gives it.** A model should know which steps wait for a person. | Fable 5.2 guide | `ship` waits for the builder's approval of production. `setup-pipeline` has the builder type secrets. `setup-repository` leaves visibility and the plan to the builder. |
| 17 | **Report for a reader with no context.** Say the outcome first, then what was checked. | Fable 5.2 guide | The report shape of `onboard` and the read-back report of `setup-repository`. |

## Patterns for sessions

| # | Pattern | Source | Where it is applied |
| --- | --- | --- | --- |
| 18 | **A fresh session criticizes, and the author session fixes.** A session judges its own work kindly. Give the critic the work and the brief, and ask what is still weak and what it could not check. | Opus 5.6 article; Prompting best practices | The critic in `design-direction`, the fresh reader in `write-system-docs` and `handle-change`, and the review rule of the `AGENTS.md` template. |
| 19 | **Two rounds at most.** A planned second round with exact notes beats an open "improve it". Later rounds change taste and cost time. | Opus 5.6 article | `design-direction` steps 3 and 4. |
| 20 | **Give a session only what its task needs.** Old context biases new work. | Prompting best practices (subagents); Writing for agents | The Sessions table of `onboard`: each research question, variant, ticket and review starts clean. |
| 21 | **Match the model to the work, as advice.** | Opus 5.6 article; Fable 5.2 guide; Opus 5.6 guide | The "Model advice" part of `onboard`: Opus 5.6 for design and visual work, Fable 5.2 to lead other agents and for long runs, medium effort as a start on Opus 5.6 and high effort for long runs on Fable 5.2. |

## Patterns against generic output

| # | Pattern | Source | Where it is applied |
| --- | --- | --- | --- |
| 22 | **Give the picture.** A screenshot or a sketch carries what a description loses. | Opus 5.6 article | Reference pictures in the design brief, and screenshots for the critic and for the builder's choice. |
| 23 | **Start from the subject.** The field, its objects and its words are where a specific design comes from. Build the first screen around the most characteristic thing. | Frontend design skill | The "Subject" and "The most characteristic thing" sections of the design brief. |
| 24 | **Use real content.** Invented names and round numbers make a page look like every other page. | Frontend design skill | "Real content" in the brief and in the design brief. A variant may not invent content. |
| 25 | **Plan the design, check the plan against the brief, then build.** Name four to six colors, the type roles and the layout idea first. | Frontend design skill | Each variant in `design-direction` step 2. |
| 26 | **Know the defaults, and choose.** Models reach for the same looks and decorations on any subject. | Frontend design skill | `skills/design-direction/generic-signs.md`, used by the critic. |
| 27 | **One memorable thing, and quiet around it.** | Frontend design skill | "The memorable thing" in `docs/design.md`, and the one-bold-thing test. |
| 28 | **Compare real alternatives.** Three structures give the builder a choice. One structure in three colors does not. | Prototype (several radically different variations, three by default, and the person picks one or takes parts of each) | Three variants with different structure, each from a clean session. |
| 29 | **Write the decision down once, and make every ticket follow it.** Short prompts in slices drift apart unless they share a record. | Writing for agents (single source of truth); To tickets (each slice a complete path) | `docs/design.md` in the shared record, the `## Follow` section of each ticket, and the consistency sweep in the Test phase. |

## Patterns for delivery

| # | Pattern | Source | Where it is applied |
| --- | --- | --- | --- |
| 30 | **Thin complete slices.** Each ticket cuts through every layer and works from end to end. | To tickets | The Plan and Build phases. The first ticket is the thin deployed version. |
| 31 | **A scripted way to prove behavior.** A project-local skill drives the real product as a user does and captures evidence. | Verification skill | Build step 2, the evidence step of Test, and the production check of `ship`. |
| 32 | **A check that was never seen to fail proves nothing.** | Verification skill (prove the skill with a real run) | `setup-pipeline` proves the gate with a failing test. `setup-repository` proves the branch rule with a push that must be rejected. |

## Observations from practice

Sixteen videos of people building pages and apps with Opus 5.5, Opus 5.6 and Fable 5.2 were reviewed for this workflow, and eleven transcripts were read in full. They are demonstrations by practitioners. They show what happened in one session each, and they are weaker evidence than the guidance of the model's maker. The five below say the most about generic output.

| Video | What it shows |
| --- | --- |
| Laith Wallace, "Claude Fable 5.2 Builds Stunning Websites. Here's What It Still Can't Do", 12 November 2026. https://www.youtube.com/watch?v=jZDl8QP2MJg | A one-line prompt gave "cookie cutter" pages. Adding the product and the audience improved the text and left the look generic. The large step came from blunt notes and reference pages. |
| DesignCode, "Opus 5.5 Is INSANE for Web Design (Complete Guide)", 25 September 2026. https://www.youtube.com/watch?v=PA3f3MdRc08 | References first, as pictures and not as links. Sections planned before building. One theme for the whole page. Named sources for icons, 3D and images. |
| Codesistency, "Claude Opus 5.6 Is Insane at Building Mobile Apps", 22 December 2026. https://www.youtube.com/watch?v=Cb-MCsuPB0g | An interview before the plan, so that the model guesses nothing. Reference pictures used as inspiration and not copied. The app logic was accepted on the first pass, and the look was not. |
| JS Mastery, "What's Left for Developers After Claude Opus 5.6?", 23 December 2026. https://www.youtube.com/watch?v=SttamR1hsRI | A short brief gave a competent page that "feels safe" and missed one bold idea. Specific feedback fixed a weak first version. |
| Kyle Skelly, "Claude Fable 5.2 vs Opus 5.5 = One Prompt Website (Who Wins?)", 10 November 2026. https://www.youtube.com/watch?v=iTnq8ZwT_-k | First results were good and still looked generated. The second round cut content: the first version gave "too much information all at once". |

What the videos support, and what this workflow takes from them:

| Observation | Support | Applied |
| --- | --- | --- |
| A one-line prompt gives a generic page. | Shown directly in one video. A second video found that Opus 5.6 gives a competent but safe page from a short brief. | `design-direction` starts from a design brief. |
| A brief with subject and audience helps, and is not enough alone. | Two videos. | The design brief also asks for pictures, real content and feel words with what each rules out. |
| Reference pictures are the most common aid, used as inspiration and not copied. | Three of five videos. | The "References" section of the design brief names what to take from each picture and what not to copy. |
| The first visual result needs a second round. Logic often does not. | All five videos for the look. | A planned second round with the builder's exact notes. Tickets in Build get no planned second round. |
| Naming the sources of icons and images avoids the same drawn icons every time. | One video. | The "Assets" section of the design brief. |
| The first result holds too much. Cutting is a normal second step. | Three videos. | The first-screen sign in `generic-signs.md`, and the critic names one thing to remove. |
| A loop that scores itself toward a target. | One video. | Not adopted. A fresh critic and the builder's own score replace it, because a session scores its own work kindly. |
