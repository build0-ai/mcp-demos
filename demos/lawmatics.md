# Lawmatics × Claude / ChatGPT: prototype MCP server

A working prototype that lets law firm intake teams use Lawmatics from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Lawmatics's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## Built for law firm intake teams — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| New leads this week | "What new leads came in this week?" | daily |
| Lead status check | "What has happened with the Alvarez lead? Did they sign the retainer?" | daily |
| Duplicate check before intake | "Is jdoe@example.com already in our system?" | daily |
| Who is calling | "Who is calling from 555-123-1234?" | daily |
| Open follow-up tasks | "What open tasks do we have across matters?" | daily |
| Booked consultations | "What consultations are booked this week?" | daily |
| Create a follow-up | "Call Maria back Friday on her matter" | daily |

## 10 tools, designed for how legal intake teams talk

| Tool | Ask it… |
|---|---|
| list_matters / get_matter | "What new leads came in this week?" "Pull up matter 1234 in full." (Lawmatics calls leads and cases "prospects"/matters) |
| list_matter_activity | "What has happened with the Alvarez lead? Did they sign the retainer?" |
| find_contact_by_name / _email / _phone | "Is jdoe@example.com already in our system?" "Who is calling from 555-123-1234?" |
| list_tasks | "What follow-ups are still open?" |
| list_events | "What consultations are booked this week?" |
| list_practice_areas | lookup used to resolve "estate planning" into an ID for filtering |
| create_task | "Add a task on the Alvarez matter to call her back Friday" (confirms first) |

## Try it (about 10 minutes)

Lawmatics API access is enabled per account, so this takes a few steps:

1. Ask Lawmatics support to enable Developer Settings on your account, then in Lawmatics go to Settings → Developers and create a Developer App to get a Client ID and Client Secret (admins only).
2. Follow the OAuth 2 steps at https://docs.lawmatics.com to exchange them for an access token (a one-time authorization-code flow; the token is sent as `Authorization: Bearer`). This prototype does not do the exchange itself; automatic sign-in is part of the production version.
3. Claude Desktop → Settings → Developer → Edit Config, then add (Lawmatics allows 500 requests/minute per firm):

```json
{
  "mcpServers": {
    "lawmatics": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "lawmatics"],
      "env": { "LAWMATICS_ACCESS_TOKEN": "your token" }
    }
  }
}
```

4. Restart Claude and ask: *"List the matters created in the last 7 days, tell me which practice areas they are in, and show me any open tasks."*

## What the production version adds
OAuth sign-in (no pasted tokens), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI, tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
