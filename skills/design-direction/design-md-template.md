# The design direction template

Write this to `docs/design.md` after the builder chose. It is part of the shared record, and every review checks a screen against it. State decisions, with the reason for each, so that a session can decide a case this file did not foresee.

Keep it short enough to read in two minutes. A component that tickets reuse belongs in the code, and this file names where it is.

````markdown
# Design direction: <product name>

Comes from: `docs/design/brief.md` and the variant chosen on <date> (`docs/design/<screenshot file>`).

## The memorable thing

<The one element that carries the identity, and where it appears. Everything else stays quiet around it.>

## Tokens

| Token | Value | Used for |
| --- | --- | --- |
| `<color name>` | `<hex>` | <role> |

Type: <typeface> for <role>, <typeface> for <role>. Scale: <sizes>. Spacing unit: <value>. Corner radius: <value, and where it differs>.

The tokens live in code at `<path, filled in by the first ticket that builds a screen>`. Use them by name, because a value typed by hand drifts.

## Layout rules

- <How a page is built: the grid, the alignment, the maximum line length, what comes first on every screen and why.>
- <How it changes on a small screen.>

## Patterns

| Need | Use | Where it is in code |
| --- | --- | --- |
| <A list of items> | <The pattern, in a few words> | `<path>` |

When a ticket needs a pattern that is not here, build it in the spirit of the rules above. `AGENTS.md` says where a new pattern is recorded.

## Voice

<How the product talks: who it speaks as, sentence case or not, how it names actions, how errors and empty states read. Two real examples.>

## Floor

Every screen meets these without being asked, because a person who cannot use a screen gets nothing from the rest of it: it works on a phone, it works with the keyboard and shows where the focus is, its text contrast passes WCAG level AA in the version that `docs/security.md` names, and it respects the reduced motion setting.

## Builder's scores

| Line | Score | Date |
| --- | --- | --- |
| Fit to the subject | | |
| Placement and hierarchy | | |
| Real content | | |
| Feel | | |
| Usefulness | | |
````
