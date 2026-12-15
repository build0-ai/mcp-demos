# Tito × Claude / ChatGPT: prototype MCP server

A working prototype that lets event organizers use Tito from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Tito's public Admin API (v3). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API token.

## Built for event organizers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Sales so far | "How many tickets have we sold for the conference, and what is the revenue?" | daily |
| Ticket type availability | "How many Early Bird tickets are left?" | daily |
| Review recent orders | "Show the newest paid orders for the conference" | daily |
| Unpaid or incomplete orders | "Which orders are unpaid or incomplete?" | weekly |
| Attendee and check-in list | "Who has a ticket but has not checked in?" | daily |
| Discount code usage | "How many times has the SPEAKER code been used?" | weekly |
| Create a promo code | "Create a 20% code for the meetup, 50 uses" | monthly |

## 10 tools, designed for how organizers talk

| Tool | Ask it… |
|---|---|
| list_my_accounts | lookup the assistant uses to find your account slug |
| list_upcoming_events, list_past_events | "What events do I have coming up?" / "What did we run last year?" |
| get_event | "How are ticket sales going for DevConf?" |
| list_releases | "Is Early Bird sold out? Which ticket type sells best?" |
| list_registrations | "Who hasn't paid yet?" / "What orders came in this week?" |
| get_registration | "Show me the details of order ABCD-1" |
| list_tickets | "Who's attending? Who is still missing a name?" |
| list_discount_codes | "How many times was EARLYBIRD used?" |
| create_discount_code | "Make a 20% speaker code, 25 uses" (confirms first) |

## Try it (2 minutes)

1. Sign in at https://id.tito.io, open API access tokens, and generate a new **secret** token (live mode).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "tito": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "tito"],
      "env": { "TITO_API_TOKEN": "your secret token" }
    }
  }
}
```

3. Restart Claude and ask: *"For my next event, show ticket sales by ticket type and list every unpaid order older than 3 days."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (sales dashboard, attendee check-in view), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
