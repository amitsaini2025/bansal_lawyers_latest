import { ContentIndex } from "@/components/admin/ContentIndex";
import { messageOf } from "@/components/admin/AdminBits";
import { requireFullAdmin } from "@/lib/admin/auth";
import { blogSearchTerm, pageNumber, searchTerm } from "@/lib/admin/labels";

const sections = {
  blogs: {
    kind: "blogs",
    title: "Blog posts",
    path: "/admin/blogs",
    hint: "Published posts appear on the public blog. Posts sent by Grok stay drafts until you publish them.",
  },
  categories: {
    kind: "categories",
    title: "Blog categories",
    path: "/admin/blog-categories",
    hint: "Categories used to group blog posts.",
  },
  cases: {
    kind: "cases",
    title: "Success stories",
    path: "/admin/success-stories",
    hint: "Published stories appear on Success Stories.",
  },
} as const;

export function contentListPage(section: keyof typeof sections) {
  const config = sections[section];
  return async function Page({
    searchParams,
  }: {
    searchParams: Promise<{
      q?: string | string[];
      page?: string | string[];
      sort?: string | string[];
      dir?: string | string[];
      notice?: string | string[];
      error?: string | string[];
    }>;
  }) {
    if (section === "categories") await requireFullAdmin();
    const query = await searchParams;
    return (
      <ContentIndex
        kind={config.kind}
        title={config.title}
        path={config.path}
        hint={config.hint}
        search={section === "blogs" ? blogSearchTerm(query.q) : searchTerm(query.q)}
        page={pageNumber(query.page)}
        sort={searchTerm(query.sort)}
        direction={searchTerm(query.dir)}
        notice={messageOf(query.notice)}
        error={messageOf(query.error)}
      />
    );
  };
}
