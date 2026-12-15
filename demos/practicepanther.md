# PracticePanther × Claude / ChatGPT: prototype MCP server

A working prototype that lets law firms use PracticePanther from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on PracticePanther's public API. It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own credentials.

## Built for attorneys and legal staff — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Pull up a client's matters | "What matters are open for Alvarez?" | daily |
| Find a contact | "What is Maria Alvarez's phone number?" | daily |
| Review open tasks | "What tasks are due this week?" | daily |
| Check billable time | "What time did we log on the Smith estate this month?" | weekly |
| Chase unpaid invoices | "Which invoices are still unpaid?" | weekly |
| Log a note on a matter | "Add a note on the Smith matter: client approved settlement" | daily |
| Catch up on a matter | "What notes are on the Smith estate matter?" | weekly |

## 10 tools, designed for how attorneys and legal staff talk

| Tool | Ask it… |
|---|---|
| list_matters / get_matter | "What matters are open for Alvarez?" "Show me everything on the Smith estate matter." |
| list_accounts / list_contacts | "Find the Alvarez client." "What is Maria Alvarez's phone number?" |
| list_tasks | "What is due this week?" "What is still outstanding on the Alvarez matter?" |
| list_time_entries | "How many hours did we log on Alvarez this month?" |
| list_invoices | "Which clients have unpaid invoices?" |
| list_notes / add_matter_note | "What did we record on this matter?" "Log a note on Alvarez: client approved the settlement draft." (confirms first) |
| list_users | lookup used to resolve names like "Sarah's matters" |

## Try it (about 10 minutes)

PracticePanther uses OAuth 2 (authorization code) with short-lived tokens, so this prototype takes a pasted access token:

1. Register an API application with PracticePanther to get a client ID and secret (see https://app.practicepanther.com/content/apidocs/index.html).
2. Complete the authorization-code flow (`/OAuth/Authorize`, then `POST /OAuth/Token`) once and copy the `access_token`. It lasts 24 hours; the refresh token (up to 14 days) can mint a new one. Automatic refresh and the sign-in screen are part of the production version.
3. Claude Desktop → Settings → Developer → Edit Config, then add:

```json
{
  "mcpServers": {
    "practicepanther": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "practicepanther"],
      "env": { "PRACTICEPANTHER_ACCESS_TOKEN": "your token" }
    }
  }
}
```

4. Restart Claude and ask: *"Which of our open matters have overdue tasks, and which clients have unpaid invoices?"*

## What the production version adds
OAuth sign-in with automatic token refresh (PracticePanther access tokens expire after 24 hours), hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), an in-chat UI, tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
