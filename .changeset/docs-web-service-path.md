---
"@quartal/plugin-docs-web": patch
---

The docs site reads the plugin it is served by, also under a path of its host (`https://example.com/operator/`): its data, Swagger, MCP and widget addresses are relative to the page, and the sign-in is kept per path.
