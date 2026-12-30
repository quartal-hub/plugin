import { FsError, type FsContent, type FsEntry, type FsErrorCode, type FsWriteResult, type QFsSource, type QFsWriteOptions } from "@quartal/core";

import { HubApiError } from "./HubApiError.ts";
import type { HubFileContent, HubFileEntry, HubFileWriteResult } from "../model/index.ts";
import type { HubFiles } from "./HubFiles.ts";

/** The `FsErrorCode`s Quartal Files sends as its error `code`. */
const FS_CODES: readonly FsErrorCode[] = [
  "ENOENT", "EEXIST", "ENOTDIR", "EISDIR", "ENOTEMPTY", "EPERM", "ENOTSUP", "ECONFLICT", "EINVAL", "EQUOTA",
];

/** The code of a failure: the service's own code, else one from the HTTP status. */
function codeOf(error: HubApiError): FsErrorCode {
  if (FS_CODES.includes(error.code as FsErrorCode)) return error.code as FsErrorCode;
  switch (error.status) {
    case 400: return "EINVAL";
    case 403: return "EPERM";
    case 404: return "ENOENT";
    case 409: return "ECONFLICT";
    case 413: return "EQUOTA";
    default: return "EUNKNOWN";
  }
}

/**
 * An entry as the `FsEntry` of `@quartal/core` 1 and 2 has it, whose `FsAddress.of()` puts the full
 * path together from two parts: `drive`, the first name of the path, and `path`, the rest of it.
 * Quartal Files itself gives the full path; this goes when `FsEntry` has it too.
 */
function toFsEntry(entry: HubFileEntry): FsEntry {
  const [, drive = "", ...rest] = entry.path.split("/");
  if (rest.length) {
    return { ...entry, drive, path: `/${rest.join("/")}`, parent: `/${rest.slice(0, -1).join("/")}` };
  }
  return { ...entry, drive, path: "/", parent: "", name: entry.isFolder ? "" : entry.name };
}

const toFsContent = (content: HubFileContent): FsContent => ({ ...content, entry: toFsEntry(content.entry) });
const toFsWriteResult = (result: HubFileWriteResult): FsWriteResult => ({ ...result, entry: toFsEntry(result.entry) });

/**
 * The files of one company as a `QFsSource` of `@quartal/core` — the filesystem interface the file
 * components of `@quartal/ui-core` (tree view, editors) and `MemoryFs` share. An address
 * is a full path, e.g. `/data/notes/today.md`. Every failure rejects with an `FsError`: components
 * branch on its `code`, never on HTTP statuses.
 *
 * The source has no `watch` (the change feed is read with `HubFiles.listChanges()`) and no `glob`
 * (`HubFiles.glob()` has no case-insensitive match); components fall back without them.
 * @experimental Part of the experimental Quartal Hub services; the API may change.
 */
export class HubFsSource implements QFsSource {
  /**
   * @param files The Quartal Files client of the current user.
   * @param owner The company: its Quartal IAM id. Defaults to the selected company, read on each call.
   */
  constructor(
    private readonly files: HubFiles,
    private readonly owner?: string,
  ) {}

  /** @inheritDoc */
  list(address: string, options?: { recursive?: boolean }): Promise<FsEntry[]> {
    return this.wrap(address, async () =>
      (await this.files.list(address, { owner: this.owner, recursive: options?.recursive })).map(toFsEntry));
  }

  /** @inheritDoc */
  stat(address: string): Promise<FsEntry> {
    return this.wrap(address, async () => toFsEntry(await this.files.getEntry(address, { owner: this.owner })));
  }

  /** @inheritDoc */
  read(address: string): Promise<FsContent> {
    return this.wrap(address, async () => toFsContent(await this.files.getContent(address, { owner: this.owner })));
  }

  /** @inheritDoc */
  write(address: string, content: string | Uint8Array, options?: QFsWriteOptions): Promise<FsWriteResult> {
    return this.wrap(address, async () =>
      toFsWriteResult(await this.files.write(address, content, { owner: this.owner, ifMatch: options?.ifMatch })));
  }

  /** @inheritDoc */
  mkdir(address: string, options?: { recursive?: boolean; ifNotExists?: boolean }): Promise<FsEntry> {
    return this.wrap(address, async () => toFsEntry(await this.files.mkdir(address, { owner: this.owner, ...options })));
  }

  /** @inheritDoc */
  remove(address: string, options?: { recursive?: boolean }): Promise<void> {
    return this.wrap(address, () => this.files.delete(address, { owner: this.owner, recursive: options?.recursive }));
  }

  /** @inheritDoc */
  move(from: string, to: string, options?: { overwrite?: boolean }): Promise<FsEntry> {
    return this.wrap(from, async () =>
      toFsEntry(await this.files.move(from, to, { owner: this.owner, overwrite: options?.overwrite })));
  }

  /** @inheritDoc */
  copy(from: string, to: string, options?: { overwrite?: boolean; recursive?: boolean }): Promise<FsEntry> {
    return this.wrap(from, async () => toFsEntry(await this.files.copy(from, to, { owner: this.owner, ...options })));
  }

  private async wrap<T>(address: string, call: () => Promise<T>): Promise<T> {
    try {
      return await call();
    } catch (e) {
      if (e instanceof FsError) throw e;
      if (e instanceof HubApiError) throw new FsError(codeOf(e), e.message, address);
      throw new FsError("EUNKNOWN", e instanceof Error ? e.message : String(e), address);
    }
  }
}
