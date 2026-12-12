"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  getRecommendedArticles,
  getRandomRecommendedArticles,
  type BlogArticle,
} from "@/lib/blog-data";

interface RecommendedArticlesProps {
  currentHref: string;
  title?: string;
  subtitle?: string;
  count?: number;
}

export function RecommendedArticles({
  currentHref,
  title = "Recommended Legal Reading & Insights",
  subtitle = "Explore more practical guides, legal updates, and statutory insights from Bansal Lawyers Melbourne.",
  count = 3,
}: RecommendedArticlesProps) {
  // Deterministic initial state for clean SSR hydration
  const [articles, setArticles] = useState<BlogArticle[]>(() =>
    getRecommendedArticles(currentHref, count)
  );

  const handleShuffle = () => {
    const random = getRandomRecommendedArticles(currentHref, count);
    if (random && random.length > 0) {
      setArticles(random);
    }
  };

  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="blog-recommended" aria-label="Recommended Articles">
      <Container>
        <div className="blog-recommended__header">
          <div className="blog-recommended__intro">
            <span className="blog-recommended__eyebrow">Further Reading</span>
            <h3 className="blog-recommended__title">{title}</h3>
            <p className="blog-recommended__subtitle">{subtitle}</p>
          </div>

          <button
            type="button"
            className="blog-recommended__shuffle"
            onClick={handleShuffle}
            aria-label="Shuffle suggested articles"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="16 3 21 3 21 8" />
              <line x1="4" y1="20" x2="21" y2="3" />
              <polyline points="21 16 21 21 16 21" />
              <line x1="15" y1="15" x2="21" y2="21" />
              <line x1="4" y1="4" x2="9" y2="9" />
            </svg>
            Suggest Other Topics
          </button>
        </div>

        <div className="blog-recommended__grid blog-card-grid">
          {articles.map((article) => (
            <article key={article.id} className="blog-recommended__card">
              <Link href={article.href} className="blog-recommended__media">
                <Image
                  src={article.imageSrc}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="blog-recommended__category">{article.category}</span>
              </Link>

              <div className="blog-recommended__body">
                <div className="blog-recommended__meta">
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">•</span>
                  <span>{article.readTime}</span>
                </div>

                <h4 className="blog-recommended__card-title">
                  <Link href={article.href}>{article.title}</Link>
                </h4>

                <p className="blog-recommended__excerpt">{article.description}</p>

                <Link href={article.href} className="blog-recommended__cta">
                  Read Legal Guide &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
