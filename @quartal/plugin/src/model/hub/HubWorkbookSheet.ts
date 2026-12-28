/**
 * A sheet of an Excel workbook.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubWorkbookSheet {
  /** The sheet's name, at most 31 characters. */
  name: string;
  /** The columns: they make a bold header row. */
  columns?: {
    /** The header. */
    header: string;
    /** The width in characters. */
    width?: number;
    /** Excel's number format, e.g. `#,##0.00 €`. */
    numFmt?: string;
  }[];
  /** The rows. A text starting with `=` is a formula; `YYYY-MM-DD` is a date. */
  rows: (string | number | boolean | null)[][];
  /** The first cell that scrolls. Default `A2` with columns, which keeps the header row in view. */
  freeze?: string;
  /** A filter on the header row. */
  autoFilter?: boolean;
}
