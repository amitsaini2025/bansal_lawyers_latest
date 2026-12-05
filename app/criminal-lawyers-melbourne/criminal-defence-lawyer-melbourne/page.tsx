import type { Metadata } from "next";
import { CriminalDefenceLawyerMelbourneSections } from "@/components/criminal/CriminalDefenceLawyerMelbourneSections";
import { OfficeMapEmbed } from "@/components/sections/OfficeMapEmbed";
import { StructuredData } from "@/components/seo";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { CtaSection } from "@/components/sections/CtaSection";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  Faq,
  Hero,
  Section,
  TrustBar,
} from "@/components/ui";
import { criminalDefenceLawyerMelbourneFaqs } from "@/lib/criminal-defence-lawyer-melbourne-faqs";
import { createMetadata } from "@/lib/metadata";
import { createBreadcrumbSchema, createFaqSchema, createLegalServiceSchema } from "@/lib/schema";
import { businessDetails } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Criminal Defence Lawyer Melbourne CBD | Police & Court Help",
  description:
    "Facing criminal charges in Victoria? Get clear advice on police interviews, bail and court from Bansal Lawyers, Collins Street. Book a consultation.",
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
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Criminal Lawyers Melbourne", href: "/criminal-lawyers-melbourne" },
    { label: "Criminal Defence Lawyer Melbourne" },
  ];

  return (
    <>
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />
      <StructuredData data={createFaqSchema(criminalDefenceLawyerMelbourneFaqs)} />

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
        hideContent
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

      <RelatedServices currentPath="/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne" />

      <Section tone="warm" id="faqs">
        <Faq
          items={criminalDefenceLawyerMelbourneFaqs}
          title="Frequently Asked Questions"
          subtitle="Quick answers about criminal charges, police interviews, bail and court in Victoria."
          contactTitle="Need advice about a charge or court date?"
          contactButtonLabel="Book a Consultation"
          contactHref="/contact/"
        />
      </Section>
    </>
  );
}