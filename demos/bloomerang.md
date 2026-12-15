# Bloomerang × Claude / ChatGPT: prototype MCP server

A working prototype that lets nonprofit development teams use Bloomerang from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Bloomerang's public REST API (v2). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for fundraisers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Prep for a donor call | "Pull up Mary Johnson. What's her lifetime giving and last gift?" | daily |
| Log a call or meeting | "Log a call with Mary: she will renew in March" | daily |
| Check when we last reached out | "When did we last talk to Mary?" | weekly |
| Review recent gifts | "What gifts came in this week?" | daily |
| Check giving to a campaign | "Show gifts to the Spring Appeal" | monthly |
| Review new constituents | "Who did we add this month?" | weekly |
| See where a donor's money went | "Which funds did the Garcia family give to?" | monthly |

## 10 tools, designed for how fundraisers talk

| Tool | Ask it… |
|---|---|
| search_constituents / get_constituent | "Pull up Mary Johnson." "What's her lifetime giving and last gift?" |
| get_constituent_timeline | "When did we last talk to Mary, and what did she give?" |
| list_gifts / get_transaction | "What did the Smith family give this year?" "Show gifts over $1,000." |
| list_interactions | "Have we thanked Mary for her last gift?" |
| list_recent_constituents | "Who was added or updated this week?" |
| list_funds, list_campaigns | "How is the year-end appeal doing?" |
| log_interaction | "Log a thank-you call to Mary today: she'll renew in June" (confirms first) |

## Try it (2 minutes)

1. In Bloomerang: click your user icon → Edit My User → API keys → generate a private key (Administrator users only). Treat it like a password: it has full access.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "bloomerang": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "bloomerang"],
      "env": { "BLOOMERANG_API_KEY": "your private key" }
    }
  }
}
```

3. Restart Claude and ask: *"Which donors gave over $500 last year but haven't given or been contacted in the last 6 months?"*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (donor cards, giving timeline), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
