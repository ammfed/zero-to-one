// Tests of scripts/check.mjs. Each test copies the real skill set, breaks one thing
// and expects the check to name exactly that problem. The intents are this repository's
// own rules, stated in AGENTS.md and in the README under "Versions" and "Check": one
// version number, the Agent Skills format, pinned copies that match their record, and
// files an Infinitary runbook accepts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync, symlinkSync, appendFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { checkSkillSet, parseFrontmatter } from "../scripts/check.mjs";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const script = join(repo, "scripts", "check.mjs");
const version = JSON.parse(readFileSync(join(repo, ".claude-plugin", "plugin.json"), "utf8")).version;
const PARTS = [".claude-plugin", "skills", "docs", "runbook.json", "sources.json", "guide.md", "README.md", "CHANGELOG.md", "AGENTS.md", "THIRD_PARTY_NOTICES.md"];

/** A copy of the real skill set in a scratch folder, removed when the test ends. */
function copyOfSkillSet(t) {
  const root = mkdtempSync(join(tmpdir(), "zero-to-one-check-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const part of PARTS) cpSync(join(repo, part), join(root, part), { recursive: true });
  return root;
}

function edit(root, file, change) {
  const path = join(root, file);
  writeFileSync(path, change(readFileSync(path, "utf8")));
}

const editJson = (root, file, change) =>
  edit(root, file, (text) => {
    const data = JSON.parse(text);
    change(data);
    return JSON.stringify(data, null, 2);
  });

test("the skill set in this repository passes the check", () => {
  assert.deepEqual(checkSkillSet(repo), []);
});

test("a runbook version that differs from the plugin version is a problem", (t) => {
  const root = copyOfSkillSet(t);
  editJson(root, "runbook.json", (runbook) => (runbook.version = "9.9.9"));
  assert.deepEqual(checkSkillSet(root), [`runbook.json: version 9.9.9 differs from ${version} in .claude-plugin/plugin.json.`]);
});

test("a skill of this set that carries another version is a problem", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "skills/ship/SKILL.md", (text) => text.replace(`version: "${version}"`, 'version: "9.9.9"'));
  assert.deepEqual(checkSkillSet(root), [`skills/ship/SKILL.md: metadata.version is 9.9.9, but .claude-plugin/plugin.json says ${version}.`]);
});

test("a changelog whose newest entry is another version is a problem", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "CHANGELOG.md", (text) => text.replace(`## [${version}]`, "## [9.9.9]"));
  assert.deepEqual(checkSkillSet(root), [`CHANGELOG.md: its newest entry is 9.9.9, but .claude-plugin/plugin.json says ${version}.`]);
});

test("a plugin version that is not MAJOR.MINOR.PATCH is a problem", (t) => {
  const root = copyOfSkillSet(t);
  editJson(root, ".claude-plugin/plugin.json", (plugin) => (plugin.version = "1.0"));
  assert.ok(checkSkillSet(root).includes('.claude-plugin/plugin.json: version "1.0" is not a MAJOR.MINOR.PATCH number.'));
});

test("a release tag must equal the version, and the matching tag passes", () => {
  assert.deepEqual(checkSkillSet(repo, { GITHUB_REF_TYPE: "tag", GITHUB_REF_NAME: "v9.9.9" }), [
    `The tag v9.9.9 differs from v${version} in .claude-plugin/plugin.json.`,
  ]);
  assert.deepEqual(checkSkillSet(repo, { GITHUB_REF_TYPE: "tag", GITHUB_REF_NAME: `v${version}` }), []);
  assert.deepEqual(checkSkillSet(repo, { GITHUB_REF_TYPE: "branch", GITHUB_REF_NAME: "main" }), []);
});

test("a skill name that differs from its folder is a problem", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "skills/onboard/SKILL.md", (text) => text.replace("name: onboard", "name: onboarding"));
  assert.deepEqual(checkSkillSet(root), ['skills/onboard/SKILL.md: name "onboarding" differs from its folder "onboard".']);
});

test("a skill without a description, or with one over 1024 characters, is a problem", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "skills/ship/SKILL.md", (text) => text.replace(/^description: .*\n/m, ""));
  edit(root, "skills/onboard/SKILL.md", (text) => text.replace(/^description: .*$/m, `description: ${"a".repeat(1025)}`));
  assert.deepEqual(checkSkillSet(root), [
    "skills/onboard/SKILL.md: the description has 1025 characters, more than 1024.",
    "skills/ship/SKILL.md: the description is missing.",
  ]);
});

test("frontmatter that YAML reads differently is a problem", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "skills/ship/SKILL.md", (text) => text.replace(/^description: .*$/m, "description: Releases a version: tags it and deploys it."));
  assert.deepEqual(checkSkillSet(root), ["skills/ship/SKILL.md: the frontmatter block is missing or is not valid YAML."]);
});

test("parseFrontmatter reads plain, quoted, nested and block values", () => {
  const text = ['---', 'name: ship', 'description: "Tags it: then deploys."', "metadata:", '  version: "0.1.0"', "notes: >-", "  first line", "  second line", "---", "# Ship"].join("\n");
  assert.deepEqual(parseFrontmatter(text), {
    name: "ship",
    description: "Tags it: then deploys.",
    metadata: { version: "0.1.0" },
    notes: "first line second line",
  });
  assert.equal(parseFrontmatter("# No frontmatter\n"), null);
});

test("a pinned copy that was edited is a problem", (t) => {
  const root = copyOfSkillSet(t);
  appendFileSync(join(root, "skills/wayfinder/SKILL.md"), "\nOne more line.\n");
  assert.deepEqual(checkSkillSet(root), ["skills/wayfinder/SKILL.md: differs from the pinned copy that sources.json records."]);
});

test("a file added to a pinned copy, or removed from it, is a problem", (t) => {
  const root = copyOfSkillSet(t);
  writeFileSync(join(root, "skills/grilling/EXTRA.md"), "# Extra\n");
  rmSync(join(root, "skills/triage/AGENT-BRIEF.md"));
  const problems = checkSkillSet(root);
  assert.ok(problems.includes("skills/grilling/EXTRA.md: not listed in sources.json."));
  assert.ok(problems.includes("skills/triage/AGENT-BRIEF.md: listed in sources.json but missing."));
});

test("a skill folder that sources.json does not list is a problem, and so is a listed skill with no folder", (t) => {
  const root = copyOfSkillSet(t);
  mkdirSync(join(root, "skills/extra-skill"));
  writeFileSync(join(root, "skills/extra-skill/SKILL.md"), "---\nname: extra-skill\ndescription: An extra skill.\n---\n# Extra\n");
  rmSync(join(root, "skills/handoff"), { recursive: true });
  assert.deepEqual(checkSkillSet(root), [
    "sources.json: the skill extra-skill is listed neither as own nor as copied.",
    "sources.json: lists handoff, but skills/handoff is missing.",
  ]);
});

test("a file an Infinitary runbook refuses is a problem: a script, a YAML file, a symbolic link", (t) => {
  const root = copyOfSkillSet(t);
  writeFileSync(join(root, "skills/onboard/run.sh"), "#!/bin/sh\n");
  writeFileSync(join(root, "skills/ship/release.yml"), "name: release\n");
  symlinkSync("SKILL.md", join(root, "skills/write-brief/LINK.md"));
  assert.deepEqual(checkSkillSet(root), [
    "skills/onboard/run.sh: this file ending is not allowed in an Infinitary runbook.",
    "skills/ship/release.yml: this file ending is not allowed in an Infinitary runbook.",
    "skills/write-brief/LINK.md: a symbolic link, which an Infinitary runbook refuses.",
  ]);
});

test("a link to a missing file is a problem, and an example link inside a code block is not", (t) => {
  const root = copyOfSkillSet(t);
  edit(root, "skills/ship/SKILL.md", (text) => `${text}\nSee [the notes](missing.md) and [another skill](../onboard/SKILL.md).\n\n\`\`\`\`markdown\n\`\`\`yaml\nkey: value\n\`\`\`\n[an example](example.md)\n\`\`\`\`\n\nInline \`[text](inline.md)\` and [a site](https://example.com/page.md) are fine.\n`);
  assert.deepEqual(checkSkillSet(root), [
    "skills/ship/SKILL.md: the link missing.md leads to no file in this skill's folder.",
    "skills/ship/SKILL.md: the link ../onboard/SKILL.md leads to no file in this skill's folder.",
  ]);
});

test("a main file of this set with 200 lines is a problem, and one with 199 lines is not", (t) => {
  const root = copyOfSkillSet(t);
  const lines = readFileSync(join(root, "skills/ship/SKILL.md"), "utf8").trimEnd().split("\n");
  const padded = (count) => `${[...lines, ...Array(count - lines.length).fill("More text.")].join("\n")}\n`;
  writeFileSync(join(root, "skills/ship/SKILL.md"), padded(199));
  assert.deepEqual(checkSkillSet(root), []);
  writeFileSync(join(root, "skills/ship/SKILL.md"), padded(200));
  assert.deepEqual(checkSkillSet(root), ["skills/ship/SKILL.md: 200 lines, and a skill of this set stays under 200."]);
});

test("an em dash in a skill of this set or in the readme is a problem, and pinned copies keep theirs", (t) => {
  const root = copyOfSkillSet(t);
  assert.ok(readFileSync(join(root, "skills/create-verification-skill/SKILL.md"), "utf8").includes("\u2014"));
  appendFileSync(join(root, "skills/onboard/phases/4-build.md"), "\nBuild it \u2014 then test it.\n");
  appendFileSync(join(root, "README.md"), "\nOne \u2014 two.\n");
  assert.deepEqual(checkSkillSet(root), [
    "skills/onboard/phases/4-build.md: holds an em dash, which this skill set does not use.",
    "README.md: holds an em dash, which this skill set does not use.",
  ]);
});

test("license notices that miss a source's commit or copyright line are a problem", (t) => {
  const root = copyOfSkillSet(t);
  const pstack = JSON.parse(readFileSync(join(root, "sources.json"), "utf8")).sources.find((source) => source.id === "pstack");
  edit(root, "THIRD_PARTY_NOTICES.md", (text) => text.replaceAll(pstack.commit, "").replaceAll(pstack.copyright, ""));
  assert.deepEqual(checkSkillSet(root), [
    `THIRD_PARTY_NOTICES.md: does not name commit ${pstack.commit} of pstack.`,
    `THIRD_PARTY_NOTICES.md: does not carry the notice "${pstack.copyright}".`,
  ]);
});

test("a runbook file without a guide or with another skills folder is a problem", (t) => {
  const root = copyOfSkillSet(t);
  rmSync(join(root, "guide.md"));
  editJson(root, "runbook.json", (runbook) => (runbook.skills = "other"));
  assert.deepEqual(checkSkillSet(root), ['runbook.json: "skills" must name the skills folder.', "runbook.json: the first mate guide guide.md is missing."]);
});

test("the command exits 0 on this repository and 1 with a FAIL line on a broken copy", (t) => {
  const good = spawnSync(process.execPath, [script, repo], { encoding: "utf8" });
  assert.equal(good.status, 0);
  assert.match(good.stdout, /^OK 29 skills meet the Agent Skills format \(8 own, 21 pinned copies\)\.$/m);

  const root = copyOfSkillSet(t);
  editJson(root, "runbook.json", (runbook) => (runbook.version = "9.9.9"));
  const bad = spawnSync(process.execPath, [script, root], { encoding: "utf8" });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /^FAIL runbook\.json: version 9\.9\.9 differs from /m);
  assert.match(bad.stderr, /^1 problem found\.$/m);
});
