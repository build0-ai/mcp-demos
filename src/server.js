#!/usr/bin/env node
// Build0 MCP demo runner: serves a curated, manifest-defined MCP server over stdio.
// Usage: npx -y github:build0-ai/mcp-demos <demo-name>
// Credentials are read from the env var named in the manifest (never bundled).
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv[2];
const file = path.join(here, '..', 'demos', `${name}.json`);
if (!name || !existsSync(file)) {
  console.error(`Usage: mcp-demo <demo>. Unknown demo "${name}".`);
  process.exit(1);
}
const m = JSON.parse(readFileSync(file, 'utf8'));
const baseUrl = (process.env[m.baseUrlEnv || ''] || m.baseUrl).replace(/\$\{(\w+)\}/g, (_, e) => encodeURIComponent(process.env[e] || '')).replace(/\/$/, '');

function zodFor(p) {
  let t;
  switch (p.type) {
    case 'integer': t = z.number().int(); break;
    case 'number': t = z.number(); break;
    case 'boolean': t = z.boolean(); break;
    case 'array': t = z.array(p.items === 'number' ? z.number() : p.items === 'object' ? z.record(z.any()) : z.string()); break;
    case 'object': t = z.record(z.any()); break;
    default: t = p.enum ? z.enum(p.enum) : z.string();
  }
  if (p.description) t = t.describe(p.description);
  return p.required ? t : t.optional();
}

function authHeaders() {
  const a = m.auth || {};
  const secret = a.env ? process.env[a.env] : undefined;
  if (!secret) return {};
  if (a.type === 'bearer') return { Authorization: `Bearer ${secret}` };
  if (a.type === 'basic') return { Authorization: `Basic ${Buffer.from(a.basicFormat ? a.basicFormat.replace('{secret}', secret).replace(/\$\{(\w+)\}/g, (_, e) => process.env[e] || '') : `${secret}:`).toString('base64')}` };
  if (a.type === 'header') return { [a.header]: (a.prefix || '') + secret };
  return {};
}

const server = new McpServer({ name: m.serverName || `${name}-mcp`, version: '0.1.0' });

for (const t of m.tools) {
  const shape = {};
  for (const [k, p] of Object.entries(t.params || {})) shape[k] = zodFor(p);
  server.registerTool(t.name, {
    title: t.title,
    description: t.description,
    inputSchema: shape,
    annotations: { readOnlyHint: t.readOnly ?? t.method === 'GET', destructiveHint: t.method === 'DELETE' },
  }, async (args) => {
    if (m.auth?.env && !process.env[m.auth.env]) {
      return { isError: true, content: [{ type: 'text', text: `Set ${m.auth.env} to your ${m.product} API key in this MCP server's env config.` }] };
    }
    let p = t.path;
    const query = new URLSearchParams(Object.fromEntries(Object.entries(t.fixedQuery || {}).map(([k, v]) => [k, String(v).replace(/\$\{(\w+)\}/g, (_, e) => process.env[e] || '')])));
    const body = { ...(t.fixedBody || {}) };
    for (const [k, spec] of Object.entries(t.params || {})) {
      const v = args[k];
      if (v === undefined) continue;
      const key = spec.as || k;
      if (spec.in === 'path') p = p.replace(`{${key}}`, encodeURIComponent(String(v)));
      else if (spec.in === 'segment') p += '/' + encodeURIComponent(key) + '/' + encodeURIComponent(String(v));
      else if (spec.in === 'query' && spec.spread && v && typeof v === 'object' && !Array.isArray(v)) Object.entries(v).forEach(([fk, fv]) => query.set(fk, String(fv)));
      else if (spec.in === 'query' && spec.repeat && Array.isArray(v)) v.forEach((x) => query.append(key, String(x)));
      else if (spec.in === 'query') query.set(key, Array.isArray(v) ? v.join(',') : String(v));
      else if (key.includes('.')) {
        const parts = key.split('.'); let o = body;
        for (const part of parts.slice(0, -1)) o = o[part] ??= {};
        o[parts.at(-1)] = v;
      } else body[key] = v;
    }
    if (m.auth?.type === 'query' && process.env[m.auth.env]) query.set(m.auth.param || 'apikey', process.env[m.auth.env]);
    const url = baseUrl + p + (query.toString() ? `?${query}` : '');
    const init = { method: t.method, headers: { Accept: 'application/json', ...authHeaders(), ...Object.fromEntries(Object.entries(m.headers || {}).map(([k, v]) => [k, String(v).replace(/\$\{(\w+)\}/g, (_, e) => process.env[e] || '')])) } };
    if (!['GET', 'DELETE'].includes(t.method)) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(t.bodyWrap ? { [t.bodyWrap]: body } : body);
    }
    try {
      const r = await fetch(url, init);
      let text = await r.text();
      if (text.length > 60000) text = text.slice(0, 60000) + '\n…[truncated]';
      return { isError: !r.ok, content: [{ type: 'text', text: r.ok ? text : `HTTP ${r.status}: ${text}` }] };
    } catch (e) {
      return { isError: true, content: [{ type: 'text', text: `Request failed: ${e.message}` }] };
    }
  });
}

await server.connect(new StdioServerTransport());
