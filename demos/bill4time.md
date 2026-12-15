# Bill4Time × Claude / ChatGPT: prototype MCP server

A working prototype that lets law firms and professional-services teams use Bill4Time from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Bill4Time's public B4T API (v1, read-only beta). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for attorneys and billing staff at small firms — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Time logged this week | "What did I log this week?" | daily |
| Unbilled hours on a matter | "How many unbilled hours does the Acme matter have?" | weekly |
| Open matters per client | "Which matters are open for Acme?" | weekly |
| Invoice status | "Which invoices are still prebill or unpaid?" | monthly |
| Payments received | "What payments came in this month?" | monthly |
| Expenses to bill | "What billable expenses are on the Acme matter?" | monthly |
| Staff rates | "What is Jane Doe's billing rate?" | monthly |

## 7 tools, designed for how attorneys and billing staff talk

| Tool | Ask it… |
|---|---|
| list_time_entries | "What did I log this week?" / "How many unbilled hours does the Acme matter have?" |
| list_projects | "Which matters are open for Acme?" |
| list_clients | "Find the Acme client record" |
| list_invoices | "Which invoices are unpaid?" / "What's still sitting in prebill?" |
| list_payments | "What payments came in this month?" |
| list_expenses | "What expenses haven't been billed on the Smith matter?" |
| list_users | "Who is on the team and what are their rates?" |

All tools are read-only, as is the underlying v1 API today. Write tools (log time, create an invoice) are part of the production version.

## Try it (2 minutes)

1. In Bill4Time: Settings → API tab → create an API key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "bill4time": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "bill4time"],
      "env": { "BILL4TIME_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Which unpaid invoices are older than 30 days, and how much unbilled time do those clients have on open matters?"*

Note: Bill4Time puts the API key in the URL path, so treat the key like a password and keep it out of logs and screenshots.

## What the production version adds
OAuth sign-in (no key in the URL), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write tools (log time, draft invoices) with confirmation, an in-chat UI (matter dashboard, WIP and A/R views), audit logging, tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
