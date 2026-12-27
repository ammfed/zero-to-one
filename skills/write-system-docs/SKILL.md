---
name: write-system-docs
description: Writes the three system documents of a product, which are docs/architecture.md, docs/security.md and docs/operations.md, from the brief, the decisions and the spec. They serve builders, security reviewers and the people who deploy and run the product, and they meet an international compliance baseline with a place for the project's own rules. Use in the Plan phase of zero-to-one for architecture and security, in Build and Ship for operations, and when someone asks for architecture, security or runbook documentation.
metadata:
  version: "0.1.0"
---

# Write the system documents

Three short documents let people outside the build trust and run the product. Each one has named readers, and each one holds only what those readers need.

| Document | Written | Readers | Template |
| --- | --- | --- | --- |
| `docs/architecture.md` | Plan | Builders and their agents, deployment | [architecture-template.md](architecture-template.md) |
| `docs/security.md` | Plan | Security reviewers, the owner | [security-template.md](security-template.md) |
| `docs/operations.md` | Draft in Build, complete in Ship | Whoever deploys and runs it | [operations-template.md](operations-template.md) |

## 1. Read the sources

Read `docs/brief.md`, the "Decisions so far" of the map, the spec issue, `docs/adr/`, `GLOSSARY.md` and `docs/design.md`. For operations, also read the pipeline files and the hosting configuration.

Then say where the sources do not match: a constraint in the brief that a decision ignores, a term used in two ways, a "Done means" line that no part of the spec covers. Settle each mismatch with the builder before you write, because a document that hides a mismatch passes it on to every ticket.

## 2. Write each document

Follow the template, and apply these rules to all three:

- **Decisions with reasons.** Write what was decided and why. A reader can then judge a new case, and a reviewer can check the choice.
- **Only what is true here.** For a section that does not apply to this product, keep the heading with one line that says why. General text hides the specific facts a reviewer looks for.
- **The project's words.** Use the terms of `GLOSSARY.md`.
- **A `Comes from:` line** at the top that names the sources. The `handle-change` skill follows these lines when a source changes.
- **Links for detail.** Link an ADR, a pipeline file or a GitHub page. A copy of their content goes stale.

A choice that is hard to reverse (the stack, the hosting, the data store, the sign-in method) gets an ADR in `docs/adr/`, in the format of the `domain-modeling` skill. Record these four choices even when that skill's own conditions would skip one, because `setup-pipeline` and later sessions read them. Propose each such choice to the builder with your recommendation and its cost before you write it down.

### Architecture

The part that keeps tickets consistent is "Where code goes" and "How a slice is built". Write them exactly enough that two agents on two tickets put the same kind of code in the same place. The first ticket of Build names its own slice there as the reference slice after it merges.

### Security

Start from the data: what the product stores, how sensitive it is, and who may see it. Then the threats at each point where data enters or leaves. Then fill the baseline table of the template. [baseline.md](baseline.md) is the source for its rows: it lists each standard with its version, what it asks and how this workflow meets it.

The "Project rules" section holds what this project must meet beyond the baseline: the regulations of its sector or country, and the standards of its organization. Take them from "Constraints" in the brief. Ask the builder who in their organization knows these rules when the brief says "none known" for a product that stores personal data or serves a regulated sector.

### Operations

Write the draft when the pipeline exists, and complete it in Ship. Test each instruction as you write it. A roll back step that nobody ran is a guess, so run it once on staging, as the `setup-pipeline` skill shows, and record the date.

## 3. Check with a fresh reader

Start a subagent with a fresh context for each document. Give it the document and its sources, and one question for its reader's role. For architecture: "You are an agent with a ticket. Where do you put the code, and what is still unclear?" For security: "You review this product before release. What can you not verify from this document and its links?" For operations: "The builder is away and production is down. What do you do, and where are you stuck?" Fix what the reader could not answer. One round is enough for a first version.

## Done when

- The document is on the main branch through a pull request, with its `Comes from:` line.
- The fresh reader could answer its question from the document and its links.
- For security: every row of the baseline table has a status, and every open risk names who accepted it.
