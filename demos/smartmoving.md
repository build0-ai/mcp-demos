# SmartMoving × Claude / ChatGPT: prototype MCP server

A working prototype that lets moving-company owners, sales reps and dispatchers use SmartMoving from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on SmartMoving's public API (v1). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key. It is read-first, with one small write tool that always asks you to confirm.

## Built for moving-company owners, sales reps and dispatchers: jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| New lead triage | "What new leads came in today?" | daily |
| Quote lookup | "Pull up quote 10234" | daily |
| Customer lookup | "Find Jane Smith. What has she booked with us?" | daily |
| Upcoming moves | "Who is moving next week?" | daily |
| Deposit and balance check | "Has the deposit come in on the Smith move?" | daily |
| Job schedule on a move | "When is the Smith move and is delivery done?" | weekly |
| Log a call note | "Note on Smith: has a grand piano, prefers afternoon arrival" | daily |

## 10 tools, designed for how movers talk

| Tool | Ask it… |
|---|---|
| list_leads / get_lead | "What new leads came in today?" |
| search_customers / list_customers | "Find Jane Smith" / "Who is moving next week?" |
| get_customer_opportunities | "What has she booked with us?" |
| get_opportunity / find_quote_by_number | "What's the status of the Smith move?" / "Pull up quote 10234" |
| list_opportunity_jobs | "When is the Smith move?" |
| list_opportunity_payments | "Has the deposit come in?" |
| add_opportunity_note | "Log a note on this quote" (confirms first, needs a Premium-tier key) |

## Try it (5 minutes)

1. In SmartMoving: Settings → Integrations → turn on API access and copy your API key (Basic tier covers all read tools except customer search; notes and search need a Premium-tier key).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "smartmoving": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "smartmoving"],
      "env": { "SMARTMOVING_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Show customers with a service date next week and tell me which have an unpaid balance."*

Customer data is personal. This demo sends results to the AI assistant you connect it to, so only use it with an assistant and plan your privacy obligations allow.

## What the production version adds
Proper OAuth sign-in (no keys to paste), audit logging of every tool call, role-scoped access, hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), more safe write tools (follow-ups, lead updates) with confirmation, an in-chat UI (move-day schedule, quote card), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
