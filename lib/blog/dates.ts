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

const MELBOURNE = "Australia/Melbourne";

function melbourneParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: MELBOURNE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const hour = read("hour") === "24" ? "00" : read("hour");
  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    hour,
    minute: read("minute"),
    second: read("second"),
  };
}

function melbourneOffsetMinutes(date: Date): number {
  const parts = melbourneParts(date);
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second)
  );
  return Math.round((asUtc - date.getTime()) / 60_000);
}

/** Value for `<input type="datetime-local">` in Melbourne time. */
export function melbourneDateTimeLocalValue(date: Date): string {
  const parts = melbourneParts(date);
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

/** Parse a Melbourne `datetime-local` value. Invalid or impossible times return null. */
export function parseMelbourneDateTimeLocal(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::\d{2})?$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59) return null;

  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  let instant = new Date(wallAsUtc - melbourneOffsetMinutes(new Date(wallAsUtc)) * 60_000);
  instant = new Date(wallAsUtc - melbourneOffsetMinutes(instant) * 60_000);
  const parts = melbourneParts(instant);
  if (
    Number(parts.year) !== year ||
    Number(parts.month) !== month ||
    Number(parts.day) !== day ||
    Number(parts.hour) !== hour ||
    Number(parts.minute) !== minute
  ) {
    return null;
  }
  return instant;
}

/** Admin field default: the saved published date, otherwise the created date, otherwise now. */
export function blogPublishedAtInputValue(publishedAt: unknown, createdAt: unknown): string {
  const candidate = publishedAt || createdAt;
  const date =
    candidate instanceof Date ? candidate : candidate ? new Date(String(candidate)) : new Date();
  return melbourneDateTimeLocalValue(Number.isNaN(date.getTime()) ? new Date() : date);
}

/** Normalise catalog labels such as "Nov 16, 2026" to en-AU published display. */
export function formatBlogPublishedLabel(label: string): string {
  const trimmed = label.trim();
  if (!trimmed) return trimmed;
  const timestamp = parseBlogPublishedDate(trimmed);
  if (!timestamp) return trimmed;
  return formatMelbourneBlogDate(new Date(timestamp));
}