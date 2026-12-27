# The architecture template

Write this to `docs/architecture.md`. It is part of the shared record, so every ticket session reads it first. Aim for two pages. For a section that does not apply, keep the heading with one line that says why.

````markdown
# Architecture: <product name>

Comes from: the spec (#<issue>), the decision map (#<issue>) and `docs/adr/`.

## Overview

<Three or four sentences: what the system is made of, and how a request travels through it.>

```mermaid
flowchart LR
  person[<Person>] --> web[<Web app>] --> api[<Service>] --> db[(<Data store>)]
```

## Stack

| Part | Choice | Why | Decision |
| --- | --- | --- | --- |
| <Language and framework> | <...> | <reason in one clause> | `docs/adr/<file>` |
| <Data store> | | | |
| <Hosting> | | | |

## Parts and their boundaries

- **<Part>**: <what it owns, what it may call, and what may call it>.

## Data

<The main things the system stores, in the words of `GLOSSARY.md`, and how they relate.>

## Where code goes

| Kind of code | Folder | Named like |
| --- | --- | --- |
| <A screen> | `<path>` | `<pattern>` |
| <A service call> | `<path>` | `<pattern>` |
| <A test> | `<path>` | `<pattern>` |

## How a slice is built

<The path of one feature through the layers, in order: for example route, handler, service, store, test. Name the conventions for errors, validation, logging and configuration.>

Reference slice: <the merged first ticket, whose code shows all of this, with paths. The first ticket of Build fills this in.>

## Tests

<Which kinds of tests exist, what each kind proves, where they live, and the commands that run them.>

## Environments

| Environment | Address | Deployed by |
| --- | --- | --- |
| Local | | <command> |
| Staging | | <filled in by `setup-pipeline`> |
| Production | | <filled in by `setup-pipeline`> |

## Quality needs

<Only the needs the brief names, each with a number: load, response time, availability, supported browsers and devices.>
````
