# Ordoro × Claude / ChatGPT: prototype MCP server

A working prototype that lets e-commerce ops teams use Ordoro from inside Claude Desktop, Cursor or any MCP client.
Shippo, EasyPost and Katana already ship official MCP servers; this shows what one looks like for Ordoro.
Built by Build0 on Ordoro's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for e-commerce ops and fulfillment managers — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Morning order triage | "How many orders are awaiting fulfillment, on hold or shipped?" | daily |
| Find a specific order | "Find Jane Smith's order and show the tracking" | daily |
| Reorder list | "What products are below their reorder point?" | weekly |
| Check inbound supplier POs | "Which purchase orders are open and when are they due?" | weekly |
| Track open returns | "Has the return for order 1042 come in?" | weekly |
| Leave handoff context on an order | "Add a comment: customer asked to hold until Monday" | daily |
| Look up a shipment | "Find the shipment with this tracking number" | daily |

## 10 tools, designed for how ops managers talk

| Tool | Ask it… |
|---|---|
| list_orders | "What's waiting to ship?" / "Which orders are on hold?" / "Find Jane Smith's order" |
| get_order | "Show me everything on order 1234" |
| get_order_counts | "How many orders do we have to ship today?" |
| search_products | "How many of SKU-123 do we have?" / "What's oversold right now?" |
| get_product | "Stock by warehouse and suppliers for SKU-123" |
| get_low_inventory_alerts | "What do I need to reorder?" |
| list_purchase_orders | "What's on order for SKU-123? Which POs haven't arrived?" |
| list_return_orders | "What returns are still open?" |
| list_shipments | "What's the tracking on order 1234?" / "What did we ship yesterday?" |
| add_order_comment | "Note on order 1234: customer asked to hold until Monday" (confirms first) |

## Try it (2 minutes)

1. In Ordoro: Settings → API (or ask Ordoro support) → create an API key. Ordoro uses it as the Basic-auth username.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "ordoro": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "ordoro"],
      "env": { "ORDORO_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Which orders awaiting fulfillment have to ship by tomorrow, and do we have the stock for all of them?"*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (order board, stock cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
