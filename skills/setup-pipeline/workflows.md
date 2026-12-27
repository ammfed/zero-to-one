# Workflow templates

The files below are templates in Markdown. Write each one to the path in its heading and replace every `<...>` field with the real command of the stack. The action versions are the ones in GitHub's documentation on 27 December 2026. Dependabot, set up at the end of this file, proposes newer ones.

Workflows get the least permission that works, so that a faulty step or a compromised action can change little. `permissions: contents: read` at the top is the default for every job, and a job that needs more asks for it by name.

A `run:` script takes a value from GitHub through an environment variable, as the templates do, and holds no `${{ ... }}` expression. GitHub pastes an expression into the script as text, so a tag or branch name that holds shell characters would run as a command.

## `.github/workflows/ci.yml`

The job name `check` is the name that the ruleset requires, so keep it.

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v6
      # <Set up the stack here. For Node: actions/setup-node@v7 with node-version-file and cache.>
      - name: Install
        run: <install what the lock file names>
      - name: Lint
        run: <lint command>
      - name: Type check
        run: <type check command>
      - name: Test
        run: <the command that runs every test>
      - name: Build
        run: <build command>
      - name: Accessibility
        run: <accessibility check command>

  dependency-review:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/dependency-review-action@v4
```

Notes for filling it in:

- **Install from the lock file**, so that the pipeline tests the same versions of the dependencies that the builder ran.
- **Every test, every time.** The Test step runs the whole suite. A pull request that runs only its own tests cannot show that it broke an earlier slice.
- **Accessibility.** For a product with screens, run an automated check against the built pages: axe-core through the browser test tool of the stack, or `pa11y-ci`. It finds missing labels and low contrast. The Test phase checks by hand what no tool can judge. Remove the step for a product with no screen.
- **Dependency review** fails a pull request that adds a dependency with a known vulnerability. Remove the job when GitHub refuses it for the plan.
- **A step that does not apply** to the stack is removed, with a line in `docs/architecture.md` under "Tests" that says why.

## Require the check

Add the required check to the ruleset `main`. The body replaces all rules, so the command reads the ruleset, replaces any earlier status check rule, and writes it back:

```bash
id=$(gh api repos/<owner>/<name>/rulesets --jq '.[] | select(.name=="main") | .id')
gh api "repos/<owner>/<name>/rulesets/$id" --jq '{name, target, enforcement, conditions,
  rules: ((.rules | map(select(.type != "required_status_checks"))) + [{
    type: "required_status_checks",
    parameters: {strict_required_status_checks_policy: true,
                 required_status_checks: [{context: "check"}]}}])}' > ruleset.json
gh api --method PUT "repos/<owner>/<name>/rulesets/$id" --input ruleset.json
rm ruleset.json
```

`strict_required_status_checks_policy` makes a branch come up to date with the main branch before it merges. With several builders this costs a re-run now and then. It is the reason two slices that each passed alone cannot break the main branch together.

When the project has no ruleset because the plan refused it, skip this step. The check still runs and shows on each pull request.

## `.github/workflows/release.yml`

It runs when the `ship` skill publishes a release. It builds the tagged commit, writes the list of software components (SBOM) and the signed build record (attestation), and attaches the files to the release.

```yaml
name: release
on:
  release:
    types: [published]

permissions:
  contents: read

jobs:
  evidence:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      contents: write       # attach files to the release
      id-token: write       # sign the build record
      attestations: write   # store the build record
    steps:
      - uses: actions/checkout@v6
      # <Set up the stack, install and build, as in ci.yml.>
      - name: Package the build
        run: tar -czf "${GITHUB_REPOSITORY#*/}-$TAG.tar.gz" -C <build folder> .
        env:
          TAG: ${{ github.event.release.tag_name }}
      - name: List the software components
        run: gh api "repos/$GITHUB_REPOSITORY/dependency-graph/sbom" --jq .sbom > sbom.spdx.json
        env:
          GH_TOKEN: ${{ github.token }}
      - name: Sign the build record
        uses: actions/attest@v4
        with:
          subject-path: "*.tar.gz"
      - name: Attach to the release
        run: gh release upload "$TAG" *.tar.gz sbom.spdx.json --clobber
        env:
          TAG: ${{ github.event.release.tag_name }}
          GH_TOKEN: ${{ github.token }}
```

Notes:

- **The component list** comes from GitHub's dependency graph, which works for every stack the graph reads. GitHub exports the main branch as it is when the run happens, in SPDX 2.3 format. The `ship` skill releases the head of the main branch, so the list matches the release. A stack tool can replace it: `npm sbom --sbom-format cyclonedx` for Node, or `cyclonedx-py` for Python.
- **The build record** lets anyone check where and from which commit the attached archive was built: `gh attestation verify <file> --repo <owner>/<name>`. It covers the archive of this workflow's own build of the tag. Remove the step and its two permissions when the plan refuses it, and record that as the main file of this skill says.
- **A product that ships a container image** attests the image by its digest. See GitHub's page "Using artifact attestations to establish provenance for builds".

## `.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
  - package-ecosystem: <npm, pip, gomod, cargo or another ecosystem of the stack>
    directory: /
    schedule:
      interval: weekly
```

Each update arrives as a pull request and passes the same checks as any change.
