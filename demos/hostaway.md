# Hostaway × Claude / ChatGPT: prototype MCP server

A working prototype that lets property managers use Hostaway from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Hostaway's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## Built for vacation rental managers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Arrivals and departures | "Who is arriving this weekend? What checks out Friday?" | daily |
| Guest inbox triage | "What guest messages are waiting on a reply?" | daily |
| Draft and send a reply | "Read the thread with the Alvarez party and reply with the door code" | daily |
| Balance owed | "What does Mr. Alvarez still owe?" | weekly |
| Calendar and price check | "Is the Lake House open July 4 weekend and at what rate?" | weekly |
| Review monitoring | "Any bad reviews this month?" | weekly |
| House rules lookup | "What are the check-in time and house rules at the Lake House?" | daily |

## 9 tools, designed for how vacation rental managers talk

| Tool | Ask it… |
|---|---|
| list_listings / get_listing | "Pull up the Lake House." "What are the house rules and check-in time there?" |
| list_reservations / get_reservation | "Who is arriving this weekend?" "What checks out Friday?" "What does Mr. Alvarez still owe?" |
| get_listing_calendar | "Is the Lake House free July 4-8, and what are we charging?" |
| list_conversations / list_conversation_messages | "What guest messages came in today?" "Show me the thread with the Alvarez booking." |
| list_reviews | "Any bad reviews this month?" |
| send_guest_message | "Reply to Alvarez: early check-in is fine at 1pm" (shows the text and confirms first) |

## Try it (about 5 minutes)

Hostaway uses OAuth client credentials. This prototype does not do the token exchange itself, so get a token once and paste it in:

1. In Hostaway: Settings → Hostaway API → create an API key. Note the Account ID (your client_id) and the secret.
2. Get an access token:

```bash
curl -X POST https://api.hostaway.com/v1/accessTokens   -H "Content-Type: application/x-www-form-urlencoded"   -d "grant_type=client_credentials&client_id=ACCOUNT_ID&client_secret=SECRET&scope=general"
```

   Copy `access_token` from the response (Hostaway tokens are long-lived; repeat if the assistant reports a 403). Automatic token handling and the sign-in screen are part of the production version.
3. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "hostaway": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "hostaway"],
      "env": { "HOSTAWAY_ACCESS_TOKEN": "your access token" }
    }
  }
}
```

4. Restart Claude and ask: *"Show this week's arrivals and departures by property, and flag any guest message I haven't answered."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (turnover board, reservation cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
