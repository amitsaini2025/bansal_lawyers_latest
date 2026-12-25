import Link from "next/link";
import {
  AssaultLawyerMelbourneIntroParagraphs,
  BailConditionsAndInterventionOrdersSection,
  CourtProcessForAssaultSection,
  CriminalDefenceAdviceForAssaultSection,
  LegalFeesAndConsultationSection,
  PotentialConsequencesSection,
  TypesOfAssaultChargesSection,
  WhatToBringSection,
  WhatToDoIfAccusedSection,
  WhyContactBansalLawyersAssaultSection,
} from "@/components/criminal/AssaultLawyerMelbourneDocSections";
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
import { createBreadcrumbSchema, createFaqSchema, createLegalServiceSchema } from "@/lib/schema";
import { businessDetails } from "@/lib/site";

const assaultMatters = [
  "Common assault and unlawful assault charges under the Summary Offences Act 1966",
  "Assault by kicking or assault with an instrument allegations",
  "Recklessly causing injury and intentionally causing injury under the Crimes Act 1958",
  "Serious assault charges, including assault emergency worker or police officer",
  "Affray, violent disorder, and unlawful assembly allegations",
  "Self-defence, defence of another person, or mutual combat considerations",
  "Police interviews, preliminary briefs, and full hand-up briefs of evidence",
  "Responding to formal charge sheets, summonses, and bail conditions",
  "Assault charges intersecting with personal safety or family violence intervention orders",
  "Negotiating charge modifications or case discontinuance with Victoria Police prosecutors",
  "Magistrates' Court committal mentions, contest mentions, and summary hearings",
  "Plea hearings in mitigation seeking non-custodial or non-conviction outcomes where appropriate",
];

const defenceSteps = [
  "Examining the police charge sheet, narrative statement, and summary of alleged facts",
  "Advising on your right to silence and legal rights prior to any police record of interview",
  "Reviewing prosecution evidence including witness statements, CCTV footage, and triple-zero recordings",
  "Scrutinising medical reports, photographic injury records, and forensic documentation",
  "Assessing statutory defences, including lawful self-defence, accident, or lack of intent",
  "Identifying whether parallel family violence or intervention order proceedings exist",
  "Conducting case conferences with prosecution to resolve factual disputes or withdraw unsustainable charges",
  "Preparing comprehensive submissions for contested hearings or plea hearings in mitigation",
];

const assaultFaqs = [
  {
    question: "What is the difference between unlawful assault and causing injury in Victoria?",
    answer:
      "Under Victorian law, unlawful assault (often heard under the Summary Offences Act) involves the application or threat of force without lawful justification, even if no physical injury occurs. More serious offences, such as recklessly causing injury or intentionally causing injury under the Crimes Act 1958 (Vic), carry significantly higher maximum penalties and require the prosecution to prove that actual bodily or psychological harm was sustained.",
  },
  {
    question: "Should I attend a police interview for an assault allegation without legal advice?",
    answer:
      "No. Anything you say in a formal police record of interview can be used as prosecution evidence in court. You have a fundamental common law and statutory right to silence, aside from providing your name, address, and identification details. Consulting an assault lawyer prior to attending the police station helps ensure your rights are protected and prevents unintended self-incrimination.",
  },
  {
    question: "Can an assault charge impact my employment and ability to travel?",
    answer:
      "Yes. An assault conviction recorded on a National Police Certificate can have serious consequences for employment, particularly in regulated professions, security, healthcare, and education. It can also restrict overseas travel visas and affect Working with Children Checks or professional licences. The exact outcome depends on whether a conviction is formally recorded by the court.",
  },
  {
    question: "What happens if an assault charge is connected to an intervention order?",
    answer:
      "If the alleged incident involves a family member, partner, or person protected by an Intervention Order (IVO), Victoria Police may initiate both criminal assault charges and criminal breach of intervention order proceedings. These matters often run concurrently in the Magistrates' Court and require coordinated defence strategies across both criminal and family law frameworks.",
  },
  {
    question: "Can an assault charge be withdrawn or resolved without a trial?",
    answer:
      "In certain circumstances, prosecution negotiations (case conferencing) may lead to charges being withdrawn, substituted with less serious summary offences, or recommended for the Criminal Diversion Program if eligibility criteria are met. Whether this is viable depends on the strength of the evidence, witness credibility, prior criminal history, and the specific facts of the allegation.",
  },
  {
    question: "Which court hears assault cases in Melbourne?",
    answer:
      "Most assault offences, including unlawful assault and reckless injury matters, are determined summarily in the Magistrates' Court of Victoria (such as Melbourne, Moorabbin, Broadmeadows, Ringwood, or Dandenong). More serious indictable charges, such as intentionally causing serious injury, may be committed to the County Court of Victoria.",
  },
];

export function AssaultLawyerMelbournePageContent({
  turnstileSiteKey,
}: {
  turnstileSiteKey?: string | null;
}) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Criminal Lawyers Melbourne", href: "/criminal-lawyers-melbourne" },
    { label: "Assault Lawyer Melbourne" },
  ];

  return (
    <div className="assault-lawyer-melbourne-page">
      <StructuredData data={createLegalServiceSchema()} />
      <StructuredData data={createBreadcrumbSchema(breadcrumbs)} />
      <StructuredData data={createFaqSchema(assaultFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Melbourne CBD"
        title="Assault Lawyer Melbourne"
        intro={
          <div className="assault-doc-prose assault-doc-hero-intro">
            <AssaultLawyerMelbourneIntroParagraphs />
          </div>
        }
        primaryAction={{ label: "Speak With an Assault Lawyer", href: "tel:0422905860" }}
        secondaryAction={{ label: "Book a Consultation", href: "/contact/" }}
        aside={
          <HeroBookingPlaceholder defaultPracticeArea="criminal" turnstileSiteKey={turnstileSiteKey} />
        }
      />

      <TrustBar
        items={[
          "Collins Street Office & Urgent Consultations",
          "Magistrates' & County Court Representation",
          "Thorough Evidence & Witness Review",
          "Clear, Practical Defence Guidance",
        ]}
      />

      <Section tone="warm">
        <Container>
          <CriminalDefenceAdviceForAssaultSection />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <TypesOfAssaultChargesSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div className="assault-legacy-prose">
            <span className="eyebrow">Criminal Defence</span>
            <h2>Strategic Legal Support for Assault Charges in Melbourne</h2>
            <p className="assault-legacy-lead">
              Assault charges in Victoria range from summary unlawful assault matters arising from verbal
              altercations or minor physical contact to serious indictable offences involving grievous bodily
              harm. When police initiate charges, the immediate priority is to examine the allegations, evaluate
              the evidence objectively, and establish an informed defence strategy.
            </p>
            <p>
              The outcome of an assault matter can carry lasting consequences. A recorded conviction can impact
              your current employment, professional accreditation, international travel visas, and family
              relationships. Every matter depends on its unique facts, documentary records, witness credibility,
              statutory defences, and court procedures.
            </p>
            <p>
              Explore our wider criminal law practice on our main{" "}
              <Link href="/criminal-lawyers-melbourne/">Criminal Lawyers Melbourne</Link> page, or learn more
              about overall defence strategies on our{" "}
              <Link href="/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne/">
                Criminal Defence Lawyer Melbourne
              </Link>{" "}
              page.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <SectionHeader
            eyebrow="Offences We Handle"
            title="Assault & Violence-Related Matters We Assist With"
            intro="We provide criminal defence advice and court representation across a comprehensive spectrum of assault charges:"
          />
          <div className="matters-grid">
            {assaultMatters.map((item) => (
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
          <p className="assault-legacy-prose assault-legacy-prose--after-grid">
            Where violence allegations intersect with domestic relationships, specialised consideration is
            given to the{" "}
            <Link href="/criminal-lawyers-melbourne/family-violence-criminal-lawyer-melbourne/">
              Family Violence Criminal Lawyer Melbourne
            </Link>{" "}
            framework and any related intervention orders.
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <WhatToDoIfAccusedSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div className="assault-legacy-prose">
            <span className="eyebrow">Our Methodology</span>
            <h2>How We Prepare an Assault Defence</h2>
            <p className="assault-legacy-lead">
              Assault matters require rigorous factual examination. A successful defence often turns on
              establishing what truly transpired, examining whether self-defence applies, or demonstrating
              evidentiary gaps in the prosecution brief:
            </p>
            <ul className="points-list assault-doc-list-tight">
              {defenceSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              If police have contacted you for questioning, our{" "}
              <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
                Police Interview Lawyer Melbourne
              </Link>{" "}
              service offers crucial guidance before you participate in any interview. When your matter proceeds
              to a hearing, our{" "}
              <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">
                Court Representation Lawyer Melbourne
              </Link>{" "}
              practice ensures strong advocacy before the magistrate or judge.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <CourtProcessForAssaultSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <div className="assault-legacy-prose">
            <span className="eyebrow">Practical Assessment</span>
            <h2>Understanding the Legal Process and Court Expectations</h2>
            <p className="assault-legacy-lead">
              When facing assault allegations in Victoria, taking decisive, measured action is essential. Whether
              the appropriate pathway is entering a plea of not guilty to contest the allegations, negotiating
              summary resolution of charges, or preparing structured plea materials in mitigation, careful
              preparation makes an immense difference.
            </p>
            <p>
              We assist you in gathering character references, medical evidence, counselling reports, and
              factual witness statements where relevant. Every step is undertaken with clear communication so
              you understand your court obligations, bail conditions, and realistic legal options.
            </p>
            <p>
              To discuss your matter confidentially with our team, get in touch through our{" "}
              <Link href="/contact/">Contact Bansal Lawyers</Link> page.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <BailConditionsAndInterventionOrdersSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <PotentialConsequencesSection />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <WhatToBringSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <LegalFeesAndConsultationSection />
        </Container>
      </Section>

      <Section tone="warm">
        <Container>
          <WhyContactBansalLawyersAssaultSection />
        </Container>
      </Section>

      <CtaSection
        id="speak-with-assault-lawyer"
        title="Speak With an Assault Lawyer in Melbourne"
        text={
          <>
            <p>
              Charged with assault, or asked to attend a police interview? Call us before you answer questions
              about the allegation. Our assault lawyers in Melbourne will explain the charge and your options in
              English, Hindi or Punjabi, without jargon.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              You can speak to us by phone, secure video or at our Melbourne CBD office. Bring your charge sheet,
              intervention order or any police paperwork you have.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a> to arrange a consultation with an
              assault lawyer. The sooner you ask, the more options you usually have.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact/" }}
        secondaryAction={{ label: `Call ${businessDetails.phone}`, href: businessDetails.phoneTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Melbourne CBD",
          "Assault charges, police interviews & court defence",
        ]}
      />

      <Section tone="white" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <h2>Our Melbourne Office</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)", marginTop: "1rem" }}>
                Level 8, 278 Collins Street, Melbourne VIC 3000, between Swanston and Elizabeth Streets. Trams on
                Collins Street stop nearby.
              </p>
              <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", marginTop: "1rem" }}>
                Many clients start by phone or secure video. When you&apos;d like to meet in person, book a
                consultation at our CBD office to talk through an assault charge, police interview or court date.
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

      <RelatedServices
        currentPath="/criminal-lawyers-melbourne/assault-lawyer-melbourne"
        heading="Related Criminal Law Services"
        moreHeading="More in Criminal Lawyers Melbourne"
        showPracticeEyebrow={false}
        wide
      />

      <Section tone="white" id="faqs">
        <Faq
          items={assaultFaqs}
          title="Frequently Asked Questions About Assault Charges in Melbourne"
        />
      </Section>
    </div>
  );
}