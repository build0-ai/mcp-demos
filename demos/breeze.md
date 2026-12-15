# Breeze ChMS × Claude / ChatGPT: prototype MCP server

A working prototype that lets church administrators, pastors and volunteer coordinators use Breeze ChMS from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Breeze's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key. It is read-only apart from one clearly marked write tool (add a tag), which asks you to confirm first.

## Built for church administrators and volunteer coordinators — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Sunday attendance | "Who was at Sunday service?" | weekly |
| Volunteer rosters | "Who is serving this Sunday, and in what roles?" | weekly |
| Follow up on visitors | "Who filled out the visitor card this week?" | weekly |
| Find a person | "Pull up Jane Smith's profile" | daily |
| Group lists | "Who is in the Youth Group tag?" | weekly |
| Tag new members | "Add Tom Lee to the New Members tag" | weekly |
| What's on | "What events do we have next month?" | weekly |

## 10 tools, designed for how church staff talk

| Tool | Ask it… |
|---|---|
| find_people / get_person | "Find everyone in the Youth Group tag" / "Pull up Jane Smith" |
| list_profile_fields, list_tags | lookups the assistant uses to turn names into field and tag ids |
| assign_tag_to_person | "Add Tom Lee to the New Members tag" (confirms first) |
| list_events | "What events do we have next month?" |
| list_event_attendance | "Who was at Sunday service?" |
| list_event_volunteers | "Who is serving this Sunday?" |
| list_forms / list_form_entries | "Who filled out the visitor card this week?" |

## Try it (5 minutes)

1. In Breeze (as Account Owner): Manage Account → API Key, and copy your key. Your subdomain is the first part of your Breeze address (`yourchurch.breezechms.com`).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "breeze": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "breeze"],
      "env": {
        "BREEZE_API_KEY": "your key",
        "BREEZE_SUBDOMAIN": "yourchurch"
      }
    }
  }
}
```

3. Restart Claude and ask: *"List this Sunday's events, then show who attended and who volunteered."*

Congregant data is sensitive. This demo sends results to the AI assistant you connect it to, so only use it with an assistant and plan your church is comfortable with. Breeze rate-limits API calls, so very large lookups can be slow.

## What the production version adds
Proper OAuth sign-in (no API keys to paste), audit logging of every tool call, role-scoped access, hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write tools (check-ins, volunteer scheduling) with confirmation, an in-chat UI (service roster, person card), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
