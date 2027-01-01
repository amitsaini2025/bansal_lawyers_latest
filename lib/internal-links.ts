import fs from "node:fs";
import path from "node:path";

const SITE_HOST = /^(?:https?:\/\/)?(?:www\.)?bansallawyers\.com\.au(?::\d+)?/i;

/** Root paths that redirect to a success story (see `next.config.mjs`). */
export const SUCCESS_STORY_LEGACY_SLUGS = new Set([
  "thakur-v-minister-for-immigration-2025-student-visa",
  "student-visa-refusal-bias-jaggi-v-minister-2024",
  "chikweu-v-minister-2024-federal-court-visa-refusal-overturn",
  "khanal-migration-english-language-requirements-covid-19-case-study",
  "alsheri-v-minister-2025-importance-of-framing-legal-question",
  "maazuddin-v-minister-2024-tribunal-decision-overturned",
]);

export type InternalLinkContext = {
  blogSlugs?: Iterable<string>;
  successStorySlugs?: Iterable<string>;
};

let reservedRootSlugs: Set<string> | null = null;
let builtInBlogSlugs: Set<string> | null = null;

function appRoot(): string {
  return path.join(process.cwd(), "app");
}

function loadReservedRootSlugs(): Set<string> {
  if (reservedRootSlugs) return reservedRootSlugs;
  const reserved = new Set<string>();
  const appDir = appRoot();
  if (!fs.existsSync(appDir)) {
    reservedRootSlugs = reserved;
    return reserved;
  }
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("(") || entry.name.startsWith("_")) continue;
    const dir = path.join(appDir, entry.name);
    if (fs.existsSync(path.join(dir, "page.tsx")) || fs.existsSync(path.join(dir, "page.ts"))) {
      reserved.add(entry.name);
    }
  }
  reservedRootSlugs = reserved;
  return reserved;
}

function loadBuiltInBlogSlugs(): Set<string> {
  if (builtInBlogSlugs) return builtInBlogSlugs;
  const slugs = new Set<string>();
  const blogDir = path.join(appRoot(), "blog");
  if (fs.existsSync(blogDir)) {
    for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith("(") || entry.name.startsWith("_")) continue;
      const dir = path.join(blogDir, entry.name);
      if (fs.existsSync(path.join(dir, "page.tsx")) || fs.existsSync(path.join(dir, "page.ts"))) {
        slugs.add(entry.name);
      }
    }
  }
  builtInBlogSlugs = slugs;
  return slugs;
}

function toSlugSet(iterable?: Iterable<string>): Set<string> | null {
  if (!iterable) return null;
  return iterable instanceof Set ? iterable : new Set(iterable);
}

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

/** Maps legacy `/slug` and `/recent-cases` URLs to canonical paths. */
export function normalizeInternalPath(pathname: string, context: InternalLinkContext = {}): string {
  const pathOnly = stripTrailingSlash(pathname.split(/[?#]/)[0] || pathname);
  if (!pathOnly.startsWith("/")) return pathname;

  if (pathOnly === "/recent-cases") return "/success-stories";
  if (pathOnly.startsWith("/recent-cases/")) {
    return `/success-stories/${pathOnly.slice("/recent-cases/".length)}`;
  }

  if (pathOnly.startsWith("/blog/") || pathOnly.startsWith("/success-stories/")) {
    return pathOnly;
  }

  const single = pathOnly.match(/^\/([^/]+)$/);
  if (!single) return pathOnly;

  const slug = single[1];
  const reserved = loadReservedRootSlugs();
  if (reserved.has(slug)) return pathOnly;

  const storySlugs = toSlugSet(context.successStorySlugs);
  if (SUCCESS_STORY_LEGACY_SLUGS.has(slug) || storySlugs?.has(slug)) {
    return `/success-stories/${slug}`;
  }

  const blogSlugs = toSlugSet(context.blogSlugs);
  const builtIn = loadBuiltInBlogSlugs();
  if (builtIn.has(slug) || blogSlugs?.has(slug)) {
    return `/blog/${slug}`;
  }

  return pathOnly;
}

/** Rewrites same-site absolute URLs and legacy root paths to canonical internal links. */
export function normalizeInternalHref(href: string, context: InternalLinkContext = {}): string {
  const trimmed = href.trim();
  if (!trimmed) return trimmed;

  if (SITE_HOST.test(trimmed)) {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const url = new URL(withProtocol);
      return normalizeInternalPath(url.pathname, context);
    } catch {
      return trimmed;
    }
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return normalizeInternalPath(trimmed, context);
  }

  return trimmed;
}