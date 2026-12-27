# Repository settings and the rules of the main branch

`<owner>/<name>` is the repository. Each section says how to run it a second time.

## Merge settings

The command sets the merge method that the Work section of the project's `AGENTS.md` names, and switches the two others off. One ticket is then one commit on the main branch, and the commit carries the pull request's title. Merged branches are deleted, so that stale branches do not pile up. A second run sets the same values again.

```bash
gh api --method PATCH repos/<owner>/<name> \
  -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true -F allow_update_branch=true \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
```

## Security settings

Turn on what the plan allows. A refusal here does not stop the setup: go on, and handle it as "When the plan refuses a feature" below says. A second run changes nothing that is already on.

```bash
gh api --method PUT repos/<owner>/<name>/vulnerability-alerts        # alerts for vulnerable dependencies
gh api --method PUT repos/<owner>/<name>/automated-security-fixes    # pull requests that fix them
gh api --method PATCH repos/<owner>/<name> --input - <<'JSON'
{"security_and_analysis": {"secret_scanning": {"status": "enabled"},
  "secret_scanning_push_protection": {"status": "enabled"}}}
JSON
gh api --method PUT repos/<owner>/<name>/private-vulnerability-reporting
```

The first two work in every repository. Secret scanning blocks a push that holds a password or a key. GitHub can refuse it and private vulnerability reporting for a private repository, with the answer "not available" or "Not Found".

## The ruleset for the main branch

The ruleset makes GitHub enforce what the Work section of the project's `AGENTS.md` asks of the main branch. It also blocks deleting the branch and rewriting its history, because either one loses merged work. `<approvals>` is the number that question 4 of the main file gives.

Look first, because a second ruleset with the same name would apply twice:

```bash
gh api "repos/<owner>/<name>/rulesets" --jq '.[] | select(.name=="main") | .id'
```

With no id, create the ruleset with `--method POST repos/<owner>/<name>/rulesets`. With an id, update it with `--method PUT repos/<owner>/<name>/rulesets/<id>`. The body is the same:

```bash
gh api --method POST repos/<owner>/<name>/rulesets --input - <<'JSON'
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "conditions": {"ref_name": {"include": ["~DEFAULT_BRANCH"], "exclude": []}},
  "rules": [
    {"type": "deletion"},
    {"type": "non_fast_forward"},
    {"type": "required_linear_history"},
    {"type": "pull_request", "parameters": {
      "required_approving_review_count": <approvals>,
      "dismiss_stale_reviews_on_push": true,
      "require_code_owner_review": false,
      "require_last_push_approval": false,
      "required_review_thread_resolution": true,
      "allowed_merge_methods": ["squash"]}}
  ]
}
JSON
```

When the update replaces a ruleset that already has a `required_status_checks` rule, keep that rule in the body, because the body replaces all rules.

## Prove that the rule holds

A ruleset that GitHub lists can still be unenforced, so test it with a direct push that should fail:

```bash
git commit --allow-empty -m "chore: check the rule of the main branch"
git push origin main
```

- **GitHub rejects the push** with a message about repository rules. The rule holds. Remove the local test commit with `git reset HEAD~1`. A second run can repeat this test, because a rejected push leaves nothing behind.
- **GitHub accepts the push.** The rule is not enforced. The empty commit stays and does no harm. Continue with the next section.

## When the plan refuses a feature

What a private repository gets depends on the plan of the account. This table is the one place where this skill set lists the limits. It follows GitHub's documentation of December 2026, and GitHub changes these limits, so the answer of GitHub decides.

| Feature | Public repository | Private repository |
| --- | --- | --- |
| Ruleset of the main branch | Every plan | A paid plan |
| Environments, and GitHub Pages | Every plan | A paid plan |
| Approval step before production (required reviewers) | Every plan | The enterprise plan |
| Signed build record (attestation) | Every plan | The enterprise plan |
| Secret scanning, and the dependency review in pull requests | Every plan | A paid security product |
| Private vulnerability reporting | Every plan | Not offered |

`gh` cannot read the plan, so try each feature and read the answer. GitHub answers a refused feature with an error that names the plan or says the feature is not available, or it accepts a ruleset without enforcing it.

Give the builder these choices, with your recommendation first:

1. **Make the repository public.** Every feature works at no cost. Question 3 of the main file says when to recommend it. The builder decides this, because it shows the code to everyone: `gh repo edit <owner>/<name> --visibility public --accept-visibility-change-consequences`. Then run this file's steps again.
2. **Move to a paid plan** and keep the repository private. The builder does this on GitHub's billing page, because it is a payment. Then run this file's steps again.
3. **Continue without enforced rules.** The rules stay written in `AGENTS.md` and agents follow them, but GitHub does not stop a direct push. This is acceptable for one builder, and a risk for a team.

Record each refusal, and the builder's choice with its date, under `## zero-to-one` in `AGENTS.md`, so that later sessions know which protections exist.
