# Lodgify × Claude / ChatGPT: prototype MCP server

A working prototype that lets vacation rental managers use Lodgify from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Lodgify's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key. This prototype is read-only.

## Built for vacation rental managers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| See who is arriving | "Who is arriving this weekend?" | daily |
| See who is staying now | "Who is staying right now?" | daily |
| Check what a guest still owes | "What does the Alvarez booking still owe?" | weekly |
| Check availability for an inquiry | "Is the Beach Cottage free June 10 to 17?" | daily |
| Quote a stay | "Quote the Beach Cottage for 4 guests, June 10 to 17" | daily |
| Review nightly rates | "What are our rates for July at the Beach Cottage?" | monthly |
| Catch up on a guest conversation | "Show the message thread for the Alvarez booking" | daily |

## 9 tools, designed for how vacation rental managers talk

| Tool | Ask it… |
|---|---|
| list_properties / get_property / list_property_rooms | "What properties do I have?" "What are the amenities at the Beach Cottage?" |
| list_bookings / get_booking | "Who is arriving soon?" "Who is staying right now?" "What does the Alvarez booking still owe?" |
| get_availability | "Is the Beach Cottage free July 4-8?" |
| get_daily_rates | "What are we charging over Labor Day?" |
| get_quote | "What would 2 adults pay for July 4-8 at the Beach Cottage?" |
| get_messaging_thread | "Summarise what this guest asked." |

## Try it (about 5 minutes)

1. Get your Lodgify Public API key (see https://docs.lodgify.com/docs/authorization; API access depends on your plan). It is sent in the `X-ApiKey` header.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "lodgify": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "lodgify"],
      "env": { "LODGIFY_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Show everyone arriving in the next two weeks by property, and tell me which weekends in July are still open."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write actions with confirmation, an in-chat UI (arrivals board, booking cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
