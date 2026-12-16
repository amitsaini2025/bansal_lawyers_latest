import { parseBlogPublishedDate } from "@/lib/blog-data";

/** Matches database blog articles: e.g. 16 Nov 2026 (Melbourne). */
export function formatMelbourneBlogDate(date: Date): string {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Australia/Melbourne",
  }).format(date);
}

/** Normalise catalog labels such as "Nov 16, 2026" to en-AU published display. */
export function formatBlogPublishedLabel(label: string): string {
  const trimmed = label.trim();
  if (!trimmed) return trimmed;
  const timestamp = parseBlogPublishedDate(trimmed);
  if (!timestamp) return trimmed;
  return formatMelbourneBlogDate(new Date(timestamp));
}