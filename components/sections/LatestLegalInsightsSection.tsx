import Image from "next/image";
import Link from "next/link";
import type { BlogArticleItem } from "@/components/blog/BlogListClient";
import { Container } from "@/components/ui";
import { publishedDateToIso } from "@/lib/blog-data";
import { listBlogIndexArticles } from "@/lib/blog/store";

const HOMEPAGE_BLOG_COUNT = 3;

function panelCategoryLabel(article: BlogArticleItem): string | undefined {
  if (article.eyebrow) {
    return article.eyebrow;
  }
  return article.category?.split(" & ")[0];
}

export async function LatestLegalInsightsSection() {
  const articles = (await listBlogIndexArticles()).slice(0, HOMEPAGE_BLOG_COUNT);

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="legal-insights-section" id="legal-insights" aria-labelledby="legal-insights-heading">
      <Container>
        <header className="legal-insights-section__header">
          <h2 id="legal-insights-heading">Latest Legal Insights &amp; Updates</h2>
          <p className="legal-insights-section__intro">
            Explore our latest legal articles, practical guides and expert insights covering family law, criminal law,
            property, commercial matters and more. Stay informed about important legal developments and understand your
            rights and available options.
          </p>
        </header>

        <div className="legal-insights-panel">
          <h3 className="legal-insights-panel__title">Stay Informed With Us</h3>
          <div className="legal-insights-panel__grid blog-card-grid">
            {articles.map((article) => {
              const publishedIso = article.publishedDate ? publishedDateToIso(article.publishedDate) : undefined;
              const panelLabel = panelCategoryLabel(article);
              return (
                <article key={article.id} className="blog-card legal-insights-panel__card">
                  <Link href={article.href}>
                    <div className="image-placeholder legal-insights-panel__media" aria-hidden={!!article.imageAlt}>
                      {article.imageSrc ? (
                        <Image
                          src={article.imageSrc}
                          alt={article.imageAlt || article.title}
                          width={600}
                          height={340}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      ) : (
                        <span>[Image]</span>
                      )}
                      {panelLabel ? (
                        <span className="legal-insights-panel__category">{panelLabel}</span>
                      ) : null}
                    </div>
                  </Link>
                  <div className="blog-card__content">
                    <div className="blog-card__meta">
                      {article.category ? (
                        <span className="blog-card__tag">{article.category}</span>
                      ) : (
                        <span />
                      )}
                      {(article.publishedDate || article.readTime) && (
                        <span className="blog-card__meta-end">
                          {article.publishedDate && publishedIso ? (
                            <time className="blog-card__date" dateTime={publishedIso}>
                              {article.publishedDate}
                            </time>
                          ) : null}
                          {article.publishedDate && article.readTime ? (
                            <span className="blog-card__meta-sep" aria-hidden="true">
                              ·
                            </span>
                          ) : null}
                          {article.readTime ? (
                            <span className="blog-card__readtime">{article.readTime}</span>
                          ) : null}
                        </span>
                      )}
                    </div>
                    <h4 className="blog-card__title">
                      <Link href={article.href}>{article.title}</Link>
                    </h4>
                    {article.description ? (
                      <p className="blog-card__description">{article.description}</p>
                    ) : null}
                    <div className="blog-card__footer legal-insights-panel__card-footer">
                      <Link href={article.href} className="legal-insights-panel__learn-more">
                        Learn more
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="legal-insights-panel__footer">
            <Link href="/blog/">View all legal insights</Link>
          </p>
        </div>
      </Container>
    </section>
  );
}