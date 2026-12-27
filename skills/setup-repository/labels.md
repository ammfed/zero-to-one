# Labels

Labels are how skills and people find work, so the names are exact. Create each one with `--force`, which updates a label that exists and so makes a second run safe:

```bash
gh label create "<name>" --color <color> --description "<description>" --force
```

| Name | Color | Description | Used by |
| --- | --- | --- | --- |
| `wayfinder:map` | `5319E7` | Decision map: the destination and the open decisions | `wayfinder` |
| `wayfinder:research` | `C5DEF5` | Decision ticket: answered by reading sources | `wayfinder` |
| `wayfinder:prototype` | `C5DEF5` | Decision ticket: answered by a throwaway prototype | `wayfinder` |
| `wayfinder:grilling` | `C5DEF5` | Decision ticket: answered in a conversation | `wayfinder` |
| `wayfinder:task` | `C5DEF5` | Decision ticket: a task that unblocks a decision | `wayfinder` |
| `spec` | `0E8A16` | The spec: what is built, in the stakeholder's words | the Plan phase, `onboard` |
| `needs-triage` | `FBCA04` | A maintainer must evaluate this issue | `triage` |
| `needs-info` | `FBCA04` | Waits for more information from the reporter | `triage` |
| `ready-for-agent` | `0E8A16` | Fully specified, an agent can take it | `triage`, `to-spec`, `to-tickets` |
| `ready-for-human` | `1D76DB` | Needs a person to do it | `triage` |
| `wontfix` | `FFFFFF` | Will not be done | `triage` |
| `bug` | `D73A4A` | Something does not work as the spec says | `triage`, the Test phase |
| `enhancement` | `A2EEEF` | A new need or an improvement | `triage` |
| `change` | `D93F0B` | A change to the brief, the spec or a decision | `handle-change`, `onboard` |
| `acceptance` | `0052CC` | The stakeholder's acceptance of a release | the Test phase, `ship` |

A map and its tickets carry only `wayfinder:` labels, because they are decisions and not work to build.

A new GitHub repository comes with default labels such as `good first issue` and `question`. Leave them. They do no harm, and `bug`, `enhancement` and `wontfix` among them are reused here.

Read back with `gh label list --limit 100 --json name --jq '.[].name'` and compare with the table.
