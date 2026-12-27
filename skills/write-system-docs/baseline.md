# The compliance baseline

This is the international baseline of zero-to-one. Each row names a public standard, the version read on 27 December 2026, what it asks in plain words, and where this workflow meets it. The baseline table of `security-template.md` gives the shape of a project's own table. This file is the source for its rows, and the project records its own evidence there. Rules of a country, a sector or an organization go in the "Project rules" section of that file. They add to this baseline.

Check the source for a newer version when you set up a project. A standard that moved on is a fact to record in the project, with the version the project follows.

| Standard | Version | What it asks | Where the workflow meets it |
| --- | --- | --- | --- |
| NIST Secure Software Development Framework (SP 800-218) | 1.1, February 2022. Version 1.2 is a draft. | Practices in four groups: prepare the organization, protect the software, produce well-secured software, respond to vulnerabilities. | See the table below. |
| OWASP Application Security Verification Standard | 5.0.0, May 2025 | A list of security requirements to verify. Level 1 is the minimum for every application. | `docs/security.md` lists the level 1 requirements that apply. Tests cover what a test can prove, and the Test phase checks the rest by hand. |
| SLSA, Supply-chain Levels for Software Artifacts | 1.2 | A signed record of how and from which source an artifact was built. Build level 1 needs the record, and level 2 needs it signed by a hosted build platform. | The pipeline of `setup-pipeline` creates a build attestation on GitHub's platform, which reaches build level 2, when the plan offers it for the repository. |
| A list of software components (SBOM), in CycloneDX or SPDX format | CycloneDX 1.7, SPDX 3.0. GitHub's own export uses SPDX 2.3. | A machine-readable list of every component in the release, so that a new vulnerability can be matched to the product. | The pipeline creates the list on each release and attaches it to the GitHub release. |
| Web Content Accessibility Guidelines | 2.2, level AA | People with disabilities can perceive, operate and understand the product. Level AA includes all level A criteria. | `docs/design.md` sets the floor. The pipeline runs an automated accessibility check, and the Test phase checks keyboard use and focus by hand, because automated tools find only part of the failures. |
| Conventional Commits | 1.0.0 | Commit messages with a type, such as `feat:` or `fix:`, that tools and people can read. | `AGENTS.md` asks for it in commits and pull request titles. Squash merge makes the title the commit. |
| Semantic Versioning | 2.0.0 | Version numbers MAJOR.MINOR.PATCH that say whether a change breaks, adds or fixes. | The `ship` skill chooses the number and tags the release. |

Sources: https://csrc.nist.gov/pubs/sp/800/218/final , https://owasp.org/www-project-application-security-verification-standard/ , https://slsa.dev/spec/v1.2/ , https://cyclonedx.org/specification/overview/ , https://spdx.dev/use/specifications/ , https://www.w3.org/TR/WCAG22/ , https://www.conventionalcommits.org/en/v1.0.0/ , https://semver.org/spec/v2.0.0.html

## NIST SSDF practices and this workflow

The framework lists practices and leaves the method to each organization. This table shows the method here, so that a reviewer can find the evidence.

| Practice | In plain words | Met by |
| --- | --- | --- |
| PO.1 Define security requirements | Know what the software must meet | `docs/security.md`, with the project's own rules |
| PO.3 Implement supporting toolchains | Use tools that keep a record | GitHub issues, pull requests and the pipeline |
| PS.1 Protect all forms of code | Nobody changes code unseen | The ruleset of the main branch, pull requests, reviews |
| PS.2 Verify release integrity | A user can check that a release is genuine | The build attestation and `gh attestation verify` |
| PS.3 Archive and protect each release | Keep each release with its records | Version tags, GitHub releases, the attached component list |
| PW.1 Design to meet security requirements | Think about threats before code | The "Threats" table of `docs/security.md`, written in Plan |
| PW.4 Reuse well-secured software | Choose dependencies with care | The dependency review in the pipeline, dependency alerts |
| PW.7 Review code | A second look at every change | `code-review` in a clean session, on every pull request |
| PW.8 Test executable code | Prove behavior by running it | `tdd`, the full test suite in the pipeline, the `verify-<app>` skill |
| RV.1 Identify vulnerabilities | Keep looking after release | Dependency alerts, secret scanning, the vulnerability report path |
| RV.2 Assess and remediate | Fix what is found, by priority | `triage`, then a ticket and a pull request |
| RV.3 Find root causes | Learn from each one | `diagnosing-bugs` and `retro` |

A practice that a project does not meet is named in the SSDF row of that project's table, with the status "partly" or "not yet" and a reason. An honest gap is useful to a reviewer, and a claimed pass without evidence is not.
