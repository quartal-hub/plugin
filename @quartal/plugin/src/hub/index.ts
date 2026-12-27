/**
 * `@quartal/plugin/hub` — EXPERIMENTAL access to the Quartal Hub services from a tool: the
 * user's companies, the companies' files, and documents with a company's own look, called as
 * the signed-in user.
 * Available only in a plugin with `auth: "quartal-hub"`.
 * @experimental A prototype; the services, their URLs and this API will change.
 * @module
 */
export { getExperimentalHubContext } from "./getExperimentalHubContext.ts";
export { ExperimentalHubContext } from "./ExperimentalHubContext.ts";
export { EXPERIMENTAL_HUB_SERVICE_URLS, isExperimentalHubEnabled } from "./experimentalHubServices.ts";
export { HubApiError } from "./HubApiError.ts";
export { HubCompanies } from "./HubCompanies.ts";
export { HubDocs } from "./HubDocs.ts";
export type { HubDocsSaveOptions } from "./HubDocs.ts";
export { HubFiles } from "./HubFiles.ts";
export {
  formatHubFileRef,
  HUB_FILE_REF_SCHEME,
  isHubFileRef,
  parseHubFileRef,
  TOKEN_OWNER,
} from "./hubFileRef.ts";
export type { HubFileRef, HubFileRefParts } from "./hubFileRef.ts";
export type { HubFilesOwnerOption, HubFileWriteOptions } from "./HubFiles.ts";
export { HubFsSource } from "./HubFsSource.ts";
export type {
  HubCompany,
  HubCompanyAvatar,
  HubCompanyDetails,
  HubCustomer,
  HubCustomerList,
  HubDocument,
  HubDocumentPreview,
  HubDrive,
  HubFileAuthor,
  HubFileChange,
  HubFileChangePage,
  HubFileContent,
  HubFileEntry,
  HubFileGrepMatch,
  HubFileItem,
  HubFileSnapshot,
  HubFileTransfer,
  HubFileVersion,
  HubFileWriteResult,
  HubSavedDocument,
  HubSelectedCompany,
  HubSkin,
  HubWorkbookSheet,
} from "../model/index.ts";
