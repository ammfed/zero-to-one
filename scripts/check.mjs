#!/usr/bin/env node
// The automatic check of the skill set. It has no dependency, so a builder and a
// pipeline run the same command: node scripts/check.mjs
import { readFileSync, readdirSync, lstatSync, existsSync } from "node:fs";
import { join, dirname, extname, relative, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

// An Infinitary runbook accepts only these file endings, and the skills folder is
// copied into a runbook unchanged.
const RUNBOOK_FILE_ENDINGS = new Set([
  ".md", ".txt", ".json", ".html", ".css", ".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".bmp",
]);
const OWN_SKILL_MAX_LINES = 200;
const NAME_MAX = 64;
const DESCRIPTION_MAX = 1024;
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const EM_DASH = "\u2014";

/**
 * Reads the frontmatter block of a SKILL.md: scalars, block scalars and maps nested by indentation.
 * Returns null for a block that a YAML parser would refuse or read differently, such as an
 * unquoted value that holds a colon and a space.
 */
export function parseFrontmatter(text) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== "---") return null;
  const end = lines.indexOf("---", 1);
  if (end === -1) return null;
  const root = {};
  const stack = [{ indent: -1, map: root }];
  const body = lines.slice(1, end);
  for (let index = 0; index < body.length; index++) {
    const line = body[index];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const match = /^(\s*)([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!match) return null;
    const indent = match[1].length;
    while (stack.at(-1).indent >= indent) stack.pop();
    const parent = stack.at(-1).map;
    const raw = match[3].trim();
    if (raw === "") {
      parent[match[2]] = {};
      stack.push({ indent, map: parent[match[2]] });
    } else if (/^[>|][+-]?$/.test(raw)) {
      const block = [];
      while (index + 1 < body.length && (!body[index + 1].trim() || /^\s*/.exec(body[index + 1])[0].length > indent))
        block.push(body[++index].trim());
      parent[match[2]] = block.join(raw.startsWith(">") ? " " : "\n").trim();
    } else {
      const quoted = /^(".*"|'.*')$/.test(raw);
      if (!quoted && (/:\s/.test(raw) || /\s#/.test(raw) || /^[\[{&*!%@`]/.test(raw))) return null;
      parent[match[2]] = unquote(raw);
    }
  }
  return root;
}

function unquote(raw) {
  if (raw.startsWith('"') && raw.endsWith('"') && raw.length > 1) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw.slice(1, -1);
    }
  }
  if (raw.startsWith("'") && raw.endsWith("'") && raw.length > 1) return raw.slice(1, -1).replaceAll("''", "'");
  return raw;
}

function walk(dir) {
  return readdirSync(dir).sort().flatMap((name) => {
    const path = join(dir, name);
    const stat = lstatSync(path);
    if (stat.isSymbolicLink()) return [{ path, link: true }];
    return stat.isDirectory() ? walk(path) : [{ path, link: false }];
  });
}

function readJson(root, file, problems) {
  const path = join(root, file);
  if (!existsSync(path)) {
    problems.push(`${file}: the file is missing.`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    problems.push(`${file}: not valid JSON (${error.message}).`);
    return null;
  }
}

const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const posix = (path) => path.split(sep).join("/");

/** The text outside code blocks and inline code, where a template may show an example link. */
function proseOf(text) {
  const kept = [];
  let fence = null;
  for (const line of text.split(/\r?\n/)) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length && line.trim() === marker) fence = null;
    } else if (marker) fence = marker;
    else kept.push(line.replace(/`[^`\n]*`/g, ""));
  }
  return kept.join("\n");
}

/** Relative Markdown links to files. */
function relativeLinks(text) {
  const links = [];
  for (const match of proseOf(text).matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/")) continue;
    links.push(target);
  }
  return links;
}

/**
 * Checks a skill set folder and returns every problem as one sentence that names the file.
 * `env` carries the pipeline's tag facts, so a release tag that differs from the version fails.
 */
export function checkSkillSet(root, env = {}) {
  const problems = [];
  const skillsDir = join(root, "skills");
  if (!existsSync(skillsDir)) return ["skills: the folder is missing."];

  const plugin = readJson(root, ".claude-plugin/plugin.json", problems);
  const marketplace = readJson(root, ".claude-plugin/marketplace.json", problems);
  const runbook = readJson(root, "runbook.json", problems);
  const sources = readJson(root, "sources.json", problems);

  const version = plugin?.version;
  if (plugin && !SEMVER.test(version ?? "")) problems.push(`.claude-plugin/plugin.json: version "${version}" is not a MAJOR.MINOR.PATCH number.`);
  if (plugin && runbook && runbook.version !== version)
    problems.push(`runbook.json: version ${runbook.version} differs from ${version} in .claude-plugin/plugin.json.`);
  if (plugin && existsSync(join(root, "CHANGELOG.md"))) {
    const top = /^## \[?(\d+\.\d+\.\d+)\]?/m.exec(readFileSync(join(root, "CHANGELOG.md"), "utf8"))?.[1];
    if (top !== version) problems.push(`CHANGELOG.md: its newest entry is ${top ?? "missing"}, but .claude-plugin/plugin.json says ${version}.`);
  } else if (plugin) problems.push("CHANGELOG.md: the file is missing.");
  if (plugin && env.GITHUB_REF_TYPE === "tag" && env.GITHUB_REF_NAME !== `v${version}`)
    problems.push(`The tag ${env.GITHUB_REF_NAME} differs from v${version} in .claude-plugin/plugin.json.`);

  if (plugin && marketplace) {
    const entry = (marketplace.plugins ?? []).find((item) => item.name === plugin.name);
    if (!entry) problems.push(`.claude-plugin/marketplace.json: no plugin entry is named ${plugin.name}.`);
    else if (entry.version !== undefined && entry.version !== version)
      problems.push(`.claude-plugin/marketplace.json: version ${entry.version} differs from ${version}.`);
  }
  if (runbook) {
    for (const key of ["id", "name", "description", "author", "version"])
      if (!runbook[key]) problems.push(`runbook.json: "${key}" is missing.`);
    if (runbook.skills !== "skills") problems.push('runbook.json: "skills" must name the skills folder.');
    if (runbook.firstmate && !existsSync(join(root, runbook.firstmate)))
      problems.push(`runbook.json: the first mate guide ${runbook.firstmate} is missing.`);
  }

  const folders = readdirSync(skillsDir).filter((name) => lstatSync(join(skillsDir, name)).isDirectory()).sort();
  const own = new Set(sources?.own ?? []);
  const copied = new Map((sources?.copied ?? []).map((entry) => [entry.skill, entry]));
  const sourceIds = new Set((sources?.sources ?? []).map((source) => source.id));

  for (const name of folders) {
    const dir = join(skillsDir, name);
    const skillFile = join(dir, "SKILL.md");
    const label = `skills/${name}/SKILL.md`;
    for (const { path, link } of walk(dir)) {
      const rel = posix(relative(root, path));
      if (link) problems.push(`${rel}: a symbolic link, which an Infinitary runbook refuses.`);
      else if (!RUNBOOK_FILE_ENDINGS.has(extname(path).toLowerCase()))
        problems.push(`${rel}: this file ending is not allowed in an Infinitary runbook.`);
    }
    if (!existsSync(skillFile)) {
      problems.push(`${label}: the file is missing.`);
      continue;
    }
    const text = readFileSync(skillFile, "utf8");
    const meta = parseFrontmatter(text);
    if (!meta) {
      problems.push(`${label}: the frontmatter block is missing or is not valid YAML.`);
      continue;
    }
    if (meta.name !== name) problems.push(`${label}: name "${meta.name}" differs from its folder "${name}".`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > NAME_MAX)
      problems.push(`${label}: the name must be 1 to ${NAME_MAX} lowercase letters, digits and single hyphens.`);
    if (typeof meta.description !== "string" || !meta.description.trim()) problems.push(`${label}: the description is missing.`);
    else if (meta.description.length > DESCRIPTION_MAX)
      problems.push(`${label}: the description has ${meta.description.length} characters, more than ${DESCRIPTION_MAX}.`);

    for (const { path, link } of walk(dir)) {
      if (link || extname(path).toLowerCase() !== ".md") continue;
      for (const target of relativeLinks(readFileSync(path, "utf8"))) {
        const to = resolve(dirname(path), target);
        if (!to.startsWith(resolve(dir) + sep) || !existsSync(to))
          problems.push(`${posix(relative(root, path))}: the link ${target} leads to no file in this skill's folder.`);
      }
    }

    if (own.has(name) && copied.has(name)) problems.push(`sources.json: ${name} is listed as both own and copied.`);
    if (own.has(name)) {
      const lines = text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
      if (lines >= OWN_SKILL_MAX_LINES) problems.push(`${label}: ${lines} lines, and a skill of this set stays under ${OWN_SKILL_MAX_LINES}.`);
      if (plugin && meta.metadata?.version !== version)
        problems.push(`${label}: metadata.version is ${meta.metadata?.version ?? "missing"}, but .claude-plugin/plugin.json says ${version}.`);
      for (const { path, link } of walk(dir))
        if (!link && extname(path) === ".md" && readFileSync(path, "utf8").includes(EM_DASH))
          problems.push(`${posix(relative(root, path))}: holds an em dash, which this skill set does not use.`);
    } else if (copied.has(name)) {
      const entry = copied.get(name);
      if (!sourceIds.has(entry.source)) problems.push(`sources.json: ${name} names the unknown source ${entry.source}.`);
      const present = new Set(walk(dir).map(({ path }) => posix(relative(dir, path))));
      for (const [file, hash] of Object.entries(entry.files ?? {})) {
        if (!present.has(file)) problems.push(`skills/${name}/${file}: listed in sources.json but missing.`);
        else if (sha256(join(dir, file)) !== hash)
          problems.push(`skills/${name}/${file}: differs from the pinned copy that sources.json records.`);
        present.delete(file);
      }
      for (const file of present) problems.push(`skills/${name}/${file}: not listed in sources.json.`);
    } else if (sources) problems.push(`sources.json: the skill ${name} is listed neither as own nor as copied.`);
  }
  for (const name of [...own, ...copied.keys()])
    if (!folders.includes(name)) problems.push(`sources.json: lists ${name}, but skills/${name} is missing.`);

  if (sources) {
    const notices = existsSync(join(root, "THIRD_PARTY_NOTICES.md")) ? readFileSync(join(root, "THIRD_PARTY_NOTICES.md"), "utf8") : null;
    if (notices === null) problems.push("THIRD_PARTY_NOTICES.md: the file is missing.");
    for (const source of sources.sources ?? []) {
      for (const key of ["repository", "version", "commit", "license", "copyright"])
        if (!source[key]) problems.push(`sources.json: the source ${source.id} has no ${key}.`);
      if (notices !== null && source.commit && !notices.includes(source.commit))
        problems.push(`THIRD_PARTY_NOTICES.md: does not name commit ${source.commit} of ${source.id}.`);
      if (notices !== null && source.copyright && !notices.includes(source.copyright))
        problems.push(`THIRD_PARTY_NOTICES.md: does not carry the notice "${source.copyright}".`);
    }
  }

  for (const file of ["README.md", "CHANGELOG.md", "guide.md", "AGENTS.md", "docs/research/prompt-patterns.md"]) {
    const path = join(root, file);
    if (existsSync(path) && readFileSync(path, "utf8").includes(EM_DASH))
      problems.push(`${file}: holds an em dash, which this skill set does not use.`);
  }
  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? ".");
  const problems = checkSkillSet(root, process.env);
  if (problems.length) {
    for (const problem of problems) console.error(`FAIL ${problem}`);
    console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"} found.`);
    process.exit(1);
  }
  const sources = JSON.parse(readFileSync(join(root, "sources.json"), "utf8"));
  const version = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8")).version;
  console.log(`OK ${sources.own.length + sources.copied.length} skills meet the Agent Skills format (${sources.own.length} own, ${sources.copied.length} pinned copies).`);
  console.log(`OK the plugin file, the runbook file, the changelog and every own skill carry version ${version}.`);
  console.log("OK every pinned copy matches sources.json, and every file may sit in an Infinitary runbook.");
}
