# skills

> 🇧🇷 [Leia em português](README.pt-BR.md)

A curated set of agent skills I build and use every day, for Claude Code, Cursor and any
agent that reads `SKILL.md` folders.

## Install

With [slliks](https://github.com/godrix/slliks) (alias `lliks`):

```bash
npx slliks add godrix/skills                 # pick from a list
npx slliks add godrix/skills -s <name>       # one skill
npx slliks add godrix/skills --all --link -g # everything, for every agent, user-wide
```

Or copy a folder from [`skills/`](skills) into `.claude/skills`, `.cursor/skills` or `.agents/skills`.

## Catalog

<!-- catalog:start -->
_No skills yet._
<!-- catalog:end -->

## Contributing

See [AGENTS.md](AGENTS.md) for how skills are written. Start from
[`templates/SKILL.template.md`](templates/SKILL.template.md), then run:

```bash
node scripts/catalog.mjs
```

## License

[MIT](LICENSE)
