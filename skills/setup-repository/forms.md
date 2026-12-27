# Issue forms and the pull request template

These files give stakeholders a clear way to report something and give every pull request the same shape. Write each block to the path in its heading. Replace `<owner>/<number>` with the board's owner and number. A new issue then lands on the board when its author can write to the board. The board's "Auto-add to project" workflow, which `board.md` turns on, covers everyone else.

Agents create issues with `gh issue create`, which does not use the forms. The forms are for people in the browser.

## `.github/ISSUE_TEMPLATE/bug.yml`

```yaml
name: Something is wrong
description: The product does not do what you expected.
labels: ["bug", "needs-triage"]
projects: ["<owner>/<number>"]
body:
  - type: textarea
    id: happened
    attributes:
      label: What happened?
      description: What you did, and what you saw. A screenshot helps.
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: What did you expect?
    validations:
      required: true
  - type: input
    id: where
    attributes:
      label: Where?
      description: The page address, and your browser or device.
```

## `.github/ISSUE_TEMPLATE/idea.yml`

```yaml
name: A need or an idea
description: Something the product should do, or do better.
labels: ["enhancement", "needs-triage"]
projects: ["<owner>/<number>"]
body:
  - type: textarea
    id: need
    attributes:
      label: What do you need to do?
      description: Describe the situation and what you are trying to get done. A solution is welcome but not needed.
    validations:
      required: true
  - type: textarea
    id: today
    attributes:
      label: How do you do it today?
```

## `.github/ISSUE_TEMPLATE/change.yml`

```yaml
name: A change to what was agreed
description: The problem, the people or the constraints changed after the brief or the spec was accepted.
labels: ["change"]
projects: ["<owner>/<number>"]
body:
  - type: textarea
    id: changed
    attributes:
      label: What changed?
      description: What is different now from what the brief or the spec says.
    validations:
      required: true
  - type: textarea
    id: stays
    attributes:
      label: What stays the same?
      description: Leave this empty if you do not know.
```

## `.github/ISSUE_TEMPLATE/config.yml`

```yaml
blank_issues_enabled: true
```

## `.github/pull_request_template.md`

```markdown
Closes #

## What changed and why

## How it was checked

<!-- The evidence: output of the verification skill, screenshots of a changed screen, the tests added. -->

## New patterns

<!-- Each pattern that later tickets should follow, and the shared record file where this pull request records it. Write "None" when there is none. -->

## Other work noticed

<!-- Work outside this ticket that you saw and left for a new ticket. -->
```
