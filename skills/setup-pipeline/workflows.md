# Workflow templates

The files below are templates in Markdown. Write each one to the path in its heading and replace every `<...>` field with the real command of the stack. The action versions are the ones in GitHub's documentation on 27 December 2026. Dependabot, set up at the end of this file, proposes newer ones.

Workflows get the least permission that works. `permissions: contents: read` at the top is the default for every job, and a job that needs more asks for it by name.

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
        run: <install exactly what the lock file names>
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
        run: tar -czf "${{ github.event.repository.name }}-${{ github.event.release.tag_name }}.tar.gz" -C <build folder> .
      - name: List the software components
        run: gh api "repos/${{ github.repository }}/dependency-graph/sbom" --jq .sbom > sbom.spdx.json
        env:
          GH_TOKEN: ${{ github.token }}
      - name: Sign the build record
        uses: actions/attest@v4
        with:
          subject-path: "*.tar.gz"
      - name: Attach to the release
        run: gh release upload "${{ github.event.release.tag_name }}" *.tar.gz sbom.spdx.json --clobber
        env:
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
