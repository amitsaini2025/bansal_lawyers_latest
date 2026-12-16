import Link from "next/link";
import { Flash, Pager, queryHref } from "@/components/admin/AdminBits";
import { listBlogs, listCases, listCategories, type BlogListSort } from "@/lib/admin/data";
import { formatWhen, publishLabel } from "@/lib/admin/labels";

const loaders = {
  blogs: listBlogs,
  categories: listCategories,
  cases: listCases,
} as const;

export async function ContentIndex({
  kind,
  title,
  path,
  search,
  page,
  sort = "",
  direction = "",
  notice,
  error,
  hint,
}: {
  kind: keyof typeof loaders;
  title: string;
  path: string;
  search: string;
  page: number;
  sort?: string;
  direction?: string;
  notice?: string;
  error?: string;
  hint: string;
}) {
  const blogSort = kind === "blogs" ? blogListSort(sort, direction) : undefined;
  const result = blogSort
    ? await listBlogs(search, page, blogSort)
    : await loaders[kind](search, page);
  const listQuery = {
    q: search || undefined,
    sort: blogSort ? sort : undefined,
    dir: blogSort ? (blogSort.direction === "ASC" ? "asc" : "desc") : undefined,
  };
  return (
    <>
      <div className="admin-toolbar">
        <div>
          <h1>{title}</h1>
          <p className="admin-lead">{hint}</p>
        </div>
        <Link className="admin-link-button" href={`${path}/new`}>Add new</Link>
      </div>
      <Flash notice={notice} error={error || result.error} />
      <form className="admin-filters" action={path}>
        <label>
          Search
          <input name="q" defaultValue={search} />
        </label>
        <button type="submit">Search</button>
        {listQuery.sort ? <input type="hidden" name="sort" value={listQuery.sort} /> : null}
        {listQuery.dir ? <input type="hidden" name="dir" value={listQuery.dir} /> : null}
      </form>
      <div className="admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th aria-sort={headerSort(blogSort, "published_at")}>
                {kind === "blogs" ? (
                  <SortLink
                    href={sortHref(path, search, "published", blogSort)}
                    active={blogSort?.column === "published_at"}
                    direction={blogSort?.column === "published_at" ? blogSort.direction : undefined}
                    label="Status"
                  />
                ) : (
                  "Status"
                )}
              </th>
              <th aria-sort={headerSort(blogSort, "updated_at")}>
                {kind === "blogs" ? (
                  <SortLink
                    href={sortHref(path, search, "updated", blogSort)}
                    active={blogSort?.column === "updated_at"}
                    direction={blogSort?.column === "updated_at" ? blogSort.direction : undefined}
                    label="Updated"
                  />
                ) : (
                  "Updated"
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {result.rows.length === 0 ? (
              <tr><td colSpan={4}>Nothing found.</td></tr>
            ) : result.rows.map((row) => (
              <tr key={String(row.id)}>
                <td><Link href={`${path}/${row.id}`}>{String(row.title || row.name || "Untitled")}</Link></td>
                <td>{String(row.slug || row.alias || "—")}</td>
                <td>
                  {row.status == null || row.status === "" ? "—" : publishLabel(Number(row.status))}
                  {kind === "blogs" && Number(row.status) === 1 && row.published_at ? (
                    <span className="admin-status-date">{formatWhen(row.published_at)}</span>
                  ) : null}
                </td>
                <td>{formatWhen(row.updated_at || row.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager page={result.page} pages={result.pages} hrefFor={(next) => queryHref(path, listQuery, next)} />
    </>
  );
}

function blogListSort(sort: string, direction: string): BlogListSort | undefined {
  if (sort !== "published" && sort !== "updated") return undefined;
  return {
    column: sort === "published" ? "published_at" : "updated_at",
    direction: direction === "asc" ? "ASC" : "DESC",
  };
}

function sortHref(path: string, search: string, column: "published" | "updated", current?: BlogListSort) {
  const active = current?.column === (column === "published" ? "published_at" : "updated_at");
  const dir = active && current?.direction === "DESC" ? "asc" : "desc";
  return queryHref(path, { q: search || undefined, sort: column, dir }, 1);
}

function headerSort(current: BlogListSort | undefined, column: BlogListSort["column"]) {
  if (current?.column !== column) return "none";
  return current.direction === "ASC" ? "ascending" : "descending";
}

function SortLink({
  href,
  active,
  direction,
  label,
}: {
  href: string;
  active: boolean;
  direction?: "ASC" | "DESC";
  label: string;
}) {
  const arrow = !active ? "↕" : direction === "ASC" ? "▲" : "▼";
  const next = !active || direction === "ASC" ? "newest first" : "oldest first";
  return (
    <Link className={active ? "admin-sort admin-sort--active" : "admin-sort"} href={href} aria-label={`${label}, ${next}`}>
      {label} <span className="admin-sort__arrow" aria-hidden="true">{arrow}</span>
    </Link>
  );
}
