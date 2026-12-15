# FieldPulse × Claude / ChatGPT: prototype MCP server

A working prototype that lets service-trade owners and office managers use FieldPulse from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on FieldPulse's public Open API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for service-trade owners and office managers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Check today's open jobs | "What jobs are open today?" | daily |
| Look up a customer | "Find the Johnson account. What is their service address?" | daily |
| Chase unpaid invoices | "Which invoices are still unpaid?" | weekly |
| Follow up on estimates | "Which estimates are still pending?" | weekly |
| Check payments received | "What payments came in this week?" | weekly |
| Add a new customer | "Add a new customer: Dana Lee, 12 Oak St" | daily |
| Check a job's status | "Where is the Johnson job at?" | daily |

## 10 tools, designed for how contractors talk

| Tool | Ask it… |
|---|---|
| list_customers / get_customer | "Find the Johnson account." "What is their service address?" |
| list_jobs / get_job / list_job_status_workflows | "What jobs were created this week?" "Show open jobs for the Johnson account." |
| list_estimates | "Which estimates are still waiting on an answer?" |
| list_invoices / get_invoice | "Which invoices are unpaid?" "What did we bill Johnson?" |
| list_payments | "What payments came in this week?" |
| create_customer | "Add Maria Lopez, 555-0134, 12 Oak St" (shows the details and confirms first) |

## Try it (about 10 minutes)

FieldPulse API keys are not self-serve: the Developer Platform must be enabled by FieldPulse Support
(support@fieldpulse.com), after which the account owner generates the key under Company Settings → Developer Platform → API Key.

1. Get your API key as above.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "fieldpulse": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "fieldpulse"],
      "env": { "FIELDPULSE_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"List unpaid invoices by customer, oldest first, and which of those customers have open jobs."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write actions with confirmation, an in-chat UI (job board, invoice cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
