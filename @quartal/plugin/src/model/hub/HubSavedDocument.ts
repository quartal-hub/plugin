/**
 * A file Quartal Docs saved in Quartal Files.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubSavedDocument {
  /** Its path, e.g. `/data/documents/report.pdf`. */
  path: string;
  /** Its `qrtl://` reference, pinned to the version saved. */
  ref: string;
  /** The size in bytes. */
  size: number;
  /** The document's title (a PDF). */
  title?: string;
  /** What was left out (a PDF). */
  warnings?: string[];
}
