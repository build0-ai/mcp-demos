# Eventzilla × Claude / ChatGPT: prototype MCP server

A working prototype that lets event organizers use Eventzilla from inside Claude Desktop, Cursor or any MCP client.
Ticket Tailor already markets an MCP connector; this shows what one looks like for Eventzilla.
Built by Build0 on Eventzilla's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for event organizers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Door check-in | "Check in the attendee with this barcode" | daily |
| Who is registered | "Who is registered for the Spring Gala, and who has not checked in?" | daily |
| Ticket sales by type | "How many early-bird tickets are left?" | daily |
| Revenue so far | "What is our revenue so far for this event, and are any orders unpaid?" | weekly |
| Look up a buyer's order | "Find the order for this reference number" | daily |
| Close sales when full | "Turn off ticket sales for the workshop, it is full" | weekly |
| Overview of live events | "What events do I have live?" | weekly |

## 10 tools, designed for how organizers talk

| Tool | Ask it… |
|---|---|
| list_events, get_event | "What events do I have live?" / "Details on the Spring Gala" |
| list_ticket_types | "How many early-bird tickets are left? Which type sells best?" |
| list_attendees | "Who's registered for the Spring Gala? Who hasn't checked in?" |
| get_attendee | "Pull up Amelia Chen's registration" |
| list_event_orders | "What's our revenue so far? Any pending payments?" |
| get_order | "Find the order with reference EZ-1234" |
| list_categories | lookup the assistant uses to filter events |
| check_in_attendee | "Check in the guest with this barcode" (confirms first) |
| set_event_sales | "Close ticket sales for the Spring Gala, we're full" (confirms first) |

## Try it (2 minutes)

1. In Eventzilla: open the API / developer settings and generate your API key (docs: https://developer.eventzilla.net/docs/).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "eventzilla": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "eventzilla"],
      "env": { "EVENTZILLA_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"For each live event, show tickets sold vs. capacity and total revenue, and flag any event under 50% sold."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (attendee lists, sales dashboards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
