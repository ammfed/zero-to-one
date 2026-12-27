---
name: ship
description: Releases an accepted product version to production. It checks that the Test phase is done, chooses the version number, writes release notes a stakeholder can read, tags the release, waits for the builder's approval of the production deploy, checks production, and completes the operations document. Use in the Ship phase of zero-to-one, or when someone asks to release, deploy to production, tag a version or write release notes.
metadata:
  version: "0.1.0"
---

# Ship

A release says: this exact version was tested, the stakeholder accepted it, and anyone can check what was built. This skill makes each part of that sentence true and leaves a record of it.

The builder decides two things here, the version number and the approval of the production deploy. You prepare both and wait.

## 1. Check that the product is ready

Read the facts, and stop with a clear report if one fails:

- The newest acceptance issue is closed with the stakeholder's yes: `gh issue list --label acceptance --state closed --limit 1`. Its first line names the accepted commit.
- The main branch holds the accepted work and nothing else: `git fetch origin && git log <accepted commit>..origin/main --oneline` prints nothing, or the one line `chore: release vX.Y.Z` of step 3. Other work that merged after the yes was not accepted, so it goes back to the Test phase.
- The newest `ci.yml` run and the newest `deploy.yml` run passed for the head of the main branch: `gh run list --branch main --commit "$(git rev-parse origin/main)" --json workflowName,conclusion`.
- No issue with the label `bug` is open, or the acceptance issue says that the stakeholder ships with it.

An earlier session may have started this release. When the `chore: release vX.Y.Z` commit is already on the main branch, steps 2 and 3 are done: take the version from `CHANGELOG.md` and continue at step 4. When `gh release view vX.Y.Z` already shows the release, continue at step 5. A second run of a finished step would add a second changelog entry.

## 2. Choose the version number

Use Semantic Versioning, and recommend a number with the reason:

- The first release is `0.1.0`.
- Later: a release that only fixes defects raises the last number, a release that adds something raises the middle number, and a release that breaks what users rely on raises the first.
- Below `1.0.0` means "this may still change". Recommend `1.0.0` when people outside the team depend on the product.

Read what changed since the last tag from the merged pull requests: `git log <last tag>..origin/main --oneline`, or the whole history for a first release. Their titles follow Conventional Commits, so `feat:` and `fix:` show which number rises. When one pull request delivered the whole spec, read the closed tickets of the spec instead.

## 3. Write the release notes

Add a section to `CHANGELOG.md`, newest first, with the heading `## [X.Y.Z] - YYYY-MM-DD`. Write for the stakeholder. Say what a person can do now, in the words of `GLOSSARY.md`, under "Added", "Changed" and "Fixed". A list of commit titles tells a stakeholder nothing, so rewrite each change as its effect.

Put the changelog on the main branch through a pull request titled `chore: release vX.Y.Z`.

## 4. Release

Read `## zero-to-one` in `AGENTS.md` first. When it records that production has no approval step, the release command itself puts the version live. Then say so to the builder and wait for the yes before you run it.

The pull request of step 3 put one commit after the accepted commit. Check that it is the only one, as step 1 allows, and release the head of the main branch:

```bash
git fetch origin && git log <accepted commit>..origin/main --oneline   # one line: chore: release vX.Y.Z
gh release create vX.Y.Z --target "$(git rev-parse origin/main)" --title "vX.Y.Z" --notes-file <file with this version's notes>
```

This creates the tag. The tag starts the production deploy, and the release starts the evidence workflow, which attaches the component list and the build record.

## 5. The builder approves production

When the `production` environment asks for approval, the deploy run waits. Give the builder the link to the run of the tag (`gh run list --workflow deploy.yml --branch vX.Y.Z --limit 1 --json url,status`) and say what approving does: the accepted version goes live for its users. The approval is the builder's own click on GitHub. Wait for it.

## 6. Check production

- The deploy run of the tag passed, and the production address answers.
- Run the smoke run of the `verify-<app>` skill on the production address. It changes no data, because production data belongs to its users.
- `gh release view vX.Y.Z` lists the attached files. When the project has a build record, `gh attestation verify <file> --repo <owner>/<name>` passes.

**If production is broken:** roll back first with the steps in `docs/operations.md`, because users are affected while you look for the cause. Then open an issue with the label `bug`, and tell the builder what happened and what runs now. A first release has no earlier version to return to. Say so to the builder, and fix it through a `bug` ticket and a new release.

## 7. Leave it operable

- Complete `docs/operations.md` with the `write-system-docs` skill. Every section is filled in, and the "Roll back" section has the date of its test.
- Update the baseline table in `docs/security.md` with links to this release's evidence.
- Move the finished items on the board to Done.

## 8. Tell the stakeholders

Draft a short note for the builder to send: what people can do now, the address, what is not in this version, and how to report a problem (the issue forms). Use plain words and the stakeholder's terms. The builder sends it, because it speaks for them.

## Done when

- `gh release view vX.Y.Z` shows the release with its notes and attached files, and `git tag --contains <accepted commit>` prints the tag.
- The deploy run of the tag passed, and the smoke run passed on the production address.
- `docs/operations.md` is complete on the main branch, with the "Last tested on" date in its "Roll back" section.
- The builder has the note for the stakeholders.

Then the Improve phase starts, as the `onboard` skill describes.
