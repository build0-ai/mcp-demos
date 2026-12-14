// Smoke test: spawn a demo over stdio, list tools, optionally call one.
// node scripts/smoke.js <demo> [tool] [jsonArgs]
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
const [demo = 'petstore', tool, args = '{}'] = process.argv.slice(2);
const c = new Client({ name: 'smoke', version: '0' });
await c.connect(new StdioClientTransport({ command: process.execPath, args: ['src/server.js', demo], env: process.env }));
const { tools } = await c.listTools();
console.log(tools.length, 'tools:', tools.map((t) => t.name).join(', '));
if (tool) { const r = await c.callTool({ name: tool, arguments: JSON.parse(args) }); console.log(r.isError ? 'ERROR' : 'OK', r.content[0].text.slice(0, 300)); }
await c.close();
