import Image from "next/image";
import Link from "next/link";
import { IndianLawyersMelbourneHubContent } from "@/components/landing/IndianLawyersMelbourneHubContent";
import { IndianLawyersMelbourneHubContentReview } from "@/components/landing/IndianLawyersMelbourneHubContentReview";
import { ClientTestimonialsCarousel } from "@/components/sections/ClientTestimonialsCarousel";
import { GoogleReviewSummaryBadge } from "@/components/sections/GoogleReviewSummaryBadge";
import { ImageTextSection } from "@/components/sections/ImageTextSection";
import { StructuredData } from "@/components/seo";
import { OfficeMapEmbed } from "@/components/sections/OfficeMapEmbed";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  CtaSection,
  Faq,
  Hero,
  HeroBookingPlaceholder,
  ProcessSteps,
  Section,
  SectionHeader,
  TrustBar,
} from "@/components/ui";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { indianLawyersMelbourneFaqs } from "@/lib/indian-lawyers-melbourne-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import {
  createIndianLawyersMelbournePageGraphSchema,
  createIndianLawyersMelbourneTab2PageGraphSchema,
} from "@/lib/schema";
import { businessDetails } from "@/lib/site";
import type { BreadcrumbItem, ProcessItem } from "@/types/content";

const legalTeamMembers = [
  {
    name: "Ajay Bansal",
    role: "Director & Principal Lawyer",
    email: businessDetails.email,
    phoneHref: businessDetails.phoneTel,
    profileHref: "/about/ajay-bansal",
    image: "/images/team/ajay-bansal-director.webp",
    alt: "Ajay Bansal - Director & Principal Lawyer at Bansal Lawyers Melbourne",
  },
  {
    name: "Michael Saleh",
    role: "Solicitor",
    email: businessDetails.email,
    phoneHref: businessDetails.phoneTel,
    profileHref: "/about/michael-saleh",
    image: "/images/team/michael-saleh-solicitor.png",
    alt: "Michael Saleh - Solicitor at Bansal Lawyers Melbourne",
  },
];

const reviewConsultationSteps: ProcessItem[] = [
  {
    title: "Contact Bansal Lawyers",
    description: (
      <>
        Call{" "}
        <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
        <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, email{" "}
        <a href={businessDetails.emailMailto}>{businessDetails.email}</a>, or{" "}
        <Link href="/contact/">send an enquiry online</Link>. The office is at Level 8, 278 Collins Street, Melbourne,
        open Monday to Friday, 9:30 am to 6:00 pm. Meet in person, or by phone or video from elsewhere in Australia or
        overseas.
      </>
    ),
  },
  {
    title: "Explain Your Legal Requirements",
    description:
      "Tell us briefly what has happened and what you'd like to achieve. Mention any court date, letter or deadline, because some time limits are short. Say who else is involved, and let us know if you'd prefer English, Hindi or Punjabi.",
  },
  {
    title: "Prepare Relevant Documents",
    description:
      "Bring what you have: a marriage certificate, ID, court or police papers, a contract of sale or lease, invoices and messages, or an existing will. Missing something? Come anyway and we'll tell you what to track down.",
  },
  {
    title: "Discuss the Next Steps",
    description: (
      <>
        After we&apos;ve read your documents, we explain your options, the risks and what usually happens next.
        We&apos;ll also confirm costs in writing before any work begins. We can&apos;t promise an outcome or timeframe
        until we&apos;ve looked at your matter. When you&apos;re ready, you can{" "}
        <Link href="/contact/">book a time that suits you</Link>.
      </>
    ),
  },
];

const consultationSteps: ProcessItem[] = [
  {
    title: "Contact Bansal Lawyers",
    description:
      "Call 1300 226 725 or 0422 905 860, email info@bansallawyers.com.au, or send an enquiry online. The office is at Level 8, 278 Collins Street, Melbourne, open Monday to Friday, 9:30 am to 6:00 pm. Meet in person, or by phone or video from elsewhere in Australia or overseas.",
  },
  ...reviewConsultationSteps.slice(1),
];

type IndianLawyersMelbourneLandingProps = {
  breadcrumbs: BreadcrumbItem[];
  schemaPath?: string;
  showReviewBanner?: boolean;
};

export function IndianLawyersMelbourneLanding({
  breadcrumbs,
  schemaPath = "/indian-lawyers-melbourne",
  showReviewBanner = false,
}: IndianLawyersMelbourneLandingProps) {
  const turnstileSiteKey = getTurnstileSiteKey();
  const structuredData = showReviewBanner
    ? createIndianLawyersMelbourneTab2PageGraphSchema(indianLawyersMelbourneFaqs, schemaPath)
    : createIndianLawyersMelbournePageGraphSchema(indianLawyersMelbourneFaqs, schemaPath);
  const activeConsultationSteps = showReviewBanner ? reviewConsultationSteps : consultationSteps;

  return (
    <div className="family-landing-page indian-lawyers-geelong-page indian-lawyers-melbourne-page">
      <StructuredData data={structuredData} />

      {showReviewBanner ? (
        <div className="melbourne-content-review-banner" role="status">
          <p>
            <strong>Content review preview</strong> — not indexed. This draft is for purchase approval only. The live
            page is{" "}
            <Link href="/indian-lawyers-melbourne/">Indian Lawyers in Melbourne</Link>.
          </p>
        </div>
      ) : null}

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Melbourne"
        title="Indian Lawyers in Melbourne"
        intro={
          <>
            <p>
              Bansal Lawyers is a Melbourne firm that assists Indian individuals, families and business owners with
              family, divorce, criminal, civil, commercial and property matters. If you&apos;re searching for{" "}
              <strong>Indian lawyers in Melbourne</strong>, we offer advice in English, Hindi and Punjabi at our Collins
              Street office, or by phone or secure video if that&apos;s easier.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Many clients married in India, own a flat or land there, or run a business with relatives. Some questions
              fall under Australian law and some don&apos;t. We advise on Australian law only, and we&apos;ll tell you early
              when you may also need a lawyer in India.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Legal problems rarely turn up one at a time. A separation can bring parenting questions, a property split
              and sometimes a court date. A business disagreement can become a debt claim. Whatever you&apos;re facing,
              we&apos;ll talk through how we can help, how it works and what to have ready for your first conversation.
            </p>
          </>
        }
        primaryAction={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        aside={<HeroBookingPlaceholder defaultPracticeArea="family" turnstileSiteKey={turnstileSiteKey} />}
      />

      <TrustBar
        className="trust-bar--geelong-hub"
        items={[
          {
            label: "English, Hindi and Punjabi Speaking Legal Help",
            icon: "languages",
          },
          {
            label: "Family, Criminal, Civil, Commercial & Property Law",
            icon: "practice-areas",
          },
          "Collins Street Office",
          {
            label: "Online Consultations In Australia and India",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        {showReviewBanner ? <IndianLawyersMelbourneHubContentReview /> : <IndianLawyersMelbourneHubContent />}

        <Section tone="white" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers in Melbourne"
            intro="We won't call ourselves the best. Here's what you get when you call: clear advice, a lawyer who listens and a plan you can follow."
          />
          <div className="service-detail-grid geelong-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                Your problem might touch more than one area of law. A separation can involve family law, property and
                sometimes a criminal charge. We help you work out which area fits first, so you know who to speak to and
                what to bring.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                We take cultural and family considerations seriously, including matters that involve both India and
                Australia. We don&apos;t assume what any client needs. We ask, listen and explain things respectfully, in
                English, Hindi or Punjabi, whichever you prefer.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Legal Advice</h3>
              <p>
                You&apos;ll get plain explanations of your options, how the process works and what could come next, shaped
                around your situation. We don&apos;t guarantee outcomes, because no honest lawyer can, but we do tell you
                where you stand.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Consultation Options in Melbourne</h3>
              <p>
                Meet us at Level 8, 278 Collins Street in the CBD, or speak by phone or secure video from anywhere in
                Australia or overseas. Family members in India can join the call too. Just tell us which suits you best.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="our-team">
          <Container>
            <div className="team-clean-header">
              <div className="team-clean-eyebrow">
                <span className="team-clean-eyebrow__line" aria-hidden="true" />
                <span>LEGAL PRACTITIONERS</span>
                <span className="team-clean-eyebrow__line" aria-hidden="true" />
              </div>
              <h2 className="team-clean-title">
                Meet Our <span className="team-clean-title__serif">Legal Team</span>
              </h2>
              <p className="team-clean-intro">
                Experienced Melbourne legal professionals committed to clear communication, thorough preparation, and
                practical advice.
              </p>
            </div>

            <div className="team-clean-grid">
              {legalTeamMembers.map((member) => (
                <article key={member.name} className="team-clean-card">
                  <Link
                    href={member.profileHref}
                    className="team-clean-card__media-link"
                    title={`View ${member.name}'s profile`}
                  >
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 580px) 100vw, (max-width: 1080px) 50vw, 420px"
                      className="team-clean-card__img"
                    />
                  </Link>

                  <div className="team-clean-card__content">
                    <h3 className="team-clean-card__name">
                      <Link href={member.profileHref}>{member.name}</Link>
                    </h3>
                    <a href={`mailto:${member.email}`} className="team-clean-card__email">
                      {member.email}
                    </a>
                    <p className="team-clean-card__role">{member.role}</p>

                    <div className="team-clean-card__socials">
                      <a
                        href={member.phoneHref}
                        className="team-clean-card__icon-link"
                        aria-label={`Call ${member.name}`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="team-clean-card__icon-link"
                        aria-label={`Send email to ${member.name}`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </a>
                      <Link
                        href={member.profileHref}
                        className="team-clean-card__icon-link"
                        aria-label={`View ${member.name}'s profile`}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="8.5" cy="7" r="4" />
                          <polyline points="17 11 19 13 23 9" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <section
          className="client-testimonials-section client-testimonials-section--corner-badge"
          id="client-reviews"
        >
          <Container>
            <header className="client-testimonials-section__header">
              <h2>What Our Clients Say About Us</h2>
            </header>
            <ClientTestimonialsCarousel items={indianLawyersMelbourneTestimonials} />
            <GoogleReviewSummaryBadge />
          </Container>
        </section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Consultation with Bansal Lawyers"
            intro="You don't need to have it all worked out before you call. A short conversation is enough to start. Here's how it usually goes."
          />
          <ProcessSteps items={activeConsultationSteps} columns={4} />
        </Section>

        <Section tone="white" id="meet-ajay" className="geelong-meet-ajay-section">
          <ImageTextSection
            title="Meet Ajay Bansal, Principal Lawyer"
            imageSrc="/images/team/ajay-bansal-director.webp"
            imageAlt="Ajay Bansal - Director and Principal Lawyer at Bansal Lawyers"
            portraitImage
            body={
              <>
                <p>
                  <Link href="/about/ajay-bansal/">Ajay Bansal</Link> is the founder, Director and Principal Lawyer of
                  Bansal Lawyers. He has seven years of experience, and he advises on family, criminal, civil, commercial
                  and property matters. He appears in Victorian and federal courts and acts for clients across Australia.
                </p>
                <p>
                  Ajay speaks English, Hindi and Punjabi, and consults in person at the Melbourne CBD office or by phone
                  and video. In his own words, he aims to help clients make informed decisions without ambiguity or delay.
                  In practice, that means explaining the legal position clearly before asking you to choose a path.
                </p>
              </>
            }
            action={{ label: "View Ajay's profile", href: "/about/ajay-bansal/" }}
          />
        </Section>

        <Section tone="white" id="faqs">
          <Faq
            items={indianLawyersMelbourneFaqs}
            title="Frequently Asked Questions – Indian Lawyers in Melbourne"
            subtitle="Questions Indian families and business owners ask before they book."
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Speak to an Indian Lawyer in Melbourne Today"
        text={
          <p>
            If something is weighing on you, a conversation is a good first step. Call Bansal Lawyers on{" "}
            <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
            <Link href="/contact/">get in touch through the website</Link>. We assist with family, divorce, criminal,
            civil, commercial and property matters, with advice in English, Hindi and Punjabi. Whether you&apos;re looking
            for <strong>Indian lawyers in Melbourne</strong> for a separation, a charge or a business dispute, we&apos;ll
            listen first and explain your options plainly.
          </p>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Collins Street and online consultations",
          "Family, criminal, civil, commercial and property law",
        ]}
      />

      <Section tone="warm" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <span className="eyebrow">Collins Street</span>
              <h2>Our Melbourne Office</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)" }}>
                The office is at Level 8, 278 Collins Street, Melbourne VIC 3000, between Swanston and Elizabeth Streets.
                Trams on Collins Street stop nearby.
              </p>
              <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", marginTop: "1rem" }}>
                Book a consultation at our CBD office for family, divorce, criminal, civil, commercial or property
                matters, or start with a phone or video call from anywhere in Australia or India.
              </p>
              <address style={{ fontStyle: "normal", margin: "1.5rem 0", color: "var(--navy-950)", fontWeight: 600 }}>
                {businessDetails.address}
              </address>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <ButtonLink href="/contact" variant="primary">
                  Book a Consultation
                </ButtonLink>
                <ButtonLink
                  href="https://www.google.com/maps/dir/?api=1&destination=Level+8,+278+Collins+Street+Melbourne+VIC+3000"
                  variant="secondary"
                >
                  Get Directions
                </ButtonLink>
              </div>
            </div>
            <OfficeMapEmbed />
          </div>
        </Container>
      </Section>
    </div>
  );
}