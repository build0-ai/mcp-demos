# Recruiterflow × Claude / ChatGPT: prototype MCP server

A working prototype that lets recruiters use Recruiterflow from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Recruiterflow's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for agency recruiters — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Pipeline check on each search | "Where are we on the Senior PM role at Acme? Who is at offer?" | daily |
| Morning list of open searches | "What searches do we have open, and who owns each?" | daily |
| Chase stalled candidates | "How long has Jane been sitting at client submission?" | weekly |
| Log call or interview feedback | "Add a note on Jane: strong on roadmap, wants 180k" | daily |
| Advance a candidate after client feedback | "Move Jane to On-site Interview for the Acme role" | daily |
| Review new sourcing | "Who did we add this week?" | weekly |
| Check fees on closed searches | "What did we bill on the Acme search?" | monthly |

## 10 tools, designed for how agency recruiters talk

| Tool | Ask it… |
|---|---|
| list_open_jobs | "What searches do we have open?" |
| get_job_pipeline | "Where are we on the Senior PM role at Acme? Who's at offer?" |
| get_candidate / list_recent_candidates | "Pull up Jane Doe" / "Who did we add this week?" |
| get_candidate_stage_history | "How long has Jane been sitting at client submission?" |
| move_candidate_to_stage | "Move Jane to On-site Interview for the Acme role" (confirms first) |
| add_candidate_note | "Log a note on Jane: strong on roadmap, wants 180k" |
| list_placements | "What did we bill on the Acme search?" |
| list_stage_names, list_team_users | lookups the assistant uses to resolve names |

## Try it (2 minutes)

1. In Recruiterflow: Settings → API → copy your API key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "recruiterflow": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "recruiterflow"],
      "env": { "RECRUITERFLOW_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"Give me a pipeline summary for every open job and flag anyone stuck in a stage for more than a week."*

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (pipeline board, candidate cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
