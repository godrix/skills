#!/usr/bin/env node
// Validates every skill and regenerates the catalog table in README.md.
//
//   node scripts/catalog.mjs          validate + rewrite README.md
//   node scripts/catalog.mjs --check  validate + fail if README.md is outdated (CI)

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = join(ROOT, 'skills');
const README = join(ROOT, 'README.md');
const REPO = 'godrix/skills';
const START = '<!-- catalog:start -->';
const END = '<!-- catalog:end -->';
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function frontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

const errors = [];
const skills = readdirSync(SKILLS, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
  .map((e) => e.name)
  .sort()
  .flatMap((folder) => {
    const file = join(SKILLS, folder, 'SKILL.md');
    if (!existsSync(file)) {
      errors.push(`skills/${folder}: missing SKILL.md`);
      return [];
    }
    const fm = frontmatter(readFileSync(file, 'utf8'));
    if (!fm) {
      errors.push(`skills/${folder}/SKILL.md: missing frontmatter`);
      return [];
    }
    if (!NAME_RE.test(folder)) errors.push(`skills/${folder}: folder name must be kebab-case`);
    if (fm.name !== folder) errors.push(`skills/${folder}: frontmatter name "${fm.name ?? ''}" must equal folder name`);
    if (!fm.description) errors.push(`skills/${folder}: frontmatter description is required`);
    else if (fm.description.length > 1024) errors.push(`skills/${folder}: description over 1024 chars`);
    return [{ name: folder, description: fm.description ?? '' }];
  });

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}

const escape = (s) => s.replace(/\|/g, '\\|');
const table = skills.length
  ? [
      '| Skill | Description | Install |',
      '|---|---|---|',
      ...skills.map(
        (s) => `| [\`${s.name}\`](skills/${s.name}) | ${escape(s.description)} | \`lliks add ${REPO} -s ${s.name}\` |`,
      ),
    ].join('\n')
  : '_No skills yet._';

const readme = readFileSync(README, 'utf8');
const i = readme.indexOf(START);
const j = readme.indexOf(END);
if (i === -1 || j === -1) {
  console.error(`✗ README.md must contain ${START} and ${END}`);
  process.exit(1);
}
const next = `${readme.slice(0, i + START.length)}\n${table}\n${readme.slice(j)}`;

if (process.argv.includes('--check')) {
  if (next !== readme) {
    console.error('✗ README.md catalog is outdated. Run: node scripts/catalog.mjs');
    process.exit(1);
  }
  console.log(`✓ ${skills.length} skill(s) valid, catalog up to date`);
} else {
  writeFileSync(README, next);
  console.log(`✓ ${skills.length} skill(s) valid, README.md updated`);
}
