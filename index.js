#!/usr/bin/env node
// stdio bridge to the remote RenderPress MCP server. Node 18+, no dependencies.
const URL_ = 'https://renderpress.dev/mcp', key = process.env.RENDERPRESS_KEY;
require('readline').createInterface({input: process.stdin}).on('line', async line => {
  if (!line.trim()) return;
  let id; try { id = JSON.parse(line).id; } catch {}
  try {
    const r = await fetch(URL_, {method: 'POST', body: line, signal: AbortSignal.timeout(60000),
      headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream', ...(key ? {'x-api-key': key} : {})}});
    if (r.status === 202) return;
    process.stdout.write(JSON.stringify(await r.json()) + '\n');
  } catch (e) {
    if (id !== undefined) process.stdout.write(JSON.stringify({jsonrpc: '2.0', id, error: {code: -32000, message: 'RenderPress unreachable: ' + e.message}}) + '\n');
  }
});
