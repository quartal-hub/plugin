# @quartal/plugin-docs-web

## 2.1.0

### Minor Changes

- c5b70bc: The docs site shows the REST API in Swagger UI only: *Rest API* in the navigation opens it directly, and the ReDoc page is gone. `/docs.html` leads to Swagger UI.

### Patch Changes

- 0152eb5: The docs site reads the plugin it is served by, also under a path of its host (`https://example.com/operator/`): its data, Swagger, MCP and widget addresses are relative to the page, and the sign-in is kept per path.

## 2.0.0

### Major Changes

- bd98c1f: Version 2: Quartal Plugins on the stateless MCP 2026-07-28 feature set — skills over MCP, elicitation, general resources and Quartal Files references. The starter kit scaffolds plugins on `^2.0.0`.

### Minor Changes

- 11a2d42: The default skin is the Quartal skin (`https://cdn.quartal.com/skins/quartal.css`). The docs
  site's navigation is a sidebar with the plugin's icon and title on top and the login button at its
  foot; below the `lg` breakpoint a slim top bar opens it as a drawer. The sidebar navigation and the
  About page's summary figures are flat and ruled, styled with the skin's variables.
- bd98c1f: Skills over MCP.
  
  - The main MCP server serves the plugin's `skills/` folder with the MCP Skills extension (`io.modelcontextprotocol/skills`): `skills/list`, `skills/get` and the `skill://<name>/<path>` resources, each skill with a SHA-256 file manifest. Skills are validated by the SDK's skill catalog (name equals folder, frontmatter, 512 files / 16 MiB); an invalid skill is left out with a warning.
  - `GET /mcp/skills.json` mirrors `skills/list`. Skill files stay available at `/skills/<name>/<path>` and `/skills/<name>.zip`. There is no `/skills/catalog.json` and no `.skill` download.
  - The MCP server is built on the SDK's `McpServer`; widgets are one `ui://widgets/{toolId}.html` resource template.
  - `@quartal/plugin-core`: `ListSkillsResult`, `McpSkill`, `McpSkillResource` and `SkillFrontmatter` describe the MCP shapes; `PluginClient.getMcpSkills()` fetches the mirror and `skillHttpUrls()` maps an entry to its HTTP files and zip. `PluginLinks.skills` replaces `skillsCatalog`. `discoverSkills(baseDir)` and `skillsFromFileMap(files)` return `SkillEntry[]`; `registerSkillRoutes(app, root, { fileMap })` no longer takes a manifest.

### Patch Changes

- 12cffce: The docs UI's JSON editors load Monaco from `code.quartal.com` (`@quartal/ui-core` 1.6.0).

## 2.0.0-beta.0

### Major Changes

- bd98c1f: Version 2: Quartal Plugins on the stateless MCP 2026-07-28 feature set — skills over MCP, elicitation, general resources and Quartal Files references. Published as `2.0.0-beta.N` under the npm `beta` tag; the starter kit scaffolds plugins on `^2.0.0-beta.0`.

### Minor Changes

- bd98c1f: Skills over MCP.
  
  - The main MCP server serves the plugin's `skills/` folder with the MCP Skills extension (`io.modelcontextprotocol/skills`): `skills/list`, `skills/get` and the `skill://<name>/<path>` resources, each skill with a SHA-256 file manifest. Skills are validated by the SDK's skill catalog (name equals folder, frontmatter, 512 files / 16 MiB); an invalid skill is left out with a warning.
  - `GET /mcp/skills.json` mirrors `skills/list`. Skill files stay available at `/skills/<name>/<path>` and `/skills/<name>.zip`. There is no `/skills/catalog.json` and no `.skill` download.
  - The MCP server is built on the SDK's `McpServer`; widgets are one `ui://widgets/{toolId}.html` resource template.
  - `@quartal/plugin-core`: `ListSkillsResult`, `McpSkill`, `McpSkillResource` and `SkillFrontmatter` describe the MCP shapes; `PluginClient.getMcpSkills()` fetches the mirror and `skillHttpUrls()` maps an entry to its HTTP files and zip. `PluginLinks.skills` replaces `skillsCatalog`. `discoverSkills(baseDir)` and `skillsFromFileMap(files)` return `SkillEntry[]`; `registerSkillRoutes(app, root, { fileMap })` no longer takes a manifest.

## 1.0.2

### Patch Changes

- 042778d: The Widgets page shows a warning when `/mcp/tools.json` can't be loaded.

## 1.0.1

### Patch Changes

- a74bc08: Responsive docs navigation: below the `lg` breakpoint the left navigation becomes an offcanvas drawer opened from a toggler in the top bar, and the content takes the full width. From `lg` up the layout is unchanged.

## 1.0.0

### Major Changes

- ba40a2d: Version 1: every `@quartal/*` package moves to 1.0.0 together. The REST API changes shape, so a
  plugin built against 0.x serves different URLs after upgrading; the MCP surface gains the naming
  convention below but keeps its schemas.
  
  REST routes follow REST conventions instead of `POST /api/<Class>/<method>`. The route of a tool is
  `/api/<class>[/<segment>][/{id}]`: the class name in kebab-case, the HTTP method and segment from the
  leading verb of the method name (`get`/`list`/`find` → GET, `create` → POST, `update`/`replace` → PUT,
  `delete`/`remove` → DELETE, anything else → POST at its full name), and `{id}` for GET/PUT/DELETE when
  the input has a required primitive `id`. `Invoices.get({ id })` is `GET /api/invoices/{id}`,
  `HelloWorld.sayHello` is `POST /api/hello-world/say-hello`. A `@rest` JSDoc tag overrides the
  convention: `@rest invoicing` on a class sets the class path; `@rest [METHOD] [path]` on a method sets
  the method and/or path (a relative path is appended to the class path; a path starting with `/` is the
  full path and must start with `/api`; path parameters are written `{name}`). Path parameters and, for GET and DELETE,
  the query string carry the input properties; POST and PUT take the rest as the JSON body. GET/DELETE
  inputs and path parameters must be `string`, `number` or `boolean`, otherwise the build fails with a
  message pointing at `@rest POST`. The `defaultMethod` option of `generateTools` / `buildPluginArtifacts`
  is gone, `PluginToolExposure.restMethod` is upper-case (`"GET" | "POST" | "PUT" | "DELETE"`), and
  `CodeFunction.rest` / `CodeClass.rest` carry the declared tags. MCP tool names and schemas are unchanged.
  
  The same verbs shape the MCP side: a bare CRUD verb is completed with the class noun for the MCP tool
  name (`Invoices.get` → `getInvoice`, `Invoices.list` → `listInvoices`; a name two classes share is
  prefixed with the class on both), and the verb implies the tool annotations unless `@readOnly` & co. say
  otherwise (`get`/`list`/`find` read-only, `create` not destructive, `update` idempotent, `delete`/`remove`
  destructive and idempotent).
  
  A tool can be kept to one surface: `@rest hidden` (method or class) gives it no REST operation,
  `@mcp hidden` (method or class) leaves it out of the MCP server (`CodeFunction.mcp` / `CodeClass.mcp`).
  
  The docs site shows both surfaces side by side: its Tools page is an index of every tool with its REST
  operation and its MCP tool name, grouped by class the way Swagger UI groups operations by tag, with the
  class description, the behaviour hints as icons, a widget check mark, and a dash where a tool is hidden
  from one surface. The Tools heading in the left navigation opens that page, and its tool groups collapse
  per class. `contents.json` carries the class JSDoc as `toolGroups[].description` and each tool's resolved
  hints as `tools[].annotations`.

### Patch Changes

- 1da3ea3: `GET /mcp-server.json` is gone. The MCP server's name, version, title, description, website and icons
  are what the MCP `initialize` result returns, and the overview at `/com.quartal.plugin/contents.json`
  lists the plugin's servers with their endpoints. `PluginLinks.mcpServer`, `PluginClient.getMcpServer()`
  and the `McpServerInfo` type are removed with it; the docs site's MCP page shows the servers table for
  every plugin instead of the separate server-info table.

## 1.0.0-beta.0

### Major Changes

- ba40a2d: Version 1: every `@quartal/*` package moves to 1.0.0 together. The REST API changes shape, so a
  plugin built against 0.x serves different URLs after upgrading; the MCP surface gains the naming
  convention below but keeps its schemas.
  
  REST routes follow REST conventions instead of `POST /api/<Class>/<method>`. The route of a tool is
  `/api/<class>[/<segment>][/{id}]`: the class name in kebab-case, the HTTP method and segment from the
  leading verb of the method name (`get`/`list`/`find` → GET, `create` → POST, `update`/`replace` → PUT,
  `delete`/`remove` → DELETE, anything else → POST at its full name), and `{id}` for GET/PUT/DELETE when
  the input has a required primitive `id`. `Invoices.get({ id })` is `GET /api/invoices/{id}`,
  `HelloWorld.sayHello` is `POST /api/hello-world/say-hello`. A `@rest` JSDoc tag overrides the
  convention: `@rest invoicing` on a class sets the class path; `@rest [METHOD] [path]` on a method sets
  the method and/or path (a relative path is appended to the class path; a path starting with `/` is the
  full path and must start with `/api`; path parameters are written `{name}`). Path parameters and, for GET and DELETE,
  the query string carry the input properties; POST and PUT take the rest as the JSON body. GET/DELETE
  inputs and path parameters must be `string`, `number` or `boolean`, otherwise the build fails with a
  message pointing at `@rest POST`. The `defaultMethod` option of `generateTools` / `buildPluginArtifacts`
  is gone, `PluginToolExposure.restMethod` is upper-case (`"GET" | "POST" | "PUT" | "DELETE"`), and
  `CodeFunction.rest` / `CodeClass.rest` carry the declared tags. MCP tool names and schemas are unchanged.
  
  The same verbs shape the MCP side: a bare CRUD verb is completed with the class noun for the MCP tool
  name (`Invoices.get` → `getInvoice`, `Invoices.list` → `listInvoices`; a name two classes share is
  prefixed with the class on both), and the verb implies the tool annotations unless `@readOnly` & co. say
  otherwise (`get`/`list`/`find` read-only, `create` not destructive, `update` idempotent, `delete`/`remove`
  destructive and idempotent).
  
  A tool can be kept to one surface: `@rest hidden` (method or class) gives it no REST operation,
  `@mcp hidden` (method or class) leaves it out of the MCP server (`CodeFunction.mcp` / `CodeClass.mcp`).
  
  The docs site shows both surfaces side by side: its Tools page is an index of every tool with its REST
  operation and its MCP tool name, grouped by class the way Swagger UI groups operations by tag, with the
  class description, the behaviour hints as icons, a widget check mark, and a dash where a tool is hidden
  from one surface. The Tools heading in the left navigation opens that page, and its tool groups collapse
  per class. `contents.json` carries the class JSDoc as `toolGroups[].description` and each tool's resolved
  hints as `tools[].annotations`.

## 0.5.1

### Patch Changes

- 2593469: A failed docs-site login now surfaces the actual OAuth error: the full message (e.g. Keycloak's
  `Invalid scopes: …`) is logged to the browser console and shown in a dismissible alert banner
  under the top bar, instead of a bare "Login failed" label with the detail hidden in a tooltip.
- d6cb364: Logging out of the docs UI now lets you log in as a different user. `GET /oauth/login` accepts
  `?prompt=login` and forwards the standard OIDC `prompt=login` parameter to the authorization
  endpoint, forcing the IAM login screen even when an SSO session is still alive. The docs UI sets
  a session flag on Log out and sends the parameter on the next Log in, so a first login still gets
  silent SSO. The quartal-hub issuer also moves to `https://test-iam.salaxy.com/auth/realms/salaxy`
  while the new IAM environment is being set up.
