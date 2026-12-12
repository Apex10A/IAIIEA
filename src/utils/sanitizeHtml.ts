import DOMPurify from "dompurify";

/**
 * Sanitize HTML from the API before rendering it with dangerouslySetInnerHTML.
 * Runs in the browser only; on the server it returns an empty string
 * (news content is fetched client-side, so nothing is lost during SSR).
 */
export function sanitizeHtml(html: string | null | undefined): string {
  if (!html || typeof window === "undefined") return "";
  return DOMPurify.sanitize(html);
}
