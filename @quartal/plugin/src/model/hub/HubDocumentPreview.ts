/**
 * A document as one HTML page for a screen.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubDocumentPreview {
  /** The whole page. Show it in a frame that runs no scripts (`<iframe sandbox srcdoc>`). */
  html: string;
  /** The document's title. */
  title?: string;
  /** What was left out, such as a picture that was not found. */
  warnings: string[];
}
