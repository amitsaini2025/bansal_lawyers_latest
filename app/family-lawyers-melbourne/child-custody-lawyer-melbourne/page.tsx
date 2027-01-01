import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OfficeMapEmbed } from "@/components/sections/OfficeMapEmbed";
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
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createLegalServiceSchema,
} from "@/lib/schema";
import { businessDetails } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Child Custody Lawyer Melbourne | Parenting Orders & Family Law Advice",
  description:
    "Bansal Lawyers assists with child custody, parenting arrangements, parenting orders, consent orders, family violence concerns and family law matters in Melbourne.",
  path: "/family-lawyers-melbourne/child-custody-lawyer-melbourne",
  keywords: [
    "Child Custody Lawyer Melbourne",
    "Child Custody Lawyers Melbourne",
    "Parenting Arrangement Lawyer Melbourne",
    "Parenting Orders Lawyer Melbourne",
    "Family Lawyer Melbourne",
    "Child Parenting Lawyer Melbourne",
    "Child Access Lawyer Melbourne",
  ],
});

const parentingMatters = [
  "Child custody matters",
  "Parenting arrangements",
  "Parenting orders",
  "Consent orders for children",
  "Child living arrangements",
  "Time spent with each parent",
  "Communication arrangements",
  "Schooling and medical decision concerns",
  "Relocation and travel concerns",
  "Family violence-related parenting issues",
  "Urgent parenting matters",
  "Court-related parenting disputes",
];

const parentingArrangementItems = [
  "Where the child lives",
  "Time with each parent",
  "Weekend and holiday arrangements",
  "School pick-up and drop-off",
  "Phone or video contact",
  "Birthdays and special occasions",
  "Medical and schooling decisions",
  "Travel within Australia or overseas",
];

const safetyConcernsList = [
  "Where the child lives",
  "Supervised time with a parent",
  "Changeover arrangements",
  "Communication between parents",
  "Court orders",
  "Urgent applications",
  "Intervention order conditions",
];

const whyChoosePoints = [
  "Clear advice about parenting options",
  "Support with parenting arrangements and consent orders",
  "Guidance on child-focused legal issues",
  "Assistance with family violence-related parenting concerns",
  "Careful handling of sensitive family matters",
  "Practical advice before negotiation or court steps",
  "Support with urgent parenting concerns where required",
];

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
] as const;

const custodyFaqs = [
  {
    question: "Can Bansal Lawyers help with child custody matters?",
    answer:
      "Yes. Bansal Lawyers assists with child custody matters, parenting arrangements, parenting orders, consent orders, and related family law advice.",
  },
  {
    question:
      "What is the difference between parenting arrangements and parenting orders?",
    answer:
      "Parenting arrangements may be informal or agreed between parents. Parenting orders are formal court orders that set out arrangements for children.",
  },
  {
    question: "Can parenting arrangements be formalised?",
    answer:
      "Yes. If both parents agree, parenting arrangements may be formalised through consent orders, depending on the situation.",
  },
  {
    question:
      "Can you help if the other parent is not allowing me to see my child?",
    answer:
      "Yes. We can review your situation and advise on possible legal steps, including negotiation, mediation, consent orders, or court-related options where required.",
  },
  {
    question: "What if there are family violence concerns?",
    answer:
      "If there are family violence or safety concerns, legal advice should be taken early. These issues may affect parenting arrangements, changeovers, supervision, and court orders.",
  },
  {
    question: "Can you help with relocation or travel issues?",
    answer:
      "Yes. We assist with parenting matters involving relocation, travel consent, passport concerns, and long-distance parenting arrangements.",
  },
];

export default function ChildCustodyLawyerMelbournePage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    {
      label: "Family Lawyers Melbourne",
      href: "/family-lawyers-melbourne",
    },
    { label: "Child Custody Lawyer Melbourne" },
  ];

  return (
    <div className="child-custody-lawyer-melbourne-page">
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />
      <StructuredData data={createFaqSchema(custodyFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      {/* 1. Hero Section: Child Custody Lawyer Melbourne [H1] */}
      <Hero
        eyebrow="Bansal Lawyers · Melbourne CBD"
        title="Child Custody Lawyer Melbourne"
        intro={
          <>
            <p>
              Child custody and parenting matters can be difficult for parents
              and children. When parents separate, important decisions may need to
              be made about where the children live, how much time they spend
              with each parent, schooling, health care, communication, travel, and
              daily care.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Bansal Lawyers assists clients with child custody, parenting
              arrangements, parenting orders, consent orders, and related family
              law matters in Melbourne. We help parents understand their options
              and take practical steps based on the child’s best interests. As
              experienced{" "}
              <Link
                href="/family-lawyers-melbourne/"
                style={{ color: "var(--brand-blue-light)", textDecoration: "underline" }}
              >
                Family Lawyers Melbourne
              </Link>
              , we provide constructive legal representation during separation.
            </p>
          </>
        }
        primaryAction={{
          label: "Speak With a Child Custody Lawyer",
          href: "tel:0422905860",
        }}
        secondaryAction={{
          label: "Book a Consultation",
          href: "/contact/",
        }}
        aside={
          <HeroBookingPlaceholder defaultPracticeArea="family" turnstileSiteKey={turnstileSiteKey} />
        }
      />

      <TrustBar
        items={[
          "Collins Street Office & Remote Consultations",
          "Child-Focused Best Interests Representation",
          "Parenting Plans & Consent Orders Filing",
          "Urgent Recovery Orders & Family Violence Advocacy",
        ]}
      />

      {/* 2. Legal Advice for Parenting Matters [H2] */}
      <Section tone="white" id="legal-advice">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Strategic Parenting Guidance</span>
            <h2>Legal Advice for Parenting Matters</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Parenting matters are sensitive and should be handled carefully.
              Some parents can reach agreement through discussion or mediation.
              Others may need formal consent orders or court-related steps when
              agreement is not possible.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--navy-950)", fontWeight: 600, marginTop: "1.5rem" }}>
              Before making decisions, it is important to understand:
            </p>
            <ul className="points-list">
              <li>What parenting arrangements are suitable for the child</li>
              <li>Whether both parents can reach an agreement</li>
              <li>Whether consent orders may be needed</li>
              <li>Whether mediation or family dispute resolution is required</li>
              <li>Whether there are safety or family violence concerns</li>
              <li>What documents or evidence may be relevant</li>
              <li>Whether urgent parenting orders are needed</li>
            </ul>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "1.25rem" }}>
              Bansal Lawyers can review your situation and explain the available
              options in clear language.
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. Child Custody and Parenting Matters We Assist With [H2] */}
      <Section tone="warm" id="matters">
        <Container>
          <SectionHeader
            eyebrow="Comprehensive Practice"
            title="Child Custody and Parenting Matters We Assist With"
            intro="Bansal Lawyers can assist with:"
          />
          <div className="matters-grid">
            {parentingMatters.map((matter) => (
              <div key={matter} className="matter-item">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{matter}</span>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: "2rem", color: "var(--navy-950)", fontWeight: 600 }}>
            Each parenting matter should be reviewed based on the child&apos;s
            needs, family situation, safety concerns, and practical arrangements.
          </p>
        </Container>
      </Section>

      {/* 4. Parenting Arrangements After Separation [H2] */}
      <Section tone="white" id="parenting-arrangements">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Practical Frameworks</span>
            <h2>Parenting Arrangements After Separation</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              After separation, parents may need to decide how children will
              spend time with each parent and how major decisions will be made.
              These arrangements should be clear and workable.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--navy-950)", fontWeight: 600, marginTop: "1.5rem" }}>
              Parenting arrangements may cover:
            </p>
            <ul className="points-list">
              {parentingArrangementItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "1.25rem" }}>
              Clear parenting arrangements can help reduce conflict and
              confusion for both parents and children. When finalising separation
              formalities, our{" "}
              <Link
                href="/family-lawyers-melbourne/divorce-lawyer-melbourne/"
                style={{ color: "var(--brand-blue)", fontWeight: 600, textDecoration: "underline" }}
              >
                Divorce Lawyer Melbourne
              </Link>{" "}
              can assist with divorce applications, while our{" "}
              <Link
                href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/"
                style={{ color: "var(--brand-blue)", fontWeight: 600, textDecoration: "underline" }}
              >
                Property Settlement Lawyer Melbourne
              </Link>{" "}
              handles the division of family assets.
            </p>
          </div>
        </Container>
      </Section>

      {/* 5. Parenting Orders and Consent Orders [H2] */}
      <Section tone="warm" id="consent-orders">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Formalising Agreements</span>
            <h2>Parenting Orders and Consent Orders</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              If parents reach agreement, the agreement can sometimes be
              formalised through consent orders. This can provide clearer
              structure and reduce the risk of future disputes.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              If parents cannot agree, parenting orders may need to be
              considered through the court process. Our dedicated{" "}
              <Link
                href="/family-lawyers-melbourne/consent-orders-lawyer-melbourne/"
                style={{ color: "var(--brand-blue)", fontWeight: 600, textDecoration: "underline" }}
              >
                Consent Orders Lawyer Melbourne
              </Link>{" "}
              prepares legally enforceable documents filed directly with the
              court.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              Bansal Lawyers assists with parenting order advice, consent orders,
              document preparation, negotiation support, and court-related
              parenting matters where required.
            </p>
          </div>
        </Container>
      </Section>

      {/* 6. Family Violence and Safety Concerns [H2] */}
      <Section tone="white" id="family-violence">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Safety & Protection</span>
            <h2>Family Violence and Safety Concerns</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Some parenting matters involve family violence, intervention
              orders, safety concerns, police involvement, or concerns about the
              child&apos;s wellbeing. These matters need careful and prompt legal
              advice.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              For urgent intervention order representation and protective
              conditions, our{" "}
              <Link
                href="/family-lawyers-melbourne/family-violence-lawyer-melbourne/"
                style={{ color: "var(--brand-blue)", fontWeight: 600, textDecoration: "underline" }}
              >
                Family Violence Lawyer Melbourne
              </Link>{" "}
              provides immediate counsel.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--navy-950)", fontWeight: 600, marginTop: "1.5rem" }}>
              Safety concerns may affect:
            </p>
            <ul className="points-list">
              {safetyConcernsList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "1.25rem" }}>
              If there are safety concerns, it is important to get advice before
              agreeing to any parenting arrangement.
            </p>
          </div>
        </Container>
      </Section>

      {/* 7. Relocation and Travel Issues [H2] */}
      <Section tone="warm" id="relocation">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Interstate & International Movement</span>
            <h2>Relocation and Travel Issues</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Parenting disputes may also involve relocation or travel. One
              parent may want to move to another city, state, or country with the
              child. These matters can be complex because they affect the
              child’s routine, schooling, family relationships, and time with
              each parent.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "0.75rem" }}>
              Bansal Lawyers assists with relocation concerns, travel consent
              issues, passport-related concerns, and parenting arrangements
              involving distance between parents.
            </p>
          </div>
        </Container>
      </Section>

      {/* 8. Why Choose Bansal Lawyers for Child Custody Matters? [H2] */}
      <Section tone="white" id="why-choose">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Dedicated Advocates</span>
            <h2>Why Choose Bansal Lawyers for Child Custody Matters?</h2>
            <p style={{ fontSize: "1.12rem", lineHeight: "1.75", color: "var(--ink)", marginTop: "1rem" }}>
              Child custody matters need practical advice, careful preparation,
              and a focus on the child&apos;s needs. The right approach depends on
              the facts, the level of agreement between parents, and any safety
              concerns.
            </p>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--navy-950)", fontWeight: 600, marginTop: "1.5rem" }}>
              Our approach includes:
            </p>
            <ul className="points-list">
              {whyChoosePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p style={{ fontSize: "1.05rem", lineHeight: "1.75", color: "var(--ink-secondary)", marginTop: "1.25rem" }}>
              We help clients understand the process and make informed decisions
              during a difficult time.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="our-team">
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

      {/* 9. Speak With a Child Custody Lawyer in Melbourne [H2] */}
      <CtaSection
        title="Speak With a Child Custody Lawyer in Melbourne"
        text="If you are separating, dealing with parenting issues, concerned about your child’s living arrangements, or need help with parenting orders, Bansal Lawyers can help you understand your next step. When you book, we confirm the consultation fee before any work starts, and later costs depend on the matter."
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{
          label: "Speak With Our Parenting Team",
          href: "tel:0422905860",
        }}
        phone="1300 226 725"
        phoneLabel="Direct Family Solicitor"
        badges={["Child-focused parenting arrangements", "Consent orders & mediation guidance", "Melbourne CBD & virtual consultations"]}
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
                <ButtonLink href="/contact/" variant="primary">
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

      {/* Topic Cluster Quick Links */}
      <Section tone="warm" id="related-services">
        <Container>
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <span className="eyebrow">Practice Network</span>
            <h2 style={{ marginBottom: "1.5rem" }}>
              Related Family Law Services
            </h2>
            <div className="practice-areas-grid">
              <Link
                href="/family-lawyers-melbourne/"
                className="practice-card"
                style={{ textDecoration: "none" }}
              >
                <h3>Family Lawyers Melbourne</h3>
                <p>
                  Comprehensive family law advice for parenting, property,
                  divorce, and safety matters.
                </p>
              </Link>
              <Link
                href="/family-lawyers-melbourne/divorce-lawyer-melbourne/"
                className="practice-card"
                style={{ textDecoration: "none" }}
              >
                <h3>Divorce Lawyer Melbourne</h3>
                <p>
                  Sole and joint divorce applications, marriage dissolution, and
                  post-separation planning.
                </p>
              </Link>
              <Link
                href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/"
                className="practice-card"
                style={{ textDecoration: "none" }}
              >
                <h3>Property Settlement Lawyer Melbourne</h3>
                <p>
                  Division of matrimonial assets, real estate, superannuation,
                  and liabilities.
                </p>
              </Link>
              <Link
                href="/family-lawyers-melbourne/consent-orders-lawyer-melbourne/"
                className="practice-card"
                style={{ textDecoration: "none" }}
              >
                <h3>Consent Orders Lawyer Melbourne</h3>
                <p>
                  Legally binding court consent orders for parenting and
                  financial agreements without trial.
                </p>
              </Link>
              <Link
                href="/family-lawyers-melbourne/family-violence-lawyer-melbourne/"
                className="practice-card"
                style={{ textDecoration: "none" }}
              >
                <h3>Family Violence Lawyer Melbourne</h3>
                <p>
                  Intervention orders (IVO), safety conditions, and protective
                  parenting representation.
                </p>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Frequently Asked Questions [H2] */}
      <Section tone="white" id="faqs">
        <Faq items={custodyFaqs} />
      </Section>
    </div>
  );
}
