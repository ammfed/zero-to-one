# The board

One GitHub project shows all work of the product: decisions, tickets, defects and changes. The owner and the stakeholders read it to see progress without asking anyone, so section 5 gives them access. `<number>` below is the project's number, and `<owner>` is the account or organization that owns the repository.

## 1. Create and link

Look first: `gh project list --owner <owner> --format json`. Reuse a board whose title is the repository's name.

```bash
gh project create --owner <owner> --title "<repository name>" --format json
gh project link <number> --owner <owner> --repo <owner>/<name>
```

The first command prints the board's `number`, `id` and `url`. Keep all three.

## 2. Status columns

A new board has a Status field with the options Todo, In Progress and Done. This workflow uses five, so that "who works on what" and "what waits for review" are visible: **Backlog, Ready, In progress, In review, Done**.

The `gh project` commands cannot change the options of a field, so use the GraphQL interface. Read the field's id:

```bash
gh project field-list <number> --owner <owner> --format json \
  --jq '.fields[] | select(.name=="Status") | {id, options}'
```

Then replace the options. The list you send replaces the old list, and that clears the status of every item on the board. A new board has no items, so nothing is lost. On a reused board that holds items, ask the builder before you replace the options. Section 5 checks the board's own workflows afterward, because they point at the old options:

```bash
gh api graphql -f field="<Status field id>" -f query='
mutation($field: ID!) {
  updateProjectV2Field(input: {fieldId: $field, singleSelectOptions: [
    {name: "Backlog", color: GRAY, description: "Not ready to start"},
    {name: "Ready", color: BLUE, description: "Specified, and nothing blocks it"},
    {name: "In progress", color: YELLOW, description: "Claimed, work is running"},
    {name: "In review", color: PURPLE, description: "A pull request is open"},
    {name: "Done", color: GREEN, description: "Merged or closed"}
  ]}) {
    projectV2Field { ... on ProjectV2SingleSelectField { id options { id name } } }
  }
}'
```

When Status already has these five names, as on a second run, skip this step.

## 3. The Phase field

```bash
gh project field-create <number> --owner <owner> --name "Phase" --data-type SINGLE_SELECT \
  --single-select-options "0 Set up,1 Research,2 Prototype,3 Plan,4 Build,5 Test,6 Ship,7 Improve"
```

Skip it when `field-list` already shows Phase.

## 4. Views

Three views answer three readers. Look first with the read-back command at the end of this file, and create the views that are missing. A view created twice shows twice on the board.

| View | Layout | Filter | For |
| --- | --- | --- | --- |
| Builders | board | `is:open -label:wayfinder:map` | Who works on what, in Status columns |
| Decisions | table | `label:wayfinder:map,wayfinder:research,wayfinder:prototype,wayfinder:grilling,wayfinder:task` | The map and its open decisions |
| Stakeholders | table | `is:issue` | Everything, grouped by Phase |

Views have their own interface, which names fields by a numeric id. Read the id of Phase first:

```bash
gh api users/<owner>/projectsV2/<number>/fields -H "X-GitHub-Api-Version: 2026-03-10" \
  --jq '.[] | select(.name=="Phase") | .id'

gh api --method POST users/<owner>/projectsV2/<number>/views -H "X-GitHub-Api-Version: 2026-03-10" \
  -f name="Builders" -f layout=board -f filter="is:open -label:wayfinder:map"

gh api --method POST users/<owner>/projectsV2/<number>/views -H "X-GitHub-Api-Version: 2026-03-10" \
  --input - <<'JSON'
{"name": "Stakeholders", "layout": "table", "filter": "is:issue", "group_by": [<Phase field id>]}
JSON
```

The Decisions view follows the Builders command with its own name, layout and filter. For a board that an organization owns, the paths start with `orgs/<organization>/projectsV2/`.

If GitHub refuses these calls, the board still works with its default view. Then tell the builder the three views to add in the browser, which takes about a minute: open the board, choose New view, pick the layout, type the filter, and save. In the Stakeholders view, choose Group by and then Phase.

## 5. Access and the board's own workflows

A new board is private, and only its owner sees it. Give access to the people the builder named. Each call below sends an invitation in the builder's name, so say who gets what and wait for the builder's yes. The last command is for a public repository, because a public board would show the issue titles of a private one:

```bash
gh api --method PUT repos/<owner>/<name>/collaborators/<login> -f permission=push   # another builder
gh api --method PUT repos/<owner>/<name>/collaborators/<login> -f permission=pull   # a stakeholder, for a private repository
gh project edit <number> --owner <owner> --visibility PUBLIC                        # a public repository
```

`gh` cannot do the next three settings, so the builder does them in the browser in one visit. Open the board with `gh project view <number> --owner <owner> --web` and say what to click:

1. **A private board:** in the board's menu, Settings, then Manage access, add each builder with the role Write and each stakeholder with the role Read.
2. **Workflows, "Auto-add to project":** turn it on for this repository, so that every new issue lands on the board. The `projects:` line in the issue forms adds an issue only when its author can write to the board, which stakeholders cannot.
3. **Workflows, "Item closed" and "Pull request merged":** each one sets Status to Done. Choose Done again and save, because section 2 replaced the options they pointed at.

A stakeholder with no GitHub account cannot open a private board. The builder then shows it. The Work section of `AGENTS.md` says how that stakeholder's decisions get their record.

## 6. Record it for other sessions

Write `docs/agents/board.md` in the project, so that later sessions use the board without looking anything up:

````markdown
# The board

All work of this product is on one GitHub project: <url>

- Owner: `<owner>`. Number: `<number>`. Title: `<title>`.
- Status: Backlog, Ready, In progress, In review, Done.
- Phase: 0 Set up, 1 Research, 2 Prototype, 3 Plan, 4 Build, 5 Test, 6 Ship, 7 Improve.

Add an issue, then set its phase and its status (one field in each call):

```bash
gh project item-add <number> --owner <owner> --url <issue url>
gh project item-edit <number> --owner <owner> --url <issue url> --field "Phase" --value "4 Build"
gh project item-edit <number> --owner <owner> --url <issue url> --field "Status" --value "Ready"
```

The Work section of `AGENTS.md` says when a ticket's status moves.
````

## Read back

`gh project field-list <number> --owner <owner> --format json --jq '.fields[] | select(.options) | {name, options: [.options[].name]}'` prints the options of Status and of Phase. The views of a board owned by a person:

```bash
gh api graphql -f owner=<owner> -F number=<number> -f query='
query($owner: String!, $number: Int!) {
  user(login: $owner) { projectV2(number: $number) { views(first: 20) { nodes { name layout filter } } } }
}'
```

For an organization, replace `user(login: $owner)` with `organization(login: $owner)`. `gh project view <number> --owner <owner> --web` opens the board for the builder.
