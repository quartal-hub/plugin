---
title: "Quartal Hub context (experimental)"
description: "Call the Quartal Hub services — the user's companies, files and documents — from a tool, as the signed-in user, and read the plugin's settings."
section: reference
order: 4
---

> **For testing and prototypes only.** The Quartal Hub context, the services behind it and their
> URLs may change at any time, without a version marked as a breaking change. Do not build
> production plugins on it.
>
> Quartal Hub is now piloting with selected Advisors and Enterprise customers in Finland.
> [Register at hub.quartal.com](https://hub.quartal.com/) for early access.

When a plugin signs users in through Quartal Hub (`auth: "quartal-hub"`, see
[Authentication](/docs/auth/authentication/)), a tool can call the Quartal Hub services as the
signed-in user:

| Service | What it gives a tool |
| --- | --- |
| `companies` | The companies the user is linked to, an Advisory's customers, and the company the user has selected to work in |
| Settings | The plugin's settings and secrets, set by the Advisory in the Hub: `getHubConfig()` of `@quartal/hub-plugin` (below) |
| `files` | A company's folders and files: reading, writing, versions, search and the change feed |
| `fsSource()` | The same files as a `QFsSource` of `@quartal/core` |
| `docs` | Documents with the company's own look: HTML previews, PDFs and Excel workbooks, and the company's current skin |

The services accept the user's Quartal Hub access token as it is: the context forwards the token
of the tool call, so there is nothing to configure. In any other auth mode the context is not
available.

## Getting the context

Import `getExperimentalHubContext` from `@quartal/plugin/hub` and call it with the tool's context
(the second parameter of every tool method):

```ts
import type { QuartalPluginContext } from "@quartal/plugin-core";
import { getExperimentalHubContext } from "@quartal/plugin/hub";

export class Reports {
  /** The reports of the selected company. */
  static async list(_input: unknown, ctx: QuartalPluginContext) {
    const hub = getExperimentalHubContext(ctx);
    const company = await hub.companies.getSelected();
    if (!company) return { company: null, reports: [] };
    return { company, reports: await hub.files.list("/data/raportit") };
  }
}
```

The `Workspace` tools of the `samples/auth-agent` sample are a working example: they list and select
the user's companies, browse and read the selected company's files, and save notes.

`getExperimentalHubContext` throws when the plugin does not run with `auth: "quartal-hub"` or the
call has no signed-in user. Get a new context in each tool call: it carries that call's user and
token.

## Companies

A user is linked to a company either directly (a membership with a role) or as a customer of an
Advisory (accounting firm) whose team the user belongs to. Access is resolved from the Quartal
directory on every call, never from the roles in the token.

| Method | Returns |
| --- | --- |
| `list({ via?, name?, stats? })` | The user's companies, one row per company, by name. `via`: `"direct"`, `"team"` or `"all"` (default) |
| `get(companyId)` | One company with the user's direct role and capabilities in it |
| `listCustomers(advisoryId, { query?, limit? })` | The customers of an Advisory the user is a direct member of |
| `getSelected()` | The company the user has selected, or `null` |
| `setSelected(companyId \| null)` | Selects a company (checked with `get` first), or clears the selection |

A company's id is its Quartal IAM id — the same id the Files service uses as the `owner` of the
company's files.

### The selected company

Many tools work in "the current company". Instead of asking for the company in every call, let the
user pick it once and store the choice with `setSelected`; later calls read it with `getSelected`,
and `files` uses it as the default `owner`:

```ts
export class Company {
  /** Selects the company to work in. */
  static async select(input: { companyId: string }, ctx: QuartalPluginContext) {
    return await getExperimentalHubContext(ctx).companies.setSelected(input.companyId);
  }
}
```

The selection is stored per user (the token's `sub`) in the plugin cache, so every MCP client,
REST call and widget of the same user on the plugin sees the same company. It is not shared with
other plugins. With the default in-memory cache, a selection lasts until the server instance
restarts — on serverless hosts that can be soon. Inject a durable cache with `setPluginCache()`
(for example Cloudflare KV) to keep it.

MCP has no standard way to carry a selection like this between tool calls: the protocol is
stateless and the client sends no session of its own. Two complements work well with the stored
selection:

- Return the selected company in tool results, so the model knows which company it is working in.
- In a widget, report the user's choice to the model with the MCP Apps `updateModelContext` call,
  and let the widget's tool store it with `setSelected`.

## Settings and secrets

A plugin that runs in Quartal Hub does not store API keys, passwords or other settings itself.
It **declares** its settings, and the Advisory that uses the plugin sets their values in the Hub.
The plugin then **reads** the values that apply to the company and channel a tool call runs for.
Settings are part of `@quartal/hub-plugin`, Quartal Hub's extension of Quartal Plugin, not of the
experimental context.

### Declaring settings

Add `com.quartal.hub/configuration.json` at the plugin's root. Like every
[extension directory](/docs/reference/plugin-outputs/), it is served at the same path and packaged with
the plugin. The format is a JSON Schema subset in the manner of VS Code's
`contributes.configuration`:

```json
{
  "$schema": "https://hub.quartal.com/schemas/configuration-1.0.schema.json",
  "title": "Acme",
  "properties": {
    "apiUrl":    { "type": "string", "format": "uri", "default": "https://api.acme.example", "levels": ["advisory"] },
    "clientId":  { "type": "string", "title": "Client id", "required": true },
    "apiKey":    { "type": "string", "title": "API key", "required": true, "secret": "hint" },
    "mode":      { "type": "string", "enum": ["draft", "post"], "default": "draft", "levels": ["company", "channel"] }
  }
}
```

| Keyword | Meaning |
| --- | --- |
| `type` | `string`, `number`, `integer`, `boolean` or `json` (any JSON value) |
| `title`, `description` | The label and help text in the Hub: one text, or one per language (`{ "fi": …, "en": …, "sv": … }`) |
| `default` | The value when nobody sets one. A secret has no default |
| `required` | The plugin does not work without a value. The Hub warns until one is set |
| `secret` | `hidden`: the value is never shown again. `hint`: the first three characters are shown, as for client secrets in Microsoft Entra ID |
| `levels` | Where the value may be set: `advisory`, `company`, `channel` (default: all three) |
| `enum`, `enumDescriptions`, `pattern`, `minimum`, `maximum`, `format` (`uri`, `email`, `multiline`), `order`, `deprecationMessage` | As in VS Code |

### Levels

An Advisory sets a value for itself, for one customer company, or for one channel. A tool call
gets the most specific value that is set: **channel, then company, then Advisory, then the
`default`**. A value is replaced whole and is never merged with the value of another level. A
secret's value never comes back to the Hub's UI. The Hub shows only that it is set, plus its first
characters for a `hint` secret.

### Reading the values

```ts
import type { QuartalPluginContext } from "@quartal/plugin-core";
import { getHubConfig } from "@quartal/hub-plugin";

export class Invoices {
  /** Sends the invoice to Acme. */
  static async send(input: { id: string }, ctx: QuartalPluginContext) {
    const config = await getHubConfig(ctx);
    const apiKey = config.require<string>("apiKey");          // throws when it has no value
    const mode = config.get<"draft" | "post">("mode");       // the value, or undefined
    // … call Acme with apiKey; never return it
  }
}
```

`getHubConfig(ctx)` sends the tool call's token to the Hub. The company is the one the token acts
for. When a Quartal Hub agent calls the tool, its token also names the channel the agent answers
in, and the Hub gives that channel's values. The plugin's own id and the Hub's address come from the environment that Quartal Hub's plugin
host sets (`HUB_PLUGIN_ID`, `MESSAGES_API_URL`). A plugin that runs elsewhere passes them:
`getHubConfig(ctx, { plugin, apiUrl })`. Options `company`, `channel` and `advisory` choose the
values explicitly. `config.requireAll()` throws one error naming every required setting without
a value, and `config.missing` lists them.

Never return a setting's secret value in a tool result: everything a tool returns reaches the
model.

A plugin can also have **environment variables**, set where it runs. They are the same for
every company and channel, so use them for values that belong to the deployment, such as a
signing key. Use settings for anything a company or a channel may set differently.

## Files

One company's files in Quartal Files. A path is the full path from the root `/`, e.g.
`/data/raportit/2026.md`. A new company has no folders; a write creates the ones it needs. Every method takes an `owner` option — the company's Quartal IAM id — that
defaults to the selected company; with neither, the call throws. Every change is kept as a version,
with the user (or the agent acting for them) as its author.

**Reading**

| Method | Returns |
| --- | --- |
| `list(path, { recursive?, limit? })` | The children of a folder, folders first |
| `getEntry(path)` | One file or folder, without its content |
| `getContent(path, { version? })` | The content: text as `utf8`, anything else as `base64` |
| `getText(path, { version? })` | The content as text |
| `getDownloadUrl(path, { version?, expiresInSeconds? })` | A short-lived URL for large files or browser downloads |
| `listVersions(path, { limit? })` | The file's history, newest first |

**Writing**

| Method | Does |
| --- | --- |
| `write(path, content, { ifMatch?, mimeType?, type?, message?, mkdirp? })` | Writes text or bytes, creating missing folders; identical content changes nothing |
| `mkdir(path, { recursive?, ifNotExists? })` | Creates a folder |
| `delete(path, { recursive?, force? })` | Deletes a file, or a folder with `recursive` |
| `move(from, to, { overwrite? })` | Renames or moves a file or folder |
| `copy(from, to, { overwrite?, recursive? })` | Copies a file or folder |
| `setProps(path, props, { merge?, ifMatch? })` | Sets searchable properties on an entry |
| `restore(path, version)` | Makes an earlier version current again |
| `setReadonly(path, readonly)` | Makes a file, or a folder and everything in it, read-only or writable again |
| `upload(path, bytes, { … })` | Writes a file of any size through an upload URL (`getUploadUrl` + `commitUpload`) |

Guard an edit against concurrent changes with `ifMatch`: pass the `version` you read, and the
write is refused when someone changed the file since. `ifMatch: null` creates a file only if it
does not exist yet.

```ts
const hub = getExperimentalHubContext(ctx);
const { entry, content } = await hub.files.getContent("/data/notes/today.md");
await hub.files.write("/data/notes/today.md", content + "\n- done", { ifMatch: entry.version });
```

**Search and the change feed**

| Method | Returns |
| --- | --- |
| `glob(pattern, { cwd?, limit? })` | Files whose path matches a glob pattern |
| `grep(query, { cwd?, include?, caseInsensitive?, maxMatches? })` | Lines of text files that contain the text |
| `search({ types?, path?, props?, … })` | Entries by `type`, folder and properties |
| `getSnapshot(path, { inlineMax? })` | A folder with everything in it and the change cursor it matches |
| `listChanges({ since?, path?, limit? })` | Every change after a cursor — including other users' and agents' |

### As a `QFsSource`

`hub.fsSource(owner?)` returns the same files as a `QFsSource` of `@quartal/core` — the filesystem
interface the file components of `@quartal/ui-core` and `MemoryFs` share. Code written against it
runs unchanged on Quartal Files, and every failure is an `FsError` with a code (`ENOENT`, `EEXIST`,
`ECONFLICT`, `EPERM`, …) instead of an HTTP status:

```ts
import { FsError } from "@quartal/core";

const fs = getExperimentalHubContext(ctx).fsSource();
try {
  await fs.write("/data/notes/today.md", "# Notes", { ifMatch: null });
} catch (e) {
  if (FsError.is(e, "EEXIST")) { /* the note exists already */ }
}
```

The source has no `watch` (read the change feed with `listChanges` instead) and no `glob`. It runs
on the server, inside a tool: a widget's iframe carries no user token, so a widget does not call
Quartal Files directly — it calls the plugin's tools.

## Documents and the company's skin

Quartal Docs makes documents with the look of the company: its logo, primary color and font, from
the skin the company (or the Advisory that serves it) has chosen in Quartal Hub. A plugin writes
the content as markdown or HTML and needs no PDF or Excel library of its own.

| Method | Does |
| --- | --- |
| `createPdf(document, { target? })` | Makes a PDF and saves it in the company's files under a free name |
| `renderPdf(document)` | Makes a PDF and returns its bytes |
| `preview(document)` | The document as one HTML page for a widget, not split into pages |
| `createWorkbook(sheets, { target?, company? })` | Writes an Excel workbook and saves it |
| `getSkin(company?)` | The company's current skin: `cssUrl`, `logo` (a `data:` URL), `primary`, `font` |

```ts
const hub = getExperimentalHubContext(ctx);
const { ref, warnings } = await hub.docs.createPdf({
  markdown: "# Monthly report\n\n![Sales](qrtl://~/data/images/sales.png)",
  subtitle: "November 2026",
});
```

A document is given as `markdown`, `html` or `source` (a file in Quartal Files). In all of them:

- a ` ```vega-lite ` block becomes a chart and a ` ```mermaid ` block a diagram;
- pictures and `.excalidraw` drawings in Quartal Files are linked by their reference
  (`![](qrtl://~/data/a.png)`), or relative to the `source`. Pictures on the web are left out;
- what is left out is listed in `warnings`.

The layout `report` (default) has a header and a footer with the logo, the title, the company and
page numbers; `plain` has the content only. The company is `company` in the document, else the
selected company, else the one the user's token is for.

Show a preview in a frame that runs no scripts: `<iframe sandbox srcdoc="…">`. An agent can also use
Quartal Docs directly, as a plugin with widgets for the preview and the PDF.

For pages and files a plugin makes itself, use the skin: link `cssUrl` from the page, or set the
`primary` color and the `logo` yourself. Every field may be missing, so keep a default.

## Errors

A service that refuses a call throws a `HubApiError` with the HTTP `status` (for example 403 when
the user has no access to the company), the `method`, the `url`, the service's own message, and
its error `code` when it sends one (Quartal Files: `ENOENT`, `EEXIST`, `ECONFLICT`, …). The
`fsSource()` methods throw an `FsError` instead.

## Service URLs

The context calls the Quartal Hub test environment, the same one `auth: "quartal-hub"` signs users
in to. The URLs are exported as `EXPERIMENTAL_HUB_SERVICE_URLS`:

| Service | URL |
| --- | --- |
| Quartal IAM API (companies, secrets) | `https://iam-api.test.qrtl.com` |
| Quartal Files | `https://files-plugin.quartal.site` |
| Quartal Docs | `https://hub-docs.test.qrtl.com` |
| Quartal Hub API (the company's skin) | `https://hub-api.test.qrtl.com` |
