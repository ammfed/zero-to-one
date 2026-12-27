# Phase 6: Ship

**Goal.** The accepted version runs in production, it has a version number and release notes that a stakeholder can read, and someone other than the builder could operate it.

**Why, in words for the builder.** A release is a promise: this exact version was tested and accepted. The tag, the notes and the build record let anyone check what was built from the tag, and the operations document means the product does not depend on one person's memory.

## Steps

1. Use the `ship` skill in this session. It checks that Test is done, chooses the version number with the builder, updates `CHANGELOG.md`, tags the release, waits for the builder's approval of the production deploy, checks production, and completes `docs/operations.md`.
2. Tell the stakeholders. The `ship` skill drafts the note in plain words.

## Done when

The "Done when" list of the `ship` skill holds. Its three main facts:

- A release tag contains the accepted commit: `git tag --contains <accepted commit>`.
- The production deploy of that tag passed, and the smoke run of `verify-<app>` passed on the production address.
- The "Roll back" section of `docs/operations.md` has its "Last tested on" date.

Then go to [Improve](7-improve.md).
