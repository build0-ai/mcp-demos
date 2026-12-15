# Workiz × Claude / ChatGPT: prototype MCP server

A working prototype that lets field service businesses use Workiz from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Workiz's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## Built for dispatchers and field service owners — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Today's schedule | "What is on the schedule today and who is assigned?" | daily |
| Open jobs | "Which jobs are still open?" | daily |
| Find a job by customer or phone | "Find the Martinez water heater job" | daily |
| Read tech notes | "What did the tech write on the Martinez job?" | daily |
| Open leads | "Which leads are still being worked?" | daily |
| Overdue invoices | "Which invoices are past due?" | weekly |
| Customers with balances | "Which clients have past-due balances?" | weekly |

## 10 tools, designed for how dispatchers and owners talk

| Tool | Ask it… |
|---|---|
| search | "Find the Martinez water heater job." "Look up 555-0142." |
| list_jobs / get_job | "What is on the schedule today?" "Which jobs are still open?" "Pull up job 1042." |
| list_job_notes | "What did the tech write on the Martinez job?" |
| list_leads / get_lead | "What new leads came in this week?" "Which leads haven't been converted?" |
| list_clients / get_client | "Find Dana Brooks." "Who owes us money?" |
| list_invoices | "Which invoices are overdue?" "What did we invoice this month?" |
| list_team | lookup used to resolve names like "Mike's jobs" |

## Try it (about 5 minutes)

This prototype is read-only and uses the Workiz Developer API (v2), which needs the Developer API add-on on your Workiz plan:

1. In Workiz, open the Developer page and generate your API credentials (see https://developer.workiz.com).
2. Copy the API token (sent as `Authorization: Bearer`).
3. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "workiz": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "workiz"],
      "env": { "WORKIZ_API_TOKEN": "your token" }
    }
  }
}
```

4. Restart Claude and ask: *"Show today's schedule, flag any jobs that are still open from earlier this week, and list invoices that are past due."*

## What the production version adds
OAuth sign-in (no pasted tokens), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI, tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
