import type { QFsSource } from "@quartal/core";

import type { QuartalPluginContext } from "../model/index.ts";
import { EXPERIMENTAL_HUB_SERVICE_URLS, isExperimentalHubEnabled } from "./experimentalHubServices.ts";
import { HubApiClient } from "./HubApiClient.ts";
import { HubCompanies } from "./HubCompanies.ts";
import { HubDocs } from "./HubDocs.ts";
import { HubFiles } from "./HubFiles.ts";
import { HubFsSource } from "./HubFsSource.ts";

/**
 * The Quartal Hub services, called as the current user: their companies, the
 * companies' files, and documents with a company's own look. Get one per tool call with `getExperimentalHubContext(ctx)`.
 *
 * Available only in a plugin with `auth: "quartal-hub"`: the services accept the user's Quartal
 * Hub access token, which the context forwards as it is.
 * @experimental A prototype; the services, their URLs and this API will change.
 * @example
 * ```ts
 * import { getExperimentalHubContext } from "@quartal/plugin/hub";
 *
 * export class Reports {
 *   static async list(_input: unknown, ctx: QuartalPluginContext) {
 *     const hub = getExperimentalHubContext(ctx);
 *     const company = await hub.companies.getSelected();
 *     return { company, files: company ? await hub.files.list("/data/raportit") : [] };
 *   }
 * }
 * ```
 */
export class ExperimentalHubContext {
  /** The user's companies, an Advisory's customers, and the selected company. */
  readonly companies: HubCompanies;
  /** The files of a company — reading, writing, search and the change feed: by default the selected company. */
  readonly files: HubFiles;
  /** Documents with a company's own look — previews, PDFs, Excel workbooks — and its current skin. */
  readonly docs: HubDocs;

  /**
   * @param ctx The tool's context: an authenticated user with an access token.
   * @throws When the plugin does not run with `auth: "quartal-hub"`, or the context has no token.
   */
  constructor(ctx: QuartalPluginContext) {
    if (!isExperimentalHubEnabled()) {
      throw new Error('The Quartal Hub services need `auth: "quartal-hub"` in qrtl.config.');
    }
    if (!ctx?.authenticated || !ctx.token) {
      throw new Error("The Quartal Hub services need a signed-in user with an access token.");
    }
    const iam = new HubApiClient(EXPERIMENTAL_HUB_SERVICE_URLS.iam, ctx.token);
    this.companies = new HubCompanies(iam, ctx.uid);
    this.files = new HubFiles(new HubApiClient(EXPERIMENTAL_HUB_SERVICE_URLS.files, ctx.token), this.companies);
    this.docs = new HubDocs(
      new HubApiClient(EXPERIMENTAL_HUB_SERVICE_URLS.docs, ctx.token),
      new HubApiClient(EXPERIMENTAL_HUB_SERVICE_URLS.hub, ctx.token),
      this.companies,
    );
  }

  /**
   * The files of one company as a `QFsSource` (`@quartal/core`), for code written against that
   * interface: every failure is an `FsError` with a code (`ENOENT`, `EEXIST`, `ECONFLICT`, …).
   * @param owner The company: its Quartal IAM id. Defaults to the selected company, read on each call.
   * @returns The source.
   * @example
   * ```ts
   * const fs = getExperimentalHubContext(ctx).fsSource();
   * await fs.write("/data/notes/today.md", "# Notes");
   * ```
   */
  fsSource(owner?: string): QFsSource {
    return new HubFsSource(this.files, owner);
  }
}
