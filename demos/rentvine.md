# Rentvine × Claude / ChatGPT: prototype MCP server

A working prototype that lets property managers use Rentvine from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Rentvine's public Manager API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for property managers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Rent chase list | "Who is behind on rent? Who owes more than $1,000?" | weekly |
| Renewal pipeline | "Which leases expire in the next 60 days?" | monthly |
| Open maintenance review | "Which work orders have been open more than 7 days?" | daily |
| Log a maintenance request | "Log a leaking kitchen faucet at 12 Elm St unit 3" | daily |
| Close out finished work | "Mark that work order Completed" | daily |
| Tenant or lease lookup on a call | "Look up Maria Lopez and show her lease and balance" | daily |
| Vacancy check | "Which properties have vacant units?" | weekly |

## 10 tools, designed for how property managers talk

| Tool | Ask it… |
|---|---|
| list_expiring_leases | "Which leases expire in the next 60 days?" |
| list_past_due_tenants | "Who's behind on rent? Who owes more than $1,000?" |
| list_leases / get_lease | "Who lives at 12 Elm St unit 3?" / "When does the Johnson lease end?" |
| search_properties | "Which of our single-family homes are vacant?" |
| search_tenants | "Look up Maria Lopez" |
| list_work_orders | "Open maintenance work orders at 12 Elm St?" "Any HVAC requests this month?" |
| create_work_order | "Log a leaking faucet at 12 Elm St unit 3, high priority" (confirms first) |
| update_work_order_status | "Mark the Elm St water heater work order as completed" (confirms first) |
| list_work_order_statuses | lookup the assistant uses to resolve status names |

## Try it (2 minutes)

1. In Rentvine, create an API key (an access key and a secret). Note your account subdomain: the `acme` in `acme.rentvine.com`.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "rentvine": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "rentvine"],
      "env": {
        "RENTVINE_BASE_URL": "https://acme.rentvine.com/api/manager",
        "RENTVINE_CREDENTIALS": "your-access-key:your-secret"
      }
    }
  }
}
```

`RENTVINE_CREDENTIALS` is the access key and the secret joined by a colon. Rentvine uses HTTP Basic auth, and each API key only works on its own account's subdomain.

3. Restart Claude and ask: *"Give me a renewal list: every active lease ending in the next 60 days, with tenant, rent and current balance."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (lease and delinquency boards, work order cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
