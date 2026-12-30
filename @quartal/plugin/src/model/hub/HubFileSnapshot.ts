import type { HubFileItem } from "./HubFileItem.ts";

/**
 * A folder read at one instant with everything in it, and the change cursor it matches, as returned by
 * `HubFiles.getSnapshot()`.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubFileSnapshot {
  /** Full path of the folder. */
  path: string;
  /** The change cursor the snapshot matches: pass it as `since` to `HubFiles.listChanges()`. */
  cursor: number;
  /** Every entry in the folder. */
  items: HubFileItem[];
}
