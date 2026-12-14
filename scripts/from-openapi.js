#!/usr/bin/env node
// Draft a demo manifest from an OpenAPI 3 / Swagger 2 spec (URL or file).
// Usage: node scripts/from-openapi.js <spec-url-or-path> <demo-name> [--filter regex]
// Output: demos/<demo-name>.draft.json — prune to the 5–10 best tools and rewrite descriptions by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import YAML from 'yaml';

const [src, name] = process.argv.slice(2);
const fIdx = process.argv.indexOf('--filter');
const filter = fIdx > -1 ? new RegExp(process.argv[fIdx + 1], 'i') : null;
if (!src || !name) { console.error('usage: from-openapi <spec> <name> [--filter re]'); process.exit(1); }

const raw = src.startsWith('http') ? await (await fetch(src)).text() : readFileSync(src, 'utf8');
const spec = raw.trim().startsWith('{') ? JSON.parse(raw) : YAML.parse(raw);

const resolve = (o) => {
  if (o && o.$ref) {
    const parts = o.$ref.replace(/^#\//, '').split('/');
    return resolve(parts.reduce((a, k) => a?.[k.replace(/~1/g, '/').replace(/~0/g, '~')], spec));
  }
  return o;
};
const typeOf = (s) => { s = resolve(s) || {}; return ['integer', 'number', 'boolean', 'array', 'object'].includes(s.type) ? s.type : 'string'; };
const clean = (s = '') => s.replace(/\s+/g, ' ').trim().slice(0, 300);
const toolName = (op, method, p) => (op.operationId || `${method}_${p}`).replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase().slice(0, 60);

let baseUrl = spec.servers?.[0]?.url || (spec.host ? `${(spec.schemes || ['https'])[0]}://${spec.host}${spec.basePath || ''}` : '');
const tools = [];
for (const [p, item] of Object.entries(spec.paths || {})) {
  for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
    const op = item[method]; if (!op) continue;
    const label = `${method.toUpperCase()} ${p} ${op.summary || ''} ${(op.tags || []).join(' ')}`;
    if (filter && !filter.test(label)) continue;
    const params = {};
    for (const prm of [...(item.parameters || []), ...(op.parameters || [])].map(resolve)) {
      if (!prm || !['path', 'query'].includes(prm.in)) continue;
      params[prm.name.replace(/[^a-zA-Z0-9_]/g, '_')] = { in: prm.in, as: prm.name, type: typeOf(prm.schema || prm), required: !!prm.required || prm.in === 'path', description: clean(prm.description) };
    }
    const bodySchema = resolve(resolve(op.requestBody)?.content?.['application/json']?.schema) || resolve((op.parameters || []).map(resolve).find((x) => x?.in === 'body')?.schema);
    for (const [k, s] of Object.entries(bodySchema?.properties || {})) {
      const rs = resolve(s);
      if (rs?.readOnly) continue;
      params[k] = { in: 'body', type: typeOf(rs), required: (bodySchema.required || []).includes(k), description: clean(rs?.description) };
    }
    tools.push({ name: toolName(op, method, p), title: clean(op.summary) || `${method.toUpperCase()} ${p}`, description: clean(op.description || op.summary), method: method.toUpperCase(), path: p, params });
  }
}
const out = { product: spec.info?.title || name, serverName: `${name}-mcp`, baseUrl, auth: { type: 'bearer', env: `${name.toUpperCase().replace(/[^A-Z0-9]/g, '_')}_API_KEY` }, tools };
writeFileSync(new URL(`../demos/${name}.draft.json`, import.meta.url), JSON.stringify(out, null, 2));
console.log(`${tools.length} operations → demos/${name}.draft.json (baseUrl ${baseUrl})`);
