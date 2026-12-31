import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/seo";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  CtaSection,
  Faq,
  Hero,
  HeroBookingPlaceholder,
  Section,
  SectionHeader,
  TrustBar,
} from "@/components/ui";
import { OfficeMapEmbed } from "@/components/sections/OfficeMapEmbed";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";
import { createBreadcrumbSchema, createFaqSchema, createLegalServiceSchema } from "@/lib/schema";
import { businessDetails } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contract Dispute Lawyer Melbourne | Breach of Contract Lawyer | Bansal Lawyers",
  description:
    "Bansal Lawyers provides legal assistance with contract disputes, breach of agreement matters, unpaid obligations, legal notices, settlement negotiations and court proceedings in Melbourne. Contact our team for legal guidance.",
  path: "/civil-lawyers-melbourne/contract-dispute-lawyer-melbourne",
  keywords: [
    "Contract Dispute Lawyer Melbourne",
    "Contract Dispute Lawyers Melbourne",
    "Civil Lawyers Melbourne",
    "Breach of Contract Lawyer Melbourne",
    "Agreement Dispute Lawyer Melbourne",
    "Civil Litigation Lawyer Melbourne",
  ],
});

const lawyers = [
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
    image: "/images/team/michael-saleh-solicitor.webp",
    alt: "Michael Saleh - Solicitor at Bansal Lawyers Melbourne",
  },
];

const contractDisputeMatters = [
  "Alleged breaches of commercial contracts and service agreements",
  "Failure to perform work or supply goods to agreed specifications",
  "Non-payment, disputed progress payments, and withholding of funds",
  "Disputes concerning verbal agreements and implied contractual terms",
  "Interpretation of ambiguous contract clauses, warranties, and conditions",
  "Contested contract terminations, repudiation, and notice periods",
  "Claims regarding limitation of liability, indemnities, and exclusion clauses",
  "Contractor, consultant, and subcontractor performance disputes",
  "Vendor, supplier, and customer contractual disagreements",
  "Drafting and responding to formal breach of contract notices",
  "Negotiating Deeds of Settlement and Release out of court",
  "Filing and defending contract claims in Victorian courts and VCAT",
];

const contractDisputeAspects = [
  "Examining the written contract, schedules, variations, and email trails",
  "Establishing whether terms are legally binding, enforceable, or ambiguous",
  "Identifying whether a repudiatory or fundamental breach has occurred",
  "Assessing valid termination rights versus unlawful termination risks",
  "Calculating direct contractual loss, consequential damages, and mitigation efforts",
  "Drafting precise notices of default, remedy notices, and letters of demand",
  "Structuring confidential settlement conferences and commercial negotiations",
  "Preparing pleadings, affidavits, and court documents if litigation is unavoidable",
];

const contractDisputeFaqs = [
  {
    question: "What constitutes a breach of contract under Victorian law?",
    answer:
      "A breach of contract occurs when a party fails or refuses to perform one or more obligations without lawful excuse. This can include non-payment, delivering defective goods or services, missing contractual milestones, or attempting to terminate without adhering to agreed notice terms. Breaches are categorized as minor warranties or substantial breaches of essential conditions that may give rise to termination rights.",
  },
  {
    question: "Are verbal agreements legally binding in Victoria?",
    answer:
      "Yes, verbal agreements can be legally binding in Victoria provided the essential elements of a contract exist: an offer, acceptance, consideration, and an intention to create legal relations. However, verbal agreements are significantly harder to prove. Courts examine contemporaneous emails, text messages, bank transfers, invoices, and the conduct of the parties to reconstruct the terms agreed upon.",
  },
  {
    question: "Why is it important to seek advice before issuing a breach notice?",
    answer:
      "Issuing a breach notice incorrectly or terminating a contract without valid legal grounds can constitute 'repudiation' of the contract. This can inadvertently expose you to substantial damages claims from the other party. Independent legal advice ensures that any notice strictly complies with the contract's dispute mechanisms, cure periods, and formal service requirements.",
  },
  {
    question: "Can contract disputes be resolved without going to court?",
    answer:
      "Yes. Most contract disputes are resolved through informal discussions, formal solicitor correspondence, or structured mediation. Many modern contracts contain dispute resolution clauses that mandate negotiation or mediation prior to commencing litigation. Resolving matters via a formal Deed of Settlement saves substantial legal costs, management time, and business disruption.",
  },
  {
    question: "What remedies are available for breach of contract?",
    answer:
      "The primary remedy in civil contract disputes is compensatory damages, designed to place the innocent party in the position they would have occupied had the contract been properly performed. In certain specific circumstances, courts or tribunals may order specific performance, restitution, injunctions, or rescission of the agreement.",
  },
  {
    question: "How long do I have to bring a breach of contract claim in Victoria?",
    answer:
      "Under the Limitation of Actions Act 1958 (Vic), the statutory limitation period for bringing a breach of contract action is generally six years from the date the breach occurred. However, contractual dispute clauses often impose much shorter notification deadlines, so early advice is critical.",
  },
];

export default function ContractDisputeLawyerMelbournePage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Civil Lawyers Melbourne", href: "/civil-lawyers-melbourne" },
    { label: "Contract Dispute Lawyer Melbourne" },
  ];

  return (
    <div className="contract-dispute-lawyer-melbourne-page">
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />
      <StructuredData data={createFaqSchema(contractDisputeFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Melbourne CBD"
        title="Contract Dispute Lawyer Melbourne"
        intro={
          <>
            <p>
              When an agreement breaks down or obligations are not met, clear legal advice is vital
              to protect your commercial interests and enforce your rights.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Bansal Lawyers provides practical legal advice on breach of contract matters, contested
              agreements, legal notices, dispute negotiation, and civil litigation across Melbourne.
            </p>
          </>
        }
        primaryAction={{ label: "Speak With a Contract Dispute Lawyer", href: businessDetails.phoneTel }}
        secondaryAction={{ label: "Book a Consultation", href: "/contact/" }}
        aside={
          <HeroBookingPlaceholder defaultPracticeArea="civil" turnstileSiteKey={turnstileSiteKey} />
        }
      />

      <TrustBar
        items={[
          "Collins Street Office & Remote Advice",
          "Thorough Contract & Evidence Audits",
          "Pragmatic Commercial Negotiation",
          "VCAT & Victorian Court Representation",
        ]}
      />

      <Section tone="white" id="breach-of-contract-advice">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Breach of Contract Advice</span>
            <h2>Resolving Commercial and Private Contract Disputes</h2>
            <p style={{ fontSize: "1.08rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Contracts form the foundation of commercial trade, professional services, property deals,
              and private agreements. However, disagreements often arise when expectations diverge,
              deliverables fail to meet standards, invoices are unpaid, or ambiguous terms lead to
              conflicting interpretations.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              Whether dealing with a formal written deed, purchase terms, or an informal verbal arrangement,
              taking strategic steps early is essential. At Bansal Lawyers, we review the documentation,
              audit the surrounding communications, and provide frank advice on the strengths, weaknesses,
              and financial risks of your legal position.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              For general dispute advice, visit our main{" "}
              <Link href="/civil-lawyers-melbourne/">Civil Lawyers Melbourne</Link> and{" "}
              <Link href="/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/">
                Civil Dispute Lawyer Melbourne
              </Link>{" "}
              pages. For broader business documentation, see our dedicated{" "}
              <Link href="/commercial-lawyers-melbourne/">Commercial Lawyers Melbourne</Link> practice.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="contract-disputes">
        <Container>
          <SectionHeader
            eyebrow="Contractual Matters"
            title="Contract Disputes We Assist With"
            intro="We assist businesses, professionals, and individuals with a wide spectrum of contractual disagreements:"
          />
          <div className="matters-grid">
            {contractDisputeMatters.map((item) => (
              <div key={item} className="matter-item">
                <svg className="matter-item__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p style={{ maxWidth: "52rem", margin: "2rem auto 0", lineHeight: "1.75", color: "var(--ink-secondary)" }}>
            Every contractual matter is evaluated on its specific facts, supporting documents, relevant
            contractual clauses, and individual commercial objectives.
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Strategic Review</span>
            <h2>Key Elements in Resolving Contractual Disputes</h2>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              An effective response to a contract dispute requires careful forensic review of the agreement
              and party conduct. We focus on:
            </p>
            <ul className="points-list" style={{ marginTop: "1rem" }}>
              {contractDisputeAspects.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "1.25rem" }}>
              Before issuing formal demands, consult our{" "}
              <Link href="/civil-lawyers-melbourne/legal-notice-lawyer-melbourne/">
                Legal Notice Lawyer Melbourne
              </Link>{" "}
              guidance to ensure compliance with contractual notice requirements. If formal proceedings are
              unavoidable, our{" "}
              <Link href="/civil-lawyers-melbourne/court-document-preparation-lawyer-melbourne/">
                Court Document Preparation Lawyer Melbourne
              </Link>{" "}
              team ensures pleadings and affidavits are drafted to high court standards.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Practical Assessment</span>
            <h2>Why Legal Advice Matters Before Taking Action</h2>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Rushing to terminate a contract, withholding payments without a clear legal right, or sending
              an unsupported letter of demand can escalate a solvable problem into a costly counter-claim.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              We assist clients in determining whether a breach warrants immediate termination or whether a
              structured commercial negotiation or mediation is more advantageous. When a settlement is
              reached, we draft airtight settlement agreements that prevent future legal exposure.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              To discuss your agreement or dispute with our legal team, visit our{" "}
              <Link href="/contact/">Contact Bansal Lawyers</Link> page to book an appointment.
            </p>
          </div>
        </Container>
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
              Experienced Melbourne legal professionals committed to clear communication, thorough preparation,
              and practical advice.
            </p>
          </div>
          <div className="team-clean-grid">
            {lawyers.map((member) => (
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
                    sizes="(max-width: 580px) 100vw, 420px"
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
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </a>
                    <Link
                      href={member.profileHref}
                      className="team-clean-card__icon-link"
                      aria-label={`View ${member.name}'s profile`}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection
        id="speak-with-us"
        title="Speak With a Contract Dispute Lawyer in Melbourne"
        text={
          <>
            <p>
              If you&apos;re dealing with a broken agreement, an unpaid invoice or a contract you want to get out
              of, and you&apos;re not sure where to start, call us. Tell us what&apos;s happened and we&apos;ll explain your
              options in English, Hindi or Punjabi, without jargon.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              You can speak to us by phone, secure video or at our Melbourne CBD office, and business partners
              or family in India can join too.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a> to arrange a consultation. Bring
              your contract, invoices and any emails or messages about the dispute. Time limits apply, so the
              sooner you ask, the more options you usually have.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.phone}`, href: businessDetails.phoneTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Melbourne",
          "Contract disputes, notices & civil litigation",
        ]}
      />

      <Section tone="white" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <h2>Our Melbourne Office</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)", marginTop: "1rem" }}>
                The office is at Level 8, 278 Collins Street, Melbourne VIC 3000, between Swanston and Elizabeth
                Streets. Trams on Collins Street stop nearby.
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

      <RelatedServices currentPath="/civil-lawyers-melbourne/contract-dispute-lawyer-melbourne" />

      <Section tone="warm" id="faqs">
        <Faq items={contractDisputeFaqs} />
      </Section>
    </div>
  );
}