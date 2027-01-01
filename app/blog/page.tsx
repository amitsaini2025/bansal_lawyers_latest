import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { BlogListClient } from "@/components/blog/BlogListClient";
import {
  blogListingPath,
  blogListingTitle,
  blogTotalPages,
  resolveBlogPageParam,
} from "@/lib/blog/pagination";
import { listBlogIndexArticles } from "@/lib/blog/store";
import { StructuredData } from "@/components/seo";
import { Container, CtaSection, Section, SectionHeader } from "@/components/ui";
import { createMetadata } from "@/lib/metadata";
import { createBreadcrumbSchema, createCollectionPageSchema, createLegalServiceSchema } from "@/lib/schema";

const blogMetadata = {
  description:
    "Stay informed with our expert articles on legal trends, industry news, and professional insights. Our Melbourne lawyers publish practical guidance on family law, migration and visa matters, criminal defence, commercial disputes, and property law.",
  keywords: [
    "Legal Insights Melbourne",
    "Australian Legal Updates",
    "Melbourne Law Blog",
    "Family Law Melbourne Articles",
    "Migration Law Updates Australia",
    "Criminal Defence Advice Melbourne",
    "Commercial Law Insights Melbourne",
    "Property Law Guidance Victoria",
    "Bansal Lawyers Blog",
  ],
};

function blogListingMetadata(page: number) {
  return {
    ...blogMetadata,
    title: blogListingTitle(page),
    path: blogListingPath(page),
  };
}

const getBlogIndexArticles = cache(listBlogIndexArticles);

type BlogPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

async function resolveBlogListing(searchParams: BlogPageProps["searchParams"]) {
  const articles = await getBlogIndexArticles();
  const query = resolveBlogPageParam((await searchParams).page, blogTotalPages(articles.length));
  if (query.status === "redirect") permanentRedirect("/blog");
  if (query.status === "not-found") notFound();
  return { articles, page: query.page };
}

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const { page } = await resolveBlogListing(searchParams);
  return createMetadata(blogListingMetadata(page));
}

export const dynamic = "force-dynamic";

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { articles, page } = await resolveBlogListing(searchParams);
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Blog" }];

  return (
    <>
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData
        data={createCollectionPageSchema({
          title: blogListingTitle(page),
          description:
            "Expert articles from Bansal Lawyers on family law, migration, criminal defence, commercial disputes, and property law.",
          path: blogListingPath(page),
        })}
      />
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />

      {/* Hero Section matching exact design */}
      <section className="blog-hero-section">
        <Image
          src="/images/cases/court-case-review.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="blog-hero-section__image"
        />
        <div className="blog-hero-section__content">
          <h1>Legal Insights &amp; Updates</h1>
          <p>
            Stay informed with our expert articles on legal trends, industry news, and
            professional insights. Our Melbourne lawyers publish practical guidance on{" "}
            <Link href="/family-lawyers-melbourne/">family law</Link>,{" "}
            <Link href="/immigration-lawyers-melbourne/">migration and visa matters</Link>,{" "}
            <Link href="/criminal-lawyers-melbourne/">criminal defence</Link>,{" "}
            <Link href="/commercial-lawyers-melbourne/">commercial disputes</Link>, and{" "}
            <Link href="/property-lawyers-melbourne/">property law</Link> so you can understand
            your options before taking the next step.
          </p>
          <p>
            Whether you are dealing with a visa refusal, separation, business contract, or
            property transaction, browse articles written by the team at Bansal Lawyers, read{" "}
            <Link href="/success-stories/">success stories</Link>, or{" "}
            <Link href="/contact">contact us</Link> for advice tailored to your situation.
          </p>
        </div>
      </section>

      {/* Dynamic Stats Bar, Interactive Search, Category Filters, Cards & Pagination */}
      <BlogListClient articles={articles} initialPage={page} />

      <CtaSection
        title="Need Advice on a Family or Commercial Law Matter?"
        text="Contact Bansal Lawyers today for confidential advice at our Melbourne CBD office, by phone, or via secure video consultation."
        action={{ label: "Book a Consultation", href: "/contact" }}
      />
    </>
  );
}
