# The security template

Write this to `docs/security.md`. A security reviewer reads it to decide whether the product may go live, so every claim links to its evidence. The baseline rows come from [baseline.md](baseline.md). Where a row has a `<version>` field, write the version from that file.

````markdown
# Security: <product name>

Comes from: `docs/brief.md`, `docs/architecture.md` and the zero-to-one baseline.

## Data

| Data | Sensitivity | Stored where | Who can read it | Kept for |
| --- | --- | --- | --- | --- |
| <...> | <public, internal, personal, secret> | | | |

## Threats

For each point where data enters or leaves the system:

| Entry point | What could go wrong | What stops it | Checked by |
| --- | --- | --- | --- |
| <Sign-in form> | <...> | <...> | <test, review item or tool> |

## Baseline

| Standard | How this project meets it | Evidence | Status |
| --- | --- | --- | --- |
| NIST SSDF <version> | | | <met, partly, not yet, does not apply> |
| OWASP ASVS <version>, level 1 | | | |
| SLSA build record | | | |
| List of software components | | | |
| WCAG <version>, level AA | | | |
| Conventional Commits and Semantic Versioning | | | |

## Manual checks before a release

The Test phase goes through this list, because no tool decides these points:

- [ ] <ASVS level 1 requirements that apply and that no automated test covers, one line each>
- [ ] Keyboard order, visible focus and sensible reading order on every screen.

## Secrets and access

<Which kinds of secrets exist and where they are kept, such as GitHub environments or the hosting's settings. `docs/operations.md` lists them by name. Who can change them, who has admin rights on the repository and the hosting, and how access is removed when a person leaves.>

## Dependencies

<How dependencies are chosen, pinned, updated and checked for known vulnerabilities.>

## Project rules

<What this project must meet beyond the baseline: the regulations of its sector or country and the standards of its organization, each with its source, how it is met, and the evidence. Write "None beyond the baseline, confirmed by <name> on <date>" when that is the case.>

## Reporting a vulnerability

<How a person outside reports a problem, and who answers within what time.>

## Accepted risks

| Risk | Why it is accepted | Accepted by | Date | Review on |
| --- | --- | --- | --- | --- |
````
