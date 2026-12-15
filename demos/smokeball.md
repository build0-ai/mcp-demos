# Smokeball × Claude / ChatGPT: prototype MCP server

A working prototype that lets lawyers and paralegals use Smokeball from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Smokeball's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## Built for lawyers and paralegals — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Deadlines and hearings this week | "What deadlines or hearings do we have this week?" | daily |
| Matter summary before a call | "Summarize the Smith matter and show the latest note" | daily |
| Open task review | "What incomplete tasks are assigned to me?" | daily |
| File note after a client call | "Add a note to the Smith matter: client called, wants to settle" | daily |
| Set a follow-up | "Remind me to file the response on the Smith matter" | daily |
| Time and fees on a matter | "What time and fees are recorded on the Smith matter?" | weekly |
| Invoice status | "Has the Smith invoice been paid?" | monthly |

## 10 tools, designed for how law firms talk

| Tool | Ask it… |
|---|---|
| find_matters / get_matter | "Pull up the Smith matter." "Summarize matter 2024-0153." |
| list_calendar_events | "What matters have deadlines or hearings this week?" |
| list_tasks | "What tasks are still open on the Smith matter?" |
| list_matter_time_entries | "How much unbilled time is on the Smith matter?" |
| list_matter_invoices | "Has the Smith matter been invoiced? What's outstanding?" |
| list_matter_notes | "What's the latest file note on the Smith matter?" |
| add_matter_note | "Add a note to the Smith matter: client called, wants to settle" (confirms first) |
| create_task | "Remind Priya to file the response on Smith by Friday" (confirms first) |
| list_staff | lookup the assistant uses to resolve staff names to IDs |

## Try it (about 10 minutes)

Smokeball's API needs two credentials, and the access token takes one extra step:

1. **API key** (`x-api-key`): issued by Smokeball to registered developer apps, from the Developer Console at https://docs.smokeball.com. Your firm's Smokeball contact can point you to it.
2. **Access token**: Smokeball uses OAuth 2.0 (the app's `client_id` and `client_secret` come from the Developer Console). This prototype does not do the token exchange itself, so get a token once and paste it in. For firm-level access use the Client Credentials grant:

```bash
curl -X POST https://auth.smokeball.com/oauth2/token \
  -u "CLIENT_ID:CLIENT_SECRET" \
  -d grant_type=client_credentials
```

   Copy `access_token` from the response. Tokens expire (typically within the hour), so repeat when the assistant reports a 401. Automatic token refresh and the sign-in screen are part of the production version.
3. Pick your region's base URL (default is US `https://api.smokeball.com`; Australia is `https://api.smokeball.com.au`, UK `https://api.smokeball.co.uk`).
4. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "smokeball": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "smokeball"],
      "env": {
        "SMOKEBALL_API_KEY": "your x-api-key",
        "SMOKEBALL_ACCESS_TOKEN": "your access token",
        "SMOKEBALL_BASE_URL": "https://api.smokeball.com"
      }
    }
  }
}
```

5. Restart Claude and ask: *"Which open matters have an event or task due this week, and is there unbilled time on any of them?"*

## What the production version adds
OAuth sign-in (no API keys or pasted tokens), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (matter cards, deadline calendar), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
