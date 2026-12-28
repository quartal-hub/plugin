import type { HubDocument, HubDocumentPreview, HubSavedDocument, HubSkin, HubWorkbookSheet } from "../model/index.ts";
import { base64ToBytes } from "./base64.ts";
import type { HubApiClient } from "./HubApiClient.ts";
import type { HubCompanies } from "./HubCompanies.ts";

/** Where {@link HubDocs} saves a file. */
export interface HubDocsSaveOptions {
  /**
   * The path of the new file, e.g. `/data/raportit/kk.pdf`. Default: next to the document's source,
   * or `/data/documents/`. Nothing is overwritten: a free name is taken (`kk-2.pdf`).
   */
  target?: string;
}

/**
 * Documents with the company's own look, made by Quartal Docs from markdown or HTML: previews, PDFs
 * and Excel workbooks, and the company's current skin for what a plugin makes itself.
 *
 * Every call is for one company: `company`, else the one the user has selected
 * (`hub.companies.setSelected()`), else the one the user's token is for.
 * @experimental Part of the experimental Quartal Hub services; the API may change.
 */
export class HubDocs {
  /**
   * @param docs Client for Quartal Docs, authenticated as the current user.
   * @param hub Client for the Quartal Hub API, authenticated as the current user.
   * @param companies The user's companies, for the default company (the selected one).
   */
  constructor(
    private readonly docs: HubApiClient,
    private readonly hub: HubApiClient,
    private readonly companies: HubCompanies,
  ) {}

  /**
   * The skin a company has now: the stylesheet for a page, and the logo, the primary color and the
   * font for anything else.
   * @param company The company: its Quartal IAM id.
   * @returns The skin.
   */
  async getSkin(company?: string): Promise<HubSkin> {
    return this.hub.get<HubSkin>("/api/skins/current", { organization: await this.company(company) });
  }

  /**
   * A document as one HTML page for a screen, with the header above the content and the footer
   * below it. It is not split into pages.
   * @param document The document.
   * @returns The page.
   */
  async preview(document: HubDocument): Promise<HubDocumentPreview> {
    return this.post<HubDocumentPreview>("/api/documents/build-preview", document, document.company);
  }

  /**
   * Makes a PDF and saves it in the company's files.
   * @param document The document.
   * @param options Where to save it.
   * @returns The file.
   * @example
   * ```ts
   * const hub = getExperimentalHubContext(ctx);
   * const { ref } = await hub.docs.createPdf({ markdown: "# Report\n\n…" });
   * ```
   */
  async createPdf(document: HubDocument, options: HubDocsSaveOptions = {}): Promise<HubSavedDocument> {
    return this.post<HubSavedDocument>("/api/documents/pdf", { ...document, target: options.target }, document.company);
  }

  /**
   * Makes a PDF without saving it.
   * @param document The document.
   * @returns The PDF's bytes.
   */
  async renderPdf(document: HubDocument): Promise<Uint8Array> {
    const { base64 } = await this.post<{ base64: string }>("/api/documents/render-pdf", document, document.company);
    return base64ToBytes(base64);
  }

  /**
   * Writes an Excel workbook and saves it in the company's files.
   * @param sheets The sheets, in order.
   * @param options The company, and where to save it.
   * @returns The file.
   */
  async createWorkbook(sheets: HubWorkbookSheet[], options: HubDocsSaveOptions & {
    /** The company: its Quartal IAM id. */
    company?: string;
  } = {}): Promise<HubSavedDocument> {
    return this.post<HubSavedDocument>("/api/workbooks", { sheets, ...options }, options.company);
  }

  private async post<T>(path: string, input: object, company: string | undefined): Promise<T> {
    return this.docs.request<T>("POST", path, { body: { ...input, company: await this.company(company) } });
  }

  private async company(company: string | undefined): Promise<string | undefined> {
    return company ?? (await this.companies.getSelected())?.companyId;
  }
}
