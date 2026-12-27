# The documents and where each comes from

Eight documents live in the repository, and four live views are on GitHub. Each reader opens only a few of them. The documents that the skills of this set write (the brief, the design direction and the three system documents) start with a `Comes from:` line that names the source. `GLOSSARY.md` and `docs/adr/` have no such line, because the `domain-modeling` skill owns their formats. `CHANGELOG.md` has none, because a stakeholder reads it as release notes. For these three the table below names the source. When a source changes, the lines and the table show which documents to check, and the `handle-change` skill follows them.

| Document | Written in | Comes from | Main readers |
| --- | --- | --- | --- |
| `docs/brief.md` | Research, by `write-brief` | The talk with the stakeholder | Owner, stakeholders |
| `GLOSSARY.md` | From Research on, by `domain-modeling` | The brief and every later talk | Everyone |
| `docs/adr/` | When a hard decision is made, by `domain-modeling` | The decision tickets of the map | Builders, security |
| `docs/design.md` | Prototype, by `design-direction` | The design brief `docs/design/brief.md`, which comes from the brief, and the chosen variant | Builders, stakeholders |
| `docs/architecture.md` | Plan, by `write-system-docs` | The spec and the decisions | Builders, deployment |
| `docs/security.md` | Plan, by `write-system-docs` | The brief, the architecture and the baseline | Security |
| `docs/operations.md` | Build and Ship, by `write-system-docs` | The architecture and the pipeline | Deployment |
| `CHANGELOG.md` | Ship, by `ship` | The merged pull requests | Stakeholders |

| Live view on GitHub | Holds | Main readers |
| --- | --- | --- |
| The board and the decision map | Every piece of work with its phase and status | Owner, stakeholders |
| The spec and the tickets | What is built, and what each slice delivers | Builders |
| Pull requests | The change, its checks and its evidence | Builders, security |
| Pipeline runs and releases | Test reports, the list of software components, the signed build record | Security, deployment |

The shared record is `AGENTS.md` and four of these documents. The project's `AGENTS.md` lists them and holds the rules for them.
