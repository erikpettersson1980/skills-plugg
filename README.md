# Skills-plugg

Studieapp för att bygga egna Claude Code-skills, subagenter, hooks och MCP-kopplingar för integrationsutveckling (.NET, MassTransit, RabbitMQ, HTTP-API:er, workers, Azure DevOps). Samma upplägg som OAuth 2.0-plugget i [erik-plugg](https://github.com/erikpettersson1980/erik-plugg). Publiceras med GitHub Pages (se `.github/workflows/static.yml`).

| Ämne | App | Innehåll |
|---|---|---|
| Skills & agenter | [`skills.html`](skills.html) | Begrepp, flöden steg för steg, håller eller brister (granskning av SKILL.md/agenter/hooks/MCP), förklara högt, quiz, slutprov |

Fördjupning ligger i [`skills/`](skills/): lektioner (`lessons/`), fusklapp (`reference/`) och delade komponenter (`assets/`).

## Köra lokalt

Öppna `index.html` i webbläsaren, eller:

```bash
python3 -m http.server 8000
```

Framsteg (kort du kan, bästa resultat) sparas i webbläsarens `localStorage`.

## Källor

- [Claude Code – Skills](https://code.claude.com/docs/en/skills)
- [Claude Code – Subagenter](https://code.claude.com/docs/en/sub-agents)
- [Claude Code – Hooks](https://code.claude.com/docs/en/hooks)
- [Claude Code – MCP](https://code.claude.com/docs/en/mcp)
- [Claude Code – CLAUDE.md / memory](https://code.claude.com/docs/en/memory)
- [Anthropic Engineering – Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [MassTransit – Exceptions](https://masstransit-project.com/usage/exceptions), [Transactional outbox](https://masstransit.io/documentation/patterns/transactional-outbox)
- [adr.github.io – ADR-mallar](https://adr.github.io/adr-templates)
