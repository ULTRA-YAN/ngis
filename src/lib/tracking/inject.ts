/**
 * Inject email tracking into compiled signature HTML.
 *
 * - Appends a 1x1 tracking pixel for open detection
 * - Wraps all <a href="..."> links through the click redirect endpoint
 */

const LINK_REGEX = /href="(https?:\/\/[^"]+)"/g;

/**
 * Inject a tracking pixel into signature HTML.
 * @param html - The compiled signature HTML
 * @param pixelId - UUID for this tracking pixel
 * @param baseUrl - The app's base URL (e.g., https://sigcraft.com)
 */
export function injectTrackingPixel(
  html: string,
  pixelId: string,
  baseUrl: string
): string {
  const pixelUrl = `${baseUrl}/api/t/${pixelId}`;
  const pixel = `<img src="${pixelUrl}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;opacity:0;" />`;
  // Append pixel before the closing </table> tag
  return html.replace(/<\/table>\s*$/, `<tr><td>${pixel}</td></tr></table>`);
}

/**
 * Wrap all links in signature HTML through the click tracking redirect.
 * Returns the modified HTML and a list of tracked link mappings.
 * @param html - The compiled signature HTML
 * @param linkMappings - Map of original URL → tracked link ID
 * @param baseUrl - The app's base URL
 */
export function wrapLinksForTracking(
  html: string,
  linkMappings: Map<string, string>,
  baseUrl: string
): string {
  return html.replace(LINK_REGEX, (_match, url: string) => {
    const linkId = linkMappings.get(url);
    if (!linkId) return `href="${url}"`;
    return `href="${baseUrl}/api/r/${linkId}"`;
  });
}

/**
 * Extract all unique URLs from signature HTML.
 * Used to pre-create tracked_links records before wrapping.
 */
export function extractLinksFromHtml(html: string): string[] {
  const urls = new Set<string>();
  let match;
  const regex = /href="(https?:\/\/[^"]+)"/g;
  while ((match = regex.exec(html)) !== null) {
    urls.add(match[1]);
  }
  return Array.from(urls);
}
