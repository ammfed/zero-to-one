# The operations template

Write this to `docs/operations.md`. Its reader is a person who did not build the product and must deploy it, check it or bring it back. Write commands in full, and test each one.

````markdown
# Operations: <product name>

Comes from: `docs/architecture.md` and the pipeline in `.github/workflows/`.

## Where it runs

| Environment | Address | Hosting | Who has access |
| --- | --- | --- | --- |
| Staging | | | |
| Production | | | |

## Deploy

- **Staging:** <what starts a staging deploy, and where to see the run>.
- **Production:** <the exact steps: the tag, who approves, where the approval button is>.

## Check that it works

<The address to open and what a healthy answer looks like. How to start the smoke run of the `verify-<app>` skill on this address.>

## Roll back

<The exact steps to return production to the previous version, and how long they take. Last tested on <date> on staging.>

## Configuration and secrets

| Name | What it is for | Where it is set |
| --- | --- | --- |
| <NAME> | | <GitHub environment, hosting settings> |

Write the names only. A value written here could be used by everyone who can read the repository.

## Watching it

<Where the logs are, what is monitored, who gets an alert, and what the alert means.>

## Data

<What is backed up, how often, where, and the tested steps to restore. Write "The product stores no data" when that is the case.>

## Routine work

<What must happen on a schedule: renewals, key rotation, dependency updates, and who does it.>

## Who to ask

| For | Person or role | How to reach |
| --- | --- | --- |
````
