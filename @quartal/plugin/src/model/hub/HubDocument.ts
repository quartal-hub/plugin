/**
 * A document for Quartal Docs. Give exactly one of `source`, `markdown` and `html`. Charts
 * (` ```vega-lite `), diagrams (` ```mermaid `), Excalidraw drawings and pictures in Quartal Files
 * (`![](qrtl://~/data/a.png)`) are drawn into it.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubDocument {
  /** A markdown or HTML file in Quartal Files: a `qrtl://` reference or a path. */
  source?: string;
  /** The document as markdown. */
  markdown?: string;
  /** The document as HTML: a fragment, or a whole page. */
  html?: string;
  /** `report` (default): the company's logo, the title and page numbers in a header and a footer. `plain`: the content only. */
  layout?: "report" | "plain";
  /** The title in the header. Default: the frontmatter's title, or the first heading. */
  title?: string;
  /** A line under the title, such as the period of a report. */
  subtitle?: string;
  /** The paper's direction. Default `portrait`. */
  orientation?: "portrait" | "landscape";
  /** The language of numbers and dates (fi, en, sv, …). Default `fi`. */
  language?: string;
  /**
   * The company whose skin, name and files are used: its Quartal IAM id. Default: the selected
   * company, else the company the user's token is for.
   */
  company?: string;
}
