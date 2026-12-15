# Cliniko × Claude / ChatGPT: prototype MCP server

A working prototype that lets clinic owners and front-desk staff use Cliniko from inside Claude Desktop, Cursor or any MCP client.
Built by Build0 on Cliniko's public API (v1). It is unofficial, and nothing goes through our servers:
it runs on your machine and uses your own API key. This demo is deliberately read-only, and it does not expose clinical content (treatment notes, attachments, forms).

## Built for clinic owners and front-desk staff — jobs it handles

| Job | What you'd ask | How often |
|---|---|---|
| Tomorrow's schedule | "What does Dr Lee have tomorrow?" | daily |
| Find a slot for a new patient | "When can Dr Lee see a new patient this week?" | daily |
| Cancellations review | "Which appointments were cancelled this week?" | weekly |
| Outstanding invoices | "Which invoices are still unpaid?" | weekly |
| Patient balance | "Does Jane have anything outstanding?" | daily |
| Find a patient | "Find the patient with last name Smith" | daily |
| Service and location lookup | "What appointment types and locations do we offer?" | monthly |

## 10 tools, designed for how clinic managers talk

| Tool | Ask it… |
|---|---|
| list_appointments / get_appointment | "What does Dr Lee have tomorrow?" / "Which appointments were cancelled this week?" |
| find_available_times | "When can Dr Lee see a new patient this week?" |
| search_patients / get_patient | "Find Jane Smith" |
| list_patient_invoices / list_invoices | "Does Jane have anything outstanding?" / "Which invoices are still open?" |
| list_practitioners, list_businesses, list_appointment_types | lookups the assistant uses to resolve names |

## Try it (5 minutes)

1. In Cliniko: My Info → Manage API keys → Add an API key. The last characters of the key are your shard (for example `-au1` or `-uk1`).
2. Claude Desktop → Settings → Developer → Edit Config, then add (set the base URL to match your shard; the default is `au1`):

```json
{
  "mcpServers": {
    "cliniko": {
      "command": "npx",
      "args": ["-y", "github:build0-ai/mcp-demos", "cliniko"],
      "env": {
        "CLINIKO_API_KEY": "your key",
        "CLINIKO_BASE_URL": "https://api.uk1.cliniko.com/v1"
      }
    }
  }
}
```

3. Restart Claude and ask: *"Show tomorrow's appointments across all practitioners and flag any slots where a practitioner has a gap of more than an hour."*

Patient data is sensitive. This demo sends results to the AI assistant you connect it to, so only use it with an assistant and plan that your clinic's privacy obligations allow.

## What the production version adds
Proper OAuth sign-in (no API keys to paste), audit logging of every tool call, role-scoped access, hosted remote server (works in ChatGPT and claude.ai web/mobile, not
just desktop), safe write tools (book, reschedule, confirm) with confirmation, an in-chat UI (day schedule, patient card), tool evals across assistants, and listings
in the Claude and ChatGPT directories. Details: https://build0-ai.github.io/mcp/, or email team@build0.ai.
