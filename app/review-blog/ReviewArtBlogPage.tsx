import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/seo";
import { DynamicArticleMeta } from "@/components/blog/DynamicArticleMeta";
import { RecommendedArticles } from "@/components/blog/RecommendedArticles";
import { ArtVisaRefusalArtDocArticleBody } from "@/components/blog/ArtVisaRefusalArtDocArticleBody";
import { howToAppealVisaRefusalArtFaqs } from "@/lib/how-to-appeal-visa-refusal-art-faqs";

import {
  Breadcrumbs,
  Container,
  HeroBookingPlaceholder,
  Section,
  TrustBar,
} from "@/components/ui";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import {
  createArticleSchema,
  createBreadcrumbSchema,
  createLegalServiceSchema,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_BREADCRUMB_LABEL,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
} from "@/lib/schema";

const REVIEW_BLOG_PATH = "/review-blog";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_BREADCRUMB_LABEL },
];

const relatedImmigrationServices = [
  {
    title: "ART Appeal Lawyer Melbourne",
    href: "/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne/",
    description:
      "Strategic representation for Administrative Review Tribunal (formerly AAT) migration & refugee appeals.",
  },
  {
    title: "Visa Refusal Lawyer Melbourne",
    href: "/immigration-lawyers-melbourne/visa-refusal-lawyer-melbourne/",
    description:
      "Challenging adverse Department of Home Affairs decisions on partner, student, skilled, and work visas.",
  },
  {
    title: "Visa Cancellation Lawyer Melbourne",
    href: "/immigration-lawyers-melbourne/visa-cancellation-lawyer-melbourne/",
    description:
      "Urgent legal defence for character cancellations (s 501), bogus documents (s 109), and breach of conditions (s 116).",
  },
  {
    title: "Judicial Review Lawyer Melbourne",
    href: "/immigration-lawyers-melbourne/judicial-review-lawyer-melbourne/",
    description:
      "Court challenges after an ART decision, including jurisdictional error.",
  },
  {
    title: "Ministerial Intervention Lawyer",
    href: "/immigration-lawyers-melbourne/ministerial-intervention-lawyer-melbourne/",
    description:
      "Section 351 and 501J requests after tribunal and court options are finished.",
  },
  {
    title: "Immigration Lawyers Melbourne",
    href: "/immigration-lawyers-melbourne/",
    description:
      "Comprehensive Australian immigration law advice, document submissions, tribunal representation, and judicial review.",
  },
];

export default function ReviewArtBlogPage() {
  const turnstileSiteKey = getTurnstileSiteKey();

  return (
    <>
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />
      <StructuredData
        data={createArticleSchema({
          title: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
          description: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
          path: REVIEW_BLOG_PATH,
          datePublished: "2026-12-08",
          dateModified: "2026-12-08",
          authorName: "Bansal Lawyers",
        })}
      />
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: howToAppealVisaRefusalArtFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: typeof item.answer === "string" ? item.answer : "",
            },
          })),
        }}
      />

      {/* Hero Section - NO BADGE/PILL ABOVE H1 */}
      <section
        className="art-visa-refusal-blog-hero"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#ffffff",
          padding: "3.5rem 0 3rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Container>
          <Breadcrumbs items={breadcrumbs} embedded />

          <div className="art-visa-refusal-blog-hero__grid">
            <div>
            <h1
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                marginBottom: "1.25rem",
              }}
            >
              {HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE}
            </h1>

            <p
              style={{
                fontSize: "1.125rem",
                lineHeight: 1.65,
                color: "#cbd5e1",
                marginBottom: "1rem",
                maxWidth: "760px",
              }}
            >
              If you want to appeal a visa refusal in Australia, you apply to the Administrative Review
              Tribunal (ART). You need to lodge within the time limit in your Department of Home Affairs
              letter, and the fee has to be paid by that same date. If the ART decides the Department got it
              wrong, it can change the decision or send it back for another look. Not every refusal can be
              reviewed, and some deadlines are tight, so the letter is where you start.
            </p>

            <p
              style={{
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#e2e8f0",
                marginBottom: "0.5rem",
                maxWidth: "760px",
              }}
            >
              Here&apos;s the quick version:
            </p>

            <ol
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.65,
                color: "#cbd5e1",
                margin: "0 0 1.75rem",
                paddingLeft: "1.35rem",
                maxWidth: "760px",
              }}
            >
              <li>Read your decision letter and find your review rights and deadline.</li>
              <li>Write down every reason the Department gave for refusing.</li>
              <li>Gather evidence that answers each reason.</li>
              <li>Get advice, then lodge your ART review application and pay the fee on time.</li>
              <li>Keep sending the ART evidence as your case moves along.</li>
            </ol>

            <DynamicArticleMeta
              publishedDate="Dec 08, 2026"
              category="Immigration Law"
              initialWords={4200}
              initialReadTime="17 min read"
            />
            </div>

            <HeroBookingPlaceholder
              defaultPracticeArea="immigration"
              turnstileSiteKey={turnstileSiteKey}
            />
          </div>
        </Container>
      </section>

      {/* Trust bar */}
      <TrustBar
        items={[
          "Registered Australian Legal Practitioners",
          "Migration & Refugee Division Advocacy",
          "Merits Review & Fresh Evidence Strategy",
          "Strict 28-Day Deadline Compliance",
        ]}
      />

      {/* Main Content Area */}
      <Section tone="white">
        <Container>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
            }}
          >
            <div style={{ width: "100%" }}>
              <div className="art-visa-refusal-blog-featured">
                <Image
                  src="/images/cases/court-case-review.webp"
                  alt="How to Appeal Your Visa Refusal to the Administrative Review Tribunal"
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 900px) 100vw, 896px"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "cover",
                  }}
                />
              </div>

              <ArtVisaRefusalArtDocArticleBody />

              {/* Author / Legal Practice Box */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                  padding: "1.5rem",
                  backgroundColor: "#f8fafc",
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                  marginBottom: "3rem",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "#0284c7",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "1.35rem",
                    flexShrink: 0,
                  }}
                >
                  BL
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#0f172a",
                      margin: "0 0 0.25rem",
                    }}
                  >
                    Bansal Lawyers Migration Practice
                  </h3>
                  <p
                    style={{
                      fontSize: "0.925rem",
                      lineHeight: 1.5,
                      color: "#64748b",
                      margin: 0,
                    }}
                  >
                    Bansal Lawyers provides specialized immigration law counsel,
                    handling visa refusal appeals, character cancellation hearings,
                    and complex jurisdictional matters before the Administrative
                    Review Tribunal and the Federal Courts.
                  </p>
                </div>
              </div>

              {/* Related Immigration Practice Areas */}
              <div>
                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: "1.25rem",
                  }}
                >
                  Related Immigration Services
                </h3>
                <div className="art-visa-refusal-related-services-grid">
                  {relatedImmigrationServices.map((service, i) => (
                    <Link
                      key={i}
                      href={service.href}
                      style={{
                        display: "block",
                        padding: "1.25rem",
                        backgroundColor: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <h4
                        style={{
                          fontSize: "1rem",
                          fontWeight: 700,
                          color: "#0284c7",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {service.title} &rarr;
                      </h4>
                      <p
                        style={{
                          fontSize: "0.875rem",
                          lineHeight: 1.5,
                          color: "#64748b",
                          margin: 0,
                        }}
                      >
                        {service.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Articles Grid */}
            <RecommendedArticles currentHref={REVIEW_BLOG_PATH} />
          </div>
        </Container>
      </Section>
    </>
  );
}
