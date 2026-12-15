# Neon CRM × Claude / ChatGPT: prototype MCP server

A working prototype that lets nonprofit development and fundraising staff use Neon CRM from inside Claude Desktop,
Cursor or any MCP client. Built by Build0 on Neon CRM's public API v2. It is unofficial, and nothing goes through
our servers: it runs on your machine and uses your own Org ID and API key.

## Built for nonprofit development and fundraising staff — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Donor lookup before outreach | "Find Jane Smith and show when her last gift was" | daily |
| Giving history | "What has Jane given over the years?" | weekly |
| Recent gifts review | "What gifts came in this week over $500?" | weekly |
| Recurring gift problems | "Which recurring donations have cards expiring soon?" | monthly |
| Membership renewals | "What is the status of Jane's membership, and when does it end?" | monthly |
| Log a check received | "Log a $250 check from Jane to the General Fund" | weekly |
| Event registration counts | "How many registered for the gala vs capacity?" | weekly |

## 11 tools, designed for how development teams talk

| Tool | Ask it… |
|---|---|
| search_accounts | "Find Jane Smith" / "Which donors have no email on file?" |
| get_account | "Pull up her full record" |
| search_donations | "Who are our top 20 donors this year?" / "What came in for the Spring Appeal?" |
| list_account_donations | "What has Jane given over the years? When was her last gift?" |
| list_recurring_donations | "Whose monthly gifts failed?" / "Which cards expire next month?" |
| list_account_memberships | "Is Jane still a member? When did it lapse?" |
| list_events | "What events are coming up and how is the gala selling?" |
| log_donation | "Log a $250 check from Jane to the General Fund" (confirms first) |
| list_search_fields, list_funds, list_payment_tenders | lookups the assistant uses to build searches and gifts |

## Try it (2 minutes)

1. In Neon CRM: Settings → User Management → open a user, enable **API Access**, copy the API key.
   Your Org ID is the one Neon assigned your organization (ask Neon support if unsure).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "neoncrm": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "neoncrm"],
      "env": { "NEON_ORG_ID": "your org id", "NEON_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Who gave over $1,000 last year but hasn't given this year? Rank them by last gift amount."*

The key inherits the permissions of the Neon user it belongs to, so use a read-focused user for a safe first try.

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (donor cards, giving charts), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
