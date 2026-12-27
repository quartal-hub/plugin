/**
 * The skin of a company: the look its pages and documents have now. Every field but
 * `organization` may be missing; use your own default then.
 * @experimental Part of the experimental Quartal Hub services; the shape may change.
 */
export interface HubSkin {
  /** The company whose choice it is: the company asked for, or the Advisory that serves it. */
  organization: string;
  /** The skin's reference in Quartal Hub, `plugin:<plugin id>/<skin id>`. */
  ref?: string;
  /** The skin's name. */
  name?: string;
  /** The stylesheet (Bootstrap 5 with the skin's look): link to it from a page. */
  cssUrl?: string;
  /** The wide logo as a `data:` URL. */
  logo?: string;
  /** The primary color, a CSS color. */
  primary?: string;
  /** The font of the text, a CSS `font-family` value. */
  font?: string;
}
