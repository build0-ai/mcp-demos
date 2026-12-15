# JazzHR × Claude / ChatGPT: prototype MCP server

A working prototype that lets HR and hiring managers use JazzHR from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on JazzHR's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key.

## Built for hiring managers and HR — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Morning list of open jobs | "What jobs do we have open?" | daily |
| See who applied | "Who applied to the warehouse job today?" | daily |
| Pipeline check on a job | "How many candidates are at each stage for the warehouse job?" | weekly |
| Review an applicant | "Pull up Sam Rivera's application" | daily |
| Advance an applicant | "Move Sam to Interview" | daily |
| Log interview feedback | "Add a note on Sam: great culture fit" | daily |
| Review recent hires | "Who did we hire recently?" | monthly |

## 10 tools, designed for how hiring teams talk

| Tool | Ask it… |
|---|---|
| list_jobs / get_job | "What jobs do we have open?" "Show me the warehouse job description." |
| list_applicants | "How many applicants for the warehouse job this week?" "Who applied today?" |
| get_applicant | "Pull up Dana Reyes: resume, contact info, answers." |
| list_job_pipeline | "Who's at the interview stage for the warehouse job?" |
| list_recent_hires | "Who did we hire recently?" |
| add_applicant_note | "Log a note on Dana: great phone screen, can start Jan 5" (confirms first) |
| move_applicant_to_stage | "Move Dana to Interview for the warehouse job" (confirms first) |
| list_workflows, list_users | lookups the assistant uses to resolve stage and team member names |

## Try it (2 minutes)

1. In JazzHR: Settings → Integrations → API, copy your API key.
2. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "jazzhr": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "jazzhr"],
      "env": { "JAZZHR_API_KEY": "your key" }
    }
  }
}
```

3. Restart Claude and ask: *"For each open job, how many people applied in the last 7 days and how many are still unreviewed?"*

JazzHR's API (https://api.resumatorapi.com/v1) takes the key as an `apikey` query parameter and returns 100 results per page; the assistant pages through when it needs more.

## What the production version adds
OAuth sign-in (no API keys), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI (pipeline board, candidate cards), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
