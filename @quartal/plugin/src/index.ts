/**
 * @quartal/plugin — The core plugin NPM package for creating Quartal plugins.
 *
 * The pure code-analysis / metadata pipeline plus the Hono runtime and Astro integration.
 * The runtime server (Astro integration + Hono app) and the `generateTools` orchestration with
 * filesystem discovery are added in later migration phases.
 * @module
 */

export { CodeFileRenderer } from "./code/CodeFileRenderer.ts";
export { buildTypeIndex } from "./code/buildTypeIndex.ts";
export {
  buildPluginArtifacts,
  prepareCodeFilesForPlugin,
  writePluginArtifacts,
  writeJsonToFile,
} from "./code/buildPluginArtifacts.ts";
export type { PluginArtifacts } from "./code/buildPluginArtifacts.ts";
export { buildMcpCatalog } from "./code/buildMcpCatalog.ts";
export { buildMcpPrompts } from "./code/buildMcpPrompts.ts";
export { baseMcpToolName, buildMcpTools, makeMcpToolName } from "./code/buildMcpTools.ts";
export { classNoun, CRUD_VERBS, resolveToolAnnotations, splitLeadingVerb } from "./code/crudVerbs.ts";
export type { CrudVerb } from "./code/crudVerbs.ts";
export { buildOpenApiDocument } from "./code/buildOpenApiDocument.ts";
export { buildOpenApiTags } from "./code/buildOpenApiTags.ts";
export type { OpenApiTag } from "./code/buildOpenApiTags.ts";
export { parseMcpTag } from "./code/parseMcpTag.ts";
export { parseRestClassTag, parseRestTag, REST_METHODS } from "./code/parseRestTag.ts";
export { resolveInputProperties, resolveRestRoutes, restRouteKey, toKebabCase } from "./code/resolveRestRoutes.ts";
export { getFunctionsWithResolvedTypes } from "./code/getFunctionsWithResolvedTypes.ts";
export { getSystemCodeFile } from "./code/getSystemCodeFile.ts";
export { loadCodeFiles } from "./code/loadCodeFiles.ts";
export {
  buildToolInputSchema,
  codeOrSystemTypeToJsonSchema,
  codePropToJsonSchema,
  codeTypeToJsonSchema,
} from "./code/jsonSchemaFromCode.ts";
export { buildArtifactsModuleSource, generateTools } from "./code/generateTools.ts";
export type { GenerateToolsOptions } from "./code/generateTools.ts";
export { buildToolsRegistrySource } from "./code/buildToolsRegistry.ts";
export type { ToolsRegistryOptions } from "./code/buildToolsRegistry.ts";
export {
  buildAgentSummaries,
  buildPluginInfo,
  buildSkillSummaries,
  toAgentSummary,
} from "./hono-app/buildPluginInfo.ts";
export type { BuildPluginInfoInput } from "./hono-app/buildPluginInfo.ts";
export { discoverSkills, isValidSkillName, parseSkillFrontmatter, skillsFromFileMap } from "./hono-app/skillDiscovery.ts";
export { collectPluginFileMap } from "./code/collectFileMap.ts";
export { fileMapBytes, fileMapGet, fileMapSize, fileMapText, fileMapUnder } from "./helpers/fileMap.ts";

// Agents: discovery from `agents/`, normalization of the Claude agent format, and serving.
export { AGENTS_DIR, agentsFromFileMap, discoverAgents } from "./agents/discoverAgents.ts";
export type { DiscoverAgentsOptions } from "./agents/discoverAgents.ts";
export { parseAgentFile } from "./agents/parseAgentFile.ts";
export type { ParsedAgentFile } from "./agents/parseAgentFile.ts";
export { isValidAgentName, resolveAgent } from "./agents/resolveAgent.ts";
export type { ResolveAgentOptions, ResolvedAgent } from "./agents/resolveAgent.ts";
export { isBootstrapColor, isClaudeColor, resolveAgentColor } from "./agents/resolveAgentColor.ts";
export { CLAUDE_MODEL_ALIASES, DEFAULT_MODEL_PROVIDER, resolveAgentModel } from "./agents/resolveAgentModel.ts";
export { ENVIRONMENT_TOOLS, resolveAgentToolRef, resolveAgentTools } from "./agents/resolveAgentTools.ts";
export type { ResolveAgentToolsOptions } from "./agents/resolveAgentTools.ts";
export { toAgentMarkdown } from "./agents/toAgentMarkdown.ts";
export { registerAgentRoutes } from "./agents/agentRoutes.ts";
export type { AgentRoutesOptions } from "./agents/agentRoutes.ts";
export { qrtlCodegenPlugin } from "./vite/qrtlCodegenPlugin.ts";
export type { QrtlCodegenPluginOptions, VitePluginLike } from "./vite/qrtlCodegenPlugin.ts";
export { ZodBuilder } from "./code/ZodBuilder.ts";
export type { FunctionZodDefinition, FunctionZodList, TypeZodMap } from "./code/ZodBuilder.ts";
export type { FunctionWithResolvedTypes } from "./code/getFunctionsWithResolvedTypes.ts";
export { Helpers } from "./helpers/Helpers.ts";
export { parseFrontmatter } from "./helpers/parseFrontmatter.ts";
export type { Frontmatter } from "./helpers/parseFrontmatter.ts";
export { defineQrtlConfig, toQrtlAuthConfig } from "./model/QrtlConfig.ts";
export type { QrtlAuthConfig, QrtlAuthMode, QrtlConfig, QrtlSiteConfig } from "./model/QrtlConfig.ts";

// Cache + plugin cache helper
export { getPluginCache, MemoryCache, setPluginCache } from "./cache/PluginCache.ts";
export type { CacheKey, PluginCache } from "./cache/PluginCache.ts";

// Astro integration (also available as the `@quartal/plugin/astro` subpath)
export { createPluginMiddleware, isServerPath, isServerPathWithOwnIndexPage } from "./astro/pluginMiddleware.ts";
export type { MiddlewareOnRequest } from "./astro/pluginMiddleware.ts";
export { buildPluginMiddlewareSource, CATCH_ALL_ROUTE, PLUGIN_MIDDLEWARE_VIRTUAL_ID, qrtlPlugin } from "./astro/integration.ts";
export type { QrtlPluginOptions } from "./astro/integration.ts";
export { clearCached, getCached } from "./hono-app/cache.ts";
export type { CacheOptions } from "./hono-app/cache.ts";

// Auth — Quartal IAM (Keycloak / OIDC JWT bearer). Salaxy auth is intentionally not ported.
export {
  getOAuthContextFromKv,
  getProtectedResourceMetadataDoc,
  getProtectedResourceMetadataUrl,
  getTokenEndpoint,
  oauthAuthMiddleware,
  resolveOAuthOptions,
  unauthorized,
} from "./oauth/oauthAuth.ts";
export type { OAuthOptions, QuartalAuthMode, ResolvedOAuthOptions } from "./oauth/oauthAuth.ts";

// EXPERIMENTAL Quartal Hub services for tools (also the `@quartal/plugin/hub` subpath).
export { getExperimentalHubContext } from "./hub/getExperimentalHubContext.ts";
export { ExperimentalHubContext } from "./hub/ExperimentalHubContext.ts";
export { EXPERIMENTAL_HUB_SERVICE_URLS, isExperimentalHubEnabled } from "./hub/experimentalHubServices.ts";
export { HubApiError } from "./hub/HubApiError.ts";
export { HubCompanies } from "./hub/HubCompanies.ts";
export { HubDocs } from "./hub/HubDocs.ts";
export type { HubDocsSaveOptions } from "./hub/HubDocs.ts";
export { HubFiles } from "./hub/HubFiles.ts";
export type { HubFilesOwnerOption, HubFileWriteOptions } from "./hub/HubFiles.ts";
export { HubFsSource } from "./hub/HubFsSource.ts";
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
} from "./model/index.ts";

// Runtime request serving (Hono API app + MCP)
export { PluginApiHelper } from "./hono-app/PluginApiHelper.ts";
export { PluginMcpHelper } from "./hono-app/PluginMcpHelper.ts";
export { buildMcpServerImplementation } from "./hono-app/pluginIcon.ts";

// Agent Plugins 1.0 package: manifests, mcp.json and the installable zip.
export {
  agentPluginName,
  buildAgentPluginManifest,
  buildClaudePluginManifest,
  buildQuartalExtension,
} from "./agent-plugin/buildAgentPluginManifest.ts";
export { buildMcpServerEntries, buildMcpServersConfig } from "./agent-plugin/buildMcpServersConfig.ts";
export { buildAgentPluginZip } from "./agent-plugin/buildAgentPluginZip.ts";
export type { BuildAgentPluginZipInput } from "./agent-plugin/buildAgentPluginZip.ts";
export { resolveMcpServers } from "./agent-plugin/resolveMcpServers.ts";
export {
  discoverExtensionDirectories,
  extensionDirectoryBlocks,
  isExtensionNamespace,
  listExtensionDirectories,
  readExtensionFile,
} from "./agent-plugin/extensionDirectories.ts";
export type { ExtensionDirectoryBlock } from "./agent-plugin/extensionDirectories.ts";
export type {
  ResolvedExternalMcpServer,
  ResolvedLocalMcpServer,
  ResolvedMcpServers,
} from "./agent-plugin/resolveMcpServers.ts";

// Widgets: page discovery (config-time catalog) + runtime live serving of MCP UI resources.
export {
  discoverWidgets,
  discoverWidgetsSync,
  mergeCsp,
  toWidgetCatalog,
} from "./widgets/discoverWidgets.ts";
export type { DiscoveredWidget, DiscoverWidgetsOptions, WidgetConfigEntry } from "./widgets/discoverWidgets.ts";
export {
  defaultFetchWidgetHtml,
  registerWidgetAssetRoutes,
  resolveWidgetEntries,
  rewriteWidgetHtml,
  WIDGET_ASSETS_PREFIX,
  WIDGET_MIME_TYPE,
  WIDGET_PAGES_DIR,
  withWidgetOrigin,
} from "./widgets/runtimeWidgets.ts";
export type {
  AgentPluginManifest,
  ExecuteFn,
  FetchWidgetHtml,
  McpExternalServer,
  McpRemoteServerConfig,
  McpServerConfig,
  McpServerDefinition,
  McpServerOptions,
  McpServersConfig,
  McpStdioServerConfig,
  PluginAppConfig,
  PluginFileMapEntry,
  PluginRuntimeArtifacts,
  QuartalPluginExtension,
  ToolModuleRegistry,
  WidgetEntry,
} from "./model/index.ts";

// App assemblers + route groups
export { getAnonApp } from "./hono-app/getAnonApp.ts";
export { getAuthApp } from "./hono-app/getAuthApp.ts";
export { registerDocsSpaRoutes } from "./hono-app/docsSpaRoutes.ts";
export {
  createDocsShellFetcher,
  DEFAULT_DOCS_WEB_URL,
  resolveDocsWebUrl,
  rewriteDocsShellHtml,
} from "./hono-app/docsShell.ts";
export { registerSkillRoutes } from "./hono-app/skillRoutes.ts";
export { registerPluginInfoRoutes } from "./hono-app/pluginInfoRoutes.ts";
export { registerPublicFolderRoutes } from "./hono-app/publicFolderRoutes.ts";
export { registerIconRoutes } from "./hono-app/iconRoutes.ts";
export { getCachedIcon } from "./hono-app/iconCache.ts";

export type {
  AgentCatalogEntry,
  AgentCatalogUrls,
  AgentColor,
  AgentDefinition,
  AgentEffort,
  AgentIsolation,
  AgentMcpServer,
  AgentModelRef,
  AgentPermissionMode,
  AgentsCatalog,
  AgentsCatalogResponse,
  AgentToolKind,
  AgentToolRef,
  AuthContext,
  BootstrapColor,
  ClaudeColor,
  Avatar,
  CodeArrayType,
  CodeClass,
  CodeFile,
  CodeFunction,
  CodeOrSystemType,
  CodePropOrParam,
  CodeType,
  PluginManifest,
  McpCatalog,
  McpCatalogEntry,
  McpCatalogTool,
  McpPromptDescriptor,
  McpPromptsDocument,
  McpToolDescriptor,
  PluginAgentSummary,
  PluginPromptEntry,
  PromptArgument,
  PromptMessage,
  PromptResponse,
  PromptResult,
  QuartalPluginContext,
  SystemType,
} from "./model/index.ts";
// MCP specification types (copied into plugin-core, original names) — for authoring prompt/tool results.
export type {
  Annotations,
  AudioContent,
  BaseMetadata,
  BlobResourceContents,
  ContentBlock,
  EmbeddedResource,
  ImageContent,
  Resource,
  ResourceContents,
  ResourceLink,
  Role,
  TextContent,
  TextResourceContents,
} from "./model/index.ts";
