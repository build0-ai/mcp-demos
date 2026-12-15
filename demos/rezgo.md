# Rezgo × Claude / ChatGPT: prototype MCP server

A working prototype that lets tour and activity operators use Rezgo from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Rezgo's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key. This demo is deliberately read-only.

## Built for tour and activity operators: jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Who's coming and what came in | "What bookings came in yesterday?" | daily |
| Open seats | "What's open on Saturday?" | daily |
| Look up a customer's booking | "What's on order R28A-4KX9?" | daily |
| Balance owing | "How much is still owed on booking 12345?" | weekly |
| Pending bookings | "Which bookings from last weekend are still pending?" | weekly |
| Peak-season planning | "What days in July still have seats on the kayak tour?" | weekly |
| Catalogue check | "What do we sell under the family tag?" | monthly |

## 8 tools, designed for how operators talk

| Tool | Ask it… |
|---|---|
| list_bookings_by_purchase_date | "What came in this week?" |
| find_booking_by_order_code / get_booking | "What's on order R28A-4KX9?" / "Who is in booking 12345?" |
| search_tours | "Which sunset tours do we run?" / "What's open on Saturday?" |
| get_availability_calendar | "Which days in July still have seats?" |
| list_tags | "What categories do we use?" |
| get_company_info / get_page | "What currency are we set up in?" / "Show our terms page" |

## Try it (5 minutes)

1. In Rezgo: Settings → API Access → note your Company ID (CID) and generate an API key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "rezgo": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "rezgo"],
      "env": {
        "REZGO_CID": "your company id",
        "REZGO_API_KEY": "your key"
      }
    }
  }
}
```

3. Restart Claude and ask: *"List last week's bookings and tell me which tours had the most guests."*

Guest details are personal data. This demo sends results to the AI assistant you connect it to, so only use it with an assistant and plan your privacy obligations allow.

## What the production version adds
Proper OAuth sign-in (no keys to paste), audit logging of every tool call, role-scoped access, hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write tools (create and amend bookings, record payments) with confirmation, an in-chat UI (day manifest, availability calendar), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
