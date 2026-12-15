# Cratejoy × Claude / ChatGPT: prototype MCP server

A working prototype that lets subscription-box owners and their fulfilment staff use Cratejoy from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Cratejoy's public Merchant API (v1). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API credentials. It is read-first, with two small write tools that always ask you to confirm.

## Built for subscription-box owners and fulfilment staff: jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| What still needs to ship | "Which shipments are still unshipped and due before Friday?" | daily |
| Add tracking, notify the customer | "Mark Jane's shipment shipped with tracking 1Z999 on UPS" | daily |
| Subscriber support lookup | "Find Jane Smith. Is she active and when does she renew?" | daily |
| Skip requests | "Skip Jane's next box" | weekly |
| Churn check | "Who cancelled this month?" | weekly |
| Renewals at risk | "Which subscriptions end this month and won't auto-renew?" | weekly |
| Order review | "What orders came in this week and which were gifts?" | weekly |

## 10 tools, designed for how box owners talk

| Tool | Ask it… |
|---|---|
| list_subscriptions / get_subscription | "How many active subscribers do we have?" / "Who cancelled this month?" |
| list_customers / get_customer | "Find Jane Smith" |
| list_orders / get_order | "What orders came in this week?" |
| list_shipments | "What still needs to ship?" / "Which shipments have no tracking?" |
| list_products | "What do we sell?" |
| skip_subscription | "Skip Jane's next box" (confirms first) |
| add_shipment_tracking | "Mark this shipment shipped with tracking …" (confirms first, emails the customer) |

## Try it (5 minutes)

1. In Cratejoy: Settings → API (store admins only) → generate a Client ID and Client Secret Key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "cratejoy": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "cratejoy"],
      "env": {
        "CRATEJOY_CLIENT_ID": "your client id",
        "CRATEJOY_CLIENT_SECRET": "your client secret"
      }
    }
  }
}
```

3. Restart Claude and ask: *"List unshipped shipments due this week and group them by product."*

## What the production version adds
Proper OAuth sign-in (no keys to paste), audit logging of every tool call, role-scoped access, hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), more safe write tools with confirmation, an in-chat UI (shipping queue, subscriber card), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
