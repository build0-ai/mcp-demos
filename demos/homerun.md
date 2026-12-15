# Homerun × Claude / ChatGPT: prototype MCP server

A working prototype that lets hiring teams use Homerun from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Homerun's public API (v2). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for hiring managers at small companies — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Open roles snapshot | "What roles do we have open and how many candidates in each?" | weekly |
| Who is at a stage | "Who is at the interview stage for the Designer role?" | daily |
| Review a candidate | "Pull up Alex's application and the team notes" | daily |
| Record interview feedback | "Add a note on Alex: strong portfolio, check references" | daily |
| Advance a candidate | "Move Alex to the offer stage" | daily |
| Candidate tags | "What tags are on Alex?" | weekly |
| Rejection reasons lookup | "List our disqualification reasons" | weekly |

## 10 tools, designed for how hiring managers talk

| Tool | Ask it… |
|---|---|
| list_vacancies / get_vacancy | "What roles do we have open and how many candidates in each?" "What are the stages for the Designer job?" |
| list_applications | "Who applied for the Designer role?" "Who is at the interview stage?" |
| get_application | "Pull up Alex's application and answers." |
| list_application_notes | "What did the team say about Alex after the interview?" |
| list_application_tags, list_tags, list_disqualification_reasons | lookups for tags and rejection reasons |
| add_application_note | "Note on Alex: strong portfolio, wants 70k" (confirms first) |
| move_application_stage | "Move Alex to Final interview" (confirms first) |

## Try it (2 minutes)

1. In Homerun: Settings → Integrations → API → create a key with the scopes you want (read scopes are enough for most questions; notes and stage changes need write scopes).
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "homerun": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "homerun"],
      "env": { "HOMERUN_API_KEY": "your api key" }
    }
  }
}
```

3. Restart Claude and ask: *"For every open role, summarize the pipeline by stage and list candidates who have been waiting longest."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (pipeline board, candidate cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
