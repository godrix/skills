# AGENTS.md

Rules for humans and AI agents working on **godrix/skills**: a curated collection of agent
skills (folders with a `SKILL.md`), installable with [slliks](https://github.com/godrix/slliks).

## Language

- **English is the project standard**: skill content, folder names, frontmatter, commits, PRs.
- `README.pt-BR.md` is a translation of `README.md` (except the catalog, which lives only in
  English). Update both in the same commit when the README text changes.

## Layout

```
skills/<name>/SKILL.md      the skill (required)
skills/<name>/scripts/      executable helpers the skill runs (optional)
skills/<name>/references/   long docs the agent reads on demand (optional)
skills/<name>/assets/       templates, images, data files (optional)
templates/                  starting points; never name a file SKILL.md here
scripts/catalog.mjs         validates skills and regenerates the README catalog
```

- **Flat layout**: one level, `skills/<name>/`. No category folders; group in the README if needed.
- **Only real skills may contain a file named `SKILL.md`.** Installers treat any folder with a
  `SKILL.md` as a skill, so templates and examples must use another name.

## Writing a skill

1. **Name**: kebab-case, English, describes the job (`pr-review`, `commit-message`).
   The folder name must equal the frontmatter `name`.
2. **Description**: says *when* to use the skill, not only what it does. It is what the agent
   reads to decide whether to load it. Start with "Use when …". Max 1024 characters.
3. **Body**: short and actionable: when to use, when not to, steps, how to verify.
   Move anything long to `references/` and tell the agent when to read it.
4. **Scripts**: must run without interactive input, document their dependencies, and never
   embed secrets. Prefer Node or POSIX shell.
5. **Self-contained**: a skill must work after being copied alone into a skills folder. No paths
   pointing outside its own folder.

## Curation rules

- Only add skills that are actually used and tested in real work.
- No secrets, tokens, internal URLs, client names or company-private content. This repo is public.
- One skill = one job. Split skills that try to do several unrelated things.
- Removing or renaming a skill breaks `lliks add godrix/skills -s <name>`: note it in the commit.

## Workflow

```bash
cp -r templates/SKILL.template.md skills/<name>/SKILL.md   # then edit
node scripts/catalog.mjs                                     # validate + update README catalog
```

- CI runs `node scripts/catalog.mjs --check`: it fails on invalid frontmatter, mismatched names
  or an outdated README catalog.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org), scoped by skill:
  `feat(pr-review): add security checklist`, `fix(commit-message): …`, `docs: …`.
