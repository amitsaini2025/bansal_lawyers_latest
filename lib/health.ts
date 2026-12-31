export const PUBLIC_HEALTH = { status: "ok" } as const;

const NO_STORE = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
} as const;

export function healthResponseHeaders(): Record<string, string> {
  return { ...NO_STORE };
}

export function parseAllowedIps(raw: string | undefined): string[] {
  const seen = new Set<string>();
  for (const part of (raw ?? "").split(",")) {
    const ip = normalizeIp(part);
    if (ip) seen.add(ip);
  }
  return [...seen];
}

export function normalizeIp(value: string | undefined | null): string {
  const trimmed = (value ?? "").trim().toLowerCase();
  if (!trimmed) return "";
  if (trimmed.startsWith("::ffff:")) return trimmed.slice(7);
  return trimmed;
}

/** Prefer Cloudflare / proxy headers that the edge sets, then the first forwarded hop. */
export function healthClientIp(headers: Headers): string {
  const cloudflare = normalizeIp(headers.get("cf-connecting-ip"));
  if (cloudflare) return cloudflare;
  const realIp = normalizeIp(headers.get("x-real-ip"));
  if (realIp) return realIp;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return normalizeIp(forwarded.split(",")[0]);
  return "";
}

export function ipIsAllowed(ip: string, allowed: readonly string[]): boolean {
  const needle = normalizeIp(ip);
  if (!needle || allowed.length === 0) return false;
  return allowed.some((item) => normalizeIp(item) === needle);
}

export function canViewHealthDetails(
  headers: Headers,
  allowedIps = parseAllowedIps(process.env.HEALTH_ALLOWED_IPS)
): boolean {
  return ipIsAllowed(healthClientIp(headers), allowedIps);
}
