import { BUILT_IN_BLOG_SLUGS, RESERVED_ROOT_SLUGS } from "@/lib/internal-link-slugs.generated";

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
  if (RESERVED_ROOT_SLUGS.has(slug)) return pathOnly;

  const storySlugs = toSlugSet(context.successStorySlugs);
  if (SUCCESS_STORY_LEGACY_SLUGS.has(slug) || storySlugs?.has(slug)) {
    return `/success-stories/${slug}`;
  }

  const blogSlugs = toSlugSet(context.blogSlugs);
  if (BUILT_IN_BLOG_SLUGS.has(slug) || blogSlugs?.has(slug)) {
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