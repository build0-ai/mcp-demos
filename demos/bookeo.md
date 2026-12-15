# Bookeo × Claude / ChatGPT: prototype MCP server

A working prototype that lets tour and activity operators use Bookeo from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Bookeo's public API (v2). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API keys. This demo is read-only.

## Built for tour and activity operators — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Tomorrow's manifest | "Who is booked on tomorrow's tours?" | daily |
| Space check on the phone | "Do we have space on the sunset cruise Saturday?" | daily |
| Deposit status | "Has the Smith party paid their deposit?" | daily |
| Payments taken | "What did we take in this week?" | weekly |
| Repeat customer check | "What has Jane booked with us before?" | weekly |
| Booking lookup | "Pull up booking 123456" | daily |
| Product list | "What tours and activities do we have bookable?" | monthly |

## 10 tools, designed for how tour operators talk

| Tool | Ask it… |
|---|---|
| list_bookings / get_booking | "Who's booked on tomorrow's tours?" / "Pull up booking 123456" |
| check_availability | "Do we have space on the sunset cruise Saturday?" |
| list_products | "What tours do we offer?" (lookup the assistant uses) |
| search_customers / get_customer | "Find Jane Smith" |
| list_customer_bookings | "Is Jane a repeat guest?" |
| list_booking_payments / list_payments | "Has the Smith party paid their deposit?" / "What did we take in this week?" |
| get_business_info | connection check and timezone |

## Try it (5 minutes)

1. In Bookeo, register an application at https://www.bookeo.com/api to get an API key, then have the account owner install it to get the secret key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "bookeo": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "bookeo"],
      "env": { "BOOKEO_API_KEY": "your api key", "BOOKEO_SECRET_KEY": "your secret key" }
    }
  }
}
```

3. Restart Claude and ask: *"List everyone booked on tours this weekend and flag any booking that hasn't paid its deposit."*

## What the production version adds
OAuth sign-in (no API and secret keys to paste), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write tools (create and reschedule bookings with confirmation), an in-chat UI (day manifest, availability grid), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
