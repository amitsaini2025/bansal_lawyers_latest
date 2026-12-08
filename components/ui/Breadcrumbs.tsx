import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { BreadcrumbItem } from "@/types/content";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  /** Inside a page hero: no full-width bar, no nested container. */
  embedded?: boolean;
};

export function Breadcrumbs({ items, embedded = false }: BreadcrumbsProps) {
  const list = (
    <ol>
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  );

  return (
    <nav
      className={`breadcrumbs${embedded ? " breadcrumbs--embedded" : ""}`}
      aria-label="Breadcrumb"
    >
      {embedded ? list : <Container>{list}</Container>}
    </nav>
  );
}
