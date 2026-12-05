import type { Metadata } from "next";
import Link from "next/link";
import { CriminalDefenceLawyerMelbourneSections } from "@/components/criminal/CriminalDefenceLawyerMelbourneSections";
import { ClientTestimonialsCarousel } from "@/components/sections/ClientTestimonialsCarousel";
import { GoogleReviewSummaryBadge } from "@/components/sections/GoogleReviewSummaryBadge";
import { OfficeMapEmbed } from "@/components/sections/OfficeMapEmbed";
import { StructuredData } from "@/components/seo";
import { CtaSection } from "@/components/sections/CtaSection";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  Hero,
  HeroBookingPlaceholder,
  Section,
  TrustBar,
} from "@/components/ui";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { criminalLawyersMelbourneTestimonials } from "@/lib/criminal-lawyers-melbourne-testimonials";
import { createMetadata } from "@/lib/metadata";
import {
  CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_DESCRIPTION,
  CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_TITLE,
  createCriminalDefenceLawyerMelbournePageGraphSchema,
} from "@/lib/schema";
import { businessDetails } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_TITLE,
  description: CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_DESCRIPTION,
  path: "/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne",
  keywords: [
    "Criminal Defence Lawyer Melbourne",
    "Criminal Defence Lawyers Melbourne",
    "Criminal Lawyer Melbourne CBD",
    "Police Interview Lawyer Melbourne",
    "Bail Lawyer Melbourne",
    "Criminal Legal Advice Melbourne",
  ],
});

export default function CriminalDefenceLawyerMelbournePage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Criminal Lawyers Melbourne", href: "/criminal-lawyers-melbourne" },
    { label: "Criminal Defence Lawyer Melbourne" },
  ];

  return (
    <div className="criminal-defence-lawyer-melbourne-page">
      <StructuredData data={createCriminalDefenceLawyerMelbournePageGraphSchema()} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Melbourne CBD"
        title="Criminal Defence Lawyer Melbourne"
        intro={
          <>
            <p>
              Facing criminal charges in Victoria? The decisions you make in the first few days—from police
              interviews to your first court date—often shape what happens next.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Bansal Lawyers helps with police interviews, bail, charge sheets and court representation in the
              Magistrates&apos; Court and beyond. We explain your options in plain English and confirm the consultation
              fee before any work starts.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Meet us at {businessDetails.address}, or speak by phone or video. If we cannot help with your type of
              charge, we will tell you straight away.
            </p>
          </>
        }
        primaryAction={{ label: "Book a Consultation", href: "/contact/" }}
        secondaryAction={{ label: `Call ${businessDetails.phone}`, href: businessDetails.phoneTel }}
        aside={
          <HeroBookingPlaceholder
            defaultPracticeArea="criminal"
            turnstileSiteKey={turnstileSiteKey}
          />
        }
      />

      <TrustBar
        items={[
          "Collins Street Office & Urgent Advice",
          "Police Interviews, Bail & Court Dates",
          "Magistrates' Court Representation Across Victoria",
          "English, Hindi, Punjabi & Arabic Support",
        ]}
      />

      <CriminalDefenceLawyerMelbourneSections />

      <section
        className="client-testimonials-section client-testimonials-section--corner-badge"
        id="client-reviews"
      >
        <Container>
          <header className="client-testimonials-section__header">
            <h2>What Our Clients Say About Us</h2>
          </header>
          <ClientTestimonialsCarousel items={criminalLawyersMelbourneTestimonials} />
          <GoogleReviewSummaryBadge />
          <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <Link href="/criminal-lawyers-melbourne/">Criminal lawyers in Melbourne</Link>
          </p>
        </Container>
      </section>

      <Section tone="white" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <h2>Our Melbourne Office</h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: "1.7",
                  color: "var(--ink)",
                  marginTop: "1rem",
                }}
              >
                The office is at {businessDetails.address}, between Swanston and Elizabeth Streets. Trams on Collins
                Street stop nearby.
              </p>
              <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", marginTop: "1rem" }}>
                Book a consultation to talk through a criminal charge, police interview, bail application or upcoming
                court date.
              </p>
              <address
                style={{
                  fontStyle: "normal",
                  margin: "1.5rem 0",
                  color: "var(--navy-950)",
                  fontWeight: 600,
                }}
              >
                {businessDetails.address}
              </address>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <ButtonLink href="/contact/" variant="primary">
                  Book a Consultation
                </ButtonLink>
                <ButtonLink
                  href="https://www.google.com/maps/search/?api=1&query=Level+8,+278+Collins+Street+Melbourne+VIC+3000"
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

      <CtaSection
        id="speak-with-lawyer"
        title="Speak with a Criminal Defence Lawyer in Melbourne"
        text={
          <>
            <p>
              If you&apos;d like to talk to a <strong>criminal defence lawyer in Melbourne</strong> about a charge, a
              summons, a police interview or bail, get in touch. We&apos;ll listen, look at your paperwork and explain
              your options. Contact us before your court date if you can. When you book, we confirm the consultation fee
              before any work starts, and later costs depend on the matter.
            </p>
            <p className="cta-section__contact">
              <strong>{businessDetails.name}</strong>
              <br />
              {businessDetails.address}
              <br />
              Phone:{" "}
              <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a>
              <br />
              Mobile: <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>
              <br />
              Email: <a href={`mailto:${businessDetails.email}`}>{businessDetails.email}</a>
              <br />
              Hours: Mon–Fri, 9:30 AM–6 PM
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact/" }}
        secondaryAction={{
          label: `Call ${businessDetails.phone}`,
          href: businessDetails.phoneTel,
        }}
        phone="1300 226 725"
        phoneLabel="Call the office"
        badges={[
          "Police interviews & bail",
          "Collins Street and online consultations",
          "Magistrates' Court matters across Victoria",
        ]}
      />
    </div>
  );
}