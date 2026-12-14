# Build0 MCP demos

Working prototype MCP servers that Build0 builds for SaaS products, so their customers can use them
from Claude, ChatGPT, Cursor and other AI assistants. Each demo is a curated set of tools over the
product's public API. You supply your own API key; nothing is stored by us.

## Try a demo in Claude Desktop / Cursor

Add to your MCP config (Claude Desktop: Settings → Developer → Edit Config):

```json
{
  "mcpServers": {
    "<demo>": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "<demo>"],
      "env": { "<PRODUCT>_API_KEY": "your key" }
    }
  }
}
```

Each demo's page in `demos/` lists the exact env var. Restart the app, then ask in plain English.

These are prototypes. The production version we build adds OAuth sign-in (no keys), an in-chat UI,
hosting, and listings in the Claude and ChatGPT directories. See https://build0-ai.github.io/mcp/
or email team@build0.ai.
