# Hosting, environments and the deploy workflow

The pipeline needs two places where the product runs. **Staging** shows the main branch, and the stakeholder accepts the product there. **Production** shows the last released version. How they are hosted is a decision of the project. This file helps to make it, and gives the workflow for both.

## Choose the hosting

Ask what the product is, and recommend from this table. Say what each choice needs from the builder, because an account or a payment is the builder's step.

| The product is | A sound first choice | Needs from the builder |
| --- | --- | --- |
| Pages built ahead of time, with no server of its own | GitHub Pages, with the workflow below | Nothing more, when the plan offers Pages for this repository |
| A web app with server code or a database | A managed platform that deploys from a command and offers a preview environment | An account, and a token stored as a secret |
| Software for an organization that has its own cloud | What the organization already runs | Access from the organization's platform team |

Prefer the option with the fewest new accounts that meets the constraints in the brief, such as where data may live. Recommend one option with its cost. The hosting is hard to reverse, so record the decision as the `write-system-docs` skill says for such a choice.

## Environments

An environment in GitHub holds the secrets of one place and can ask for approval before a job runs. `<id>` is the numeric id of the approver, printed by `gh api user --jq .id`.

```bash
gh api --method PUT repos/<owner>/<name>/environments/staging
gh api --method PUT repos/<owner>/<name>/environments/production --input - <<'JSON'
{"prevent_self_review": false,
 "reviewers": [{"type": "User", "id": <id>}]}
JSON
```

`prevent_self_review` is `false` so that one builder can approve their own release. In a team, list a second builder as a reviewer too and set it to `true`, so that a second person approves production.

If GitHub refuses the reviewers with a message about the billing plan, create `production` without the body, as `staging` is created. A version tag then deploys to production at once. Record that as the main file of this skill says. The `ship` skill reads the record and asks the builder for the yes before it creates the release.

## `.github/workflows/deploy.yml` for any host

```yaml
name: deploy
on:
  push:
    branches: [main]
    tags: ["v*"]
  workflow_dispatch:
    inputs:
      ref:
        description: The branch, tag or commit to deploy
        required: true
      environment:
        description: Where to deploy it
        required: true
        type: choice
        options: [staging, production]

permissions:
  contents: read

concurrency:
  group: deploy-${{ inputs.environment || (github.ref_type == 'tag' && 'production' || 'staging') }}
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    environment:
      name: ${{ inputs.environment || (github.ref_type == 'tag' && 'production' || 'staging') }}
    env:
      TARGET: ${{ inputs.environment || (github.ref_type == 'tag' && 'production' || 'staging') }}
    steps:
      - uses: actions/checkout@v6
        with:
          ref: ${{ inputs.ref || github.sha }}
      # <Set up the stack, install and build, as in ci.yml.>
      - name: Deploy
        run: <the host's deploy command, which reads $TARGET>
        env:
          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
      - name: Check that it answers
        run: |
          if [ "$TARGET" = "production" ]; then address="<production address>"; else address="<staging address>"; fi
          curl --fail --silent --show-error --retry 8 --retry-delay 15 --retry-all-errors "$address" > /dev/null
```

One job serves both places, so staging and production deploy by the same steps, and a release repeats what staging already proved. The environment's secrets differ, and the workflow does not. A merge to the main branch goes to staging and a version tag goes to production. A production run waits for approval when the `production` environment asks for it.

The two inputs are the way back. `gh workflow run deploy.yml -f ref=<earlier tag> -f environment=production` deploys an earlier version to production again, through the same approval. Write this command in the "Roll back" section of `docs/operations.md`. Test it on staging once: deploy an earlier commit with `-f ref=<earlier commit> -f environment=staging`, see the earlier version, and deploy `-f ref=main` again.

## GitHub Pages with staging in a subfolder

GitHub Pages gives a repository one site. This variant keeps production at the root of the site and staging under `/staging/`, on a branch named `gh-pages`. After the start below, the pipeline is its one writer, because a change by hand would be lost at the next deploy. The site must use relative links, or take its base path from a build setting, because it is served from two paths.

Create the branch and turn Pages on before the first deploy, so that the first run finds an address that answers:

```bash
git worktree add --orphan -b gh-pages ../site-start
touch ../site-start/.nojekyll
git -C ../site-start add .nojekyll
git -C ../site-start commit -m "chore: start the site branch"
git -C ../site-start push origin gh-pages
git worktree remove ../site-start
gh api --method POST repos/<owner>/<name>/pages -f "source[branch]=gh-pages" -f "source[path]=/"
```

In the workflow above, change three things. Give the job `permissions: contents: write`. Set the concurrency group to the one name `deploy-pages`, because staging and production write the same branch and two pushes at once would collide. Replace the Deploy step with this one:

```yaml
      - name: Publish to the gh-pages branch
        run: |
          site="$RUNNER_TEMP/site"
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git fetch origin gh-pages:gh-pages
          git worktree add "$site" gh-pages
          if [ "$TARGET" = "production" ]; then
            find "$site" -mindepth 1 -maxdepth 1 ! -name .git ! -name staging -exec rm -rf {} +
            cp -R <build folder>/. "$site/"
          else
            rm -rf "$site/staging" && mkdir -p "$site/staging"
            cp -R <build folder>/. "$site/staging/"
          fi
          touch "$site/.nojekyll"
          git -C "$site" add --all
          git -C "$site" commit --allow-empty -m "deploy $(git rev-parse HEAD) to $TARGET"
          git -C "$site" push origin gh-pages
```

The addresses are `https://<owner>.github.io/<name>/` for production and `https://<owner>.github.io/<name>/staging/` for staging. The ruleset `main` does not cover `gh-pages`, so the pipeline can push there.
