export const BLOG_ITEMS_PER_PAGE = 6;

export type BlogPageResolution =
  | { status: "ok"; page: number }
  | { status: "redirect" }
  | { status: "not-found" };

export function blogTotalPages(articleCount: number): number {
  return Math.max(1, Math.ceil(articleCount / BLOG_ITEMS_PER_PAGE));
}

export const BLOG_LISTING_TITLE = "Legal Insights & Updates | Bansal Lawyers Melbourne";

/** Canonical listing URLs use /blog for page 1 and /blog?page=N for later pages. */
export function blogListingPath(page: number): string {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

export function blogListingTitle(page: number): string {
  return page <= 1
    ? BLOG_LISTING_TITLE
    : `Legal Insights & Updates – Page ${page} | Bansal Lawyers`;
}

/** Canonical listing URLs use /blog for page 1 and /blog?page=N for later pages. */
export function resolveBlogPageParam(
  raw: string | string[] | undefined,
  totalPages: number
): BlogPageResolution {
  if (raw === undefined) return { status: "ok", page: 1 };
  if (Array.isArray(raw) || !/^[1-9]\d*$/.test(raw)) return { status: "not-found" };

  const page = Number(raw);
  if (page === 1) return { status: "redirect" };
  if (page > totalPages) return { status: "not-found" };
  return { status: "ok", page };
}
