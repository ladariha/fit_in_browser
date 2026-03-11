import { waitFor, type RenderResult } from "@testing-library/react";

import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { spawnSync } from "child_process";

const DEFAULT_POLLING_INTERVAL_MS = 50;
const DEFAULT_TIMEOUT_MS = 1000;
/**
 * Custom error class for when element is not found
 */
export class ElementNotFoundError extends Error {
  /**
     * Creates new instance
     * @param message
     */
  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, ElementNotFoundError.prototype);
  }
}

/**
 * Base abstract class that each page object should extend
 */
export abstract class BasePageObject {
  public screen: RenderResult;
  public restringCssSelector: string;

  /**
     *
     * @param renderResult result of renderComponent component
     * @param restringCssSelector optionally restricting CSS selector to limit the scope of getBy/findBy/queryBySelector methods
     */
  constructor(renderResult: RenderResult, restringCssSelector?: string) {
    this.screen = renderResult;
    this.restringCssSelector = restringCssSelector || "";
  }

  /**
     * Resolves given selector by appending restricting selector (if any)
     * @param cssSelector
     * @private
     */
  private getSelector(cssSelector: string) {
    return [this.restringCssSelector, cssSelector].join(" ");
  }

  /**
     * Asynchronously finds element by given CSS selector, throws error if not found. The method is periodically checking if element is present
     * @param cssSelector
     * @param timeoutMs total time in ms to keep checking for element
     * @param pollingIntervalMs time in ms between individual attempts to locate the element
     */
  findBySelector(cssSelector: string, timeoutMs = DEFAULT_TIMEOUT_MS, pollingIntervalMs = DEFAULT_POLLING_INTERVAL_MS): Promise<Element> {
    return waitFor(
      () => {
        const result = this.screen.baseElement.querySelector(this.getSelector(cssSelector));
        if (result) {
          return result;
        }
        throw new ElementNotFoundError(`Element ${this.getSelector(cssSelector)} not found`);
      },
      {
        timeout: timeoutMs,
        interval: pollingIntervalMs
      }
    );
  }

  /**
     * Asynchronously finds all elements by given CSS selector, throws error if no elements are found. The method is periodically checking if elements are present
     * @param cssSelector
     * @param timeoutMs total time in ms to keep checking for elements
     * @param pollingIntervalMs time in ms between individual attempts to locate the elements
     */
  findAllBySelector(cssSelector: string, timeoutMs = DEFAULT_TIMEOUT_MS, pollingIntervalMs = DEFAULT_POLLING_INTERVAL_MS): Promise<Element[]> {
    return waitFor(
      () => {
        const result = this.screen.baseElement.querySelectorAll(this.getSelector(cssSelector));
        if (result) {
          return Array.from(result);
        }

        throw new ElementNotFoundError(`Element ${this.getSelector(cssSelector)} not found`);
      },
      {
        timeout: timeoutMs,
        interval: pollingIntervalMs
      }
    );
  }

  /**
     * Synchronously locates element, returns undefined if not present
     * @param cssSelector
     */
  queryBySelector(cssSelector: string): Element | undefined {
    const result = this.screen.baseElement.querySelector(this.getSelector(cssSelector));
    return result || undefined;
  }

  /**
     * Synchronously locates all elements, returns empty array if not found
     * @param cssSelector
     */
  queryAllBySelector(cssSelector: string): Element[] {
    const result = this.screen.baseElement.querySelectorAll(this.getSelector(cssSelector));
    return result.length > 0 ? Array.from(result) : [];
  }

  /**
     * Synchronously locates element, throws ElementNotFoundError if not present
     * @param cssSelector
     */
  getBySelector(cssSelector: string): Element {
    const result = this.screen.baseElement.querySelector(this.getSelector(cssSelector));
    if (!result) {
      throw new ElementNotFoundError(`No element '${this.getSelector(cssSelector)}' has been found`);
    }
    return result;
  }

  /**
     * Synchronously locates all elements, throws ElementNotFoundError if no elements were found
     * @param cssSelector
     */
  getAllBySelector(cssSelector: string): Element[] {
    const result = this.screen.baseElement.querySelectorAll(this.getSelector(cssSelector));
    if (result.length < 1) {
      throw new ElementNotFoundError(`No elements '${this.getSelector(cssSelector)}' have been found`);
    }
    return Array.from(result);
  }

  /**
     * Prints current HTML of the component into standard output
     */
  debug(): void {
    this.screen.debug();
  }

  private formatHtml(html: string): string {
    const div = document.createElement("div");
    div.innerHTML = html.trim();
    return this.doFormatHtml(div, 0).innerHTML;
  }

  private doFormatHtml(node: Element, level: number) {
    // https://stackoverflow.com/a/26361620/475726

    const indentBefore = new Array(level++ + 1).join("  ");
    const indentAfter = new Array(level - 1).join("  ");
    let textNode;

    for (let i = 0; i < node.children.length; i++) {
      textNode = document.createTextNode(`\n${indentBefore}`);
      node.insertBefore(textNode, node.children[i]);

      this.doFormatHtml(node.children[i], level);

      if (node.lastElementChild === node.children[i]) {
        textNode = document.createTextNode(`\n${indentAfter}`);
        node.appendChild(textNode);
      }
    }

    return node;
  }

  /**
     * Opens preview in browser showing current component state. Note this method is not deprecated, but it is marked as one to make it visible in IDE to not commit it.
     * @deprecated
     */
  browserDebug(): void {
    const formattedBody = this.formatHtml(this.screen.baseElement.innerHTML);
    const randomName = Math.random().toString(36).slice(-5);
    const fileName = `${randomName}.html`;
    const previewName = `${randomName}_preview.html`;
    const filePath = path.join(os.tmpdir(), fileName);
    const filePathPreview = path.join(os.tmpdir(), previewName);

    fs.writeFileSync(
      filePath,
      `<html>
                <head>
                </head>${formattedBody}
            </html>`
    );

    fs.writeFileSync(
      filePathPreview,
      `<html><head></head><body>
<div style="width: 100%; display: flex; height: 95vh">
    <div style="width: 35%"><textarea style="height: 100%; width: 100%; background: #424344; color: #cbcbcb; white-space: pre; overflow-wrap: normal; overflow-x: scroll;">${formattedBody}</textarea></div>
    <div style="width: 65%"><iframe width="100%" height="100%" src="file:${filePath}"/> </div>
</div>
</body></html>`
    );

    spawnSync("open", [filePathPreview]);
  }
}
