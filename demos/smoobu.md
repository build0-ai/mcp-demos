# Smoobu × Claude / ChatGPT: prototype MCP server

A working prototype that lets vacation rental hosts use Smoobu from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Smoobu's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for vacation rental hosts — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Arrivals and departures | "Who is arriving this weekend? What checks out Friday?" | daily |
| New bookings | "What bookings came in this week?" | daily |
| Guest messages | "Read the messages on the Alvarez booking" | daily |
| Send a reply | "Tell the guest the check-in code (confirm text first)" | daily |
| Rates and availability | "What are we charging at the Harbor Loft for July?" | weekly |
| Quote for an enquiry | "Which apartments are free Aug 3 to 7 and at what price?" | weekly |
| Repeat guests | "Who are my repeat guests?" | monthly |

## 10 tools, designed for how hosts talk

| Tool | Ask it… |
|---|---|
| list_apartments / get_apartment | "Pull up the Harbor Loft." "What are the check-in times there?" |
| list_reservations / get_reservation | "Who is arriving this weekend?" "What checks out Friday?" "What bookings came in this week?" |
| get_rates | "What are we charging the week of July 4?" "Is the Harbor Loft free July 4-8?" |
| check_availability | "Which apartments are free July 4-8 for 4 guests, and at what price?" |
| list_reservation_messages | "Show me the thread with the Alvarez booking." |
| list_guests | "Who are my repeat guests?" |
| get_account | Looks up the customer ID the availability check needs. |
| send_message_to_guest | "Tell Alvarez early check-in is fine at 1pm" (shows the text and confirms first) |

## Try it (about 5 minutes)

1. In Smoobu: Settings → Advanced → API Keys → generate a key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "smoobu": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "smoobu"],
      "env": { "SMOOBU_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Show this week's arrivals and departures by apartment, and flag any booking where I haven't replied to the guest."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (turnover board, reservation cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
