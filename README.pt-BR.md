# skills

> 🇺🇸 [Read in English](README.md) (a documentação principal e o catálogo ficam em inglês)

Uma curadoria de agent skills que eu crio e uso no dia a dia, para Claude Code, Cursor e
qualquer agente que leia pastas com `SKILL.md`.

## Instalação

Com o [slliks](https://github.com/godrix/slliks) (atalho `lliks`):

```bash
npx slliks add godrix/skills                 # escolhe numa lista
npx slliks add godrix/skills -s <nome>       # uma skill
npx slliks add godrix/skills --all --link -g # todas, para todos os agentes, no usuário
```

Ou copie uma pasta de [`skills/`](skills) para `.claude/skills`, `.cursor/skills` ou `.agents/skills`.

## Catálogo

A lista de skills fica no [README em inglês](README.md#catalog), gerada automaticamente.

## Contribuindo

Veja o [AGENTS.md](AGENTS.md). Comece pelo [`templates/SKILL.template.md`](templates/SKILL.template.md)
e depois rode `node scripts/catalog.mjs`.

## Licença

[MIT](LICENSE)
