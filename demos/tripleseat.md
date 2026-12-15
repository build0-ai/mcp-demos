# Tripleseat × Claude / ChatGPT: prototype MCP server

A working prototype that lets venue and restaurant sales teams use Tripleseat from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Tripleseat's public API (OpenAPI v1). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## 10 tools, designed for how event sales managers talk

| Tool | Ask it… |
|---|---|
| search_events / get_event | "What's on the books next weekend?" / "Show me the Acme holiday party in full" |
| search_bookings / get_booking | "Which bookings start this month?" |
| search_leads | "What new inquiries came in this week?" |
| search_contacts / search_accounts | "Find Jane Smith" / "Do we have an account for Acme Corp?" |
| list_locations | lookup the assistant uses to filter by venue |
| list_event_notes | "What have we noted on the Smith wedding?" |
| add_event_note | "Note on the Acme dinner: 3 vegan guests" (confirms first) |

## Try it (5 minutes)

1. Tripleseat uses OAuth 2.0: create an API application in your account (Settings > API), complete the authorization flow, and copy the access token. Access tokens expire after 2 hours, so for this demo regenerate it when it lapses.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "tripleseat": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "tripleseat"],
      "env": { "TRIPLESEAT_ACCESS_TOKEN": "your access token" }
    }
  }
}
```

3. Restart Claude and ask: *"Which tentative events in the next 30 days haven't been confirmed, and what are they worth?"*

## What the production version adds
OAuth sign-in with automatic token refresh (no pasting tokens that expire every 2 hours), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (event calendar, booking cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
