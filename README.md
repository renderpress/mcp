# RenderPress MCP server

Give an AI agent a real browser: `get_markdown` reads any public web page as Markdown (JavaScript runs), `screenshot` returns a JPEG of it.

**Try it with no signup:** the first 10 calls to the remote server need no key (`claude mcp add --transport http renderpress https://renderpress.dev/mcp`).

Then get a free key (100 requests/month): `curl -X POST https://renderpress.dev/signup`

**Remote (nothing to install)**

```sh
claude mcp add --transport http renderpress https://renderpress.dev/mcp --header "x-api-key: YOUR_KEY"
```

**Claude Code plugin** (set `RENDERPRESS_KEY` in your environment first)

```
/plugin marketplace add renderpress/mcp
/plugin install renderpress@renderpress
```

**Gemini CLI extension** (asks for your key on install)

```sh
gemini extensions install https://github.com/renderpress/mcp
```

**Local stdio (Node 18+)**

```json
{"mcpServers":{"renderpress":{"command":"npx","args":["-y","renderpress-mcp"],"env":{"RENDERPRESS_KEY":"YOUR_KEY"}}}}
```

The stdio package only forwards messages to the hosted server; the URLs you ask for are fetched by renderpress.dev. [Privacy](https://renderpress.dev/privacy) · [Plans](https://renderpress.dev/pricing) · [Docs](https://renderpress.dev/mcp-server)
