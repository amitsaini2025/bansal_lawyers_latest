import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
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
import { indianLawyersSheppartonFaqs } from "@/lib/indian-lawyers-shepparton-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createMetadata } from "@/lib/metadata";
import {
  createIndianLawyersSheppartonPageGraphSchema,
  INDIAN_LAWYERS_SHEPPARTON_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_SHEPPARTON_PAGE_TITLE,
} from "@/lib/schema";
import { businessDetails, officeHoursDescription } from "@/lib/site";
import type { ProcessItem } from "@/types/content";

const proseLead = {
  fontSize: "1.08rem",
  lineHeight: "1.75",
  color: "var(--ink)",
  marginTop: "1rem",
} as const;

const proseBody = {
  fontSize: "1.05rem",
  lineHeight: "1.75",
  color: "var(--ink-secondary)",
  marginTop: "0.75rem",
} as const;

const sheppartonCourtVenues = [
  {
    eyebrow: "Most local matters",
    title: "Shepparton Magistrates' Court",
    description:
      "The Shepparton Magistrates' Court hears criminal charges, bail applications, traffic offences, civil money claims up to $100,000, and family violence and personal safety intervention orders. The court has a specialist family violence court division.",
  },
  {
    eyebrow: "Appeals & serious crime",
    title: "County Court",
    description:
      "Sits in Shepparton for some hearings and hears appeals from the Magistrates' Court.",
  },
  {
    eyebrow: "Tribunal",
    title: "VCAT",
    description: "Hears certain civil disputes depending on the type of matter and amount in dispute.",
  },
  {
    eyebrow: "Family & divorce",
    title: "Federal Circuit and Family Court of Australia",
    description:
      "Deals with divorce, parenting and property. It sits in Shepparton on a visiting basis only, and applications must be lodged online.",
  },
] as const;

const indiaAustraliaSituations: {
  eyebrow: string;
  title: string;
  description: ReactNode;
}[] = [
  {
    eyebrow: "Marriage",
    title: "You married in India",
    description:
      "You can generally still apply for divorce in Australia if the marriage is recognised here and you meet the residency test.",
  },
  {
    eyebrow: "Overseas divorce",
    title: "You already divorced in India",
    description:
      "Australia recognises an overseas divorce in some situations, but not automatically, so check before you assume you're free to remarry or that property is settled.",
  },
  {
    eyebrow: "Property overseas",
    title: "You own land, a flat or a business interest in India",
    description:
      "An Australian court can take overseas assets into account in a property settlement, but an Australian order doesn't automatically change title records in India.",
  },
  {
    eyebrow: "Wills & documents",
    title: "You hold assets in both countries",
    description: (
      <>
        One will may not be enough, and a relative in India may need a{" "}
        <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
          power of attorney for use in India
        </Link>{" "}
        to sell or manage property for you.
      </>
    ),
  },
];

const civilDisputeSteps: ProcessItem[] = [
  {
    title: "Gather your records",
    description: "Gather the contract, invoices, bank records and messages.",
  },
  {
    title: "Letter of demand",
    description: "Send a letter of demand stating what is owed and by when.",
  },
  {
    title: "Negotiation or mediation",
    description:
      "Try negotiation or mediation. Victorian courts expect parties to make reasonable efforts to resolve a dispute, and the Civil Procedure Act 2010 requires parties to use reasonable endeavours to resolve it once proceedings start.",
  },
  {
    title: "Magistrates' Court or VCAT",
    description:
      "If it isn't resolved, start a claim in the Magistrates' Court or VCAT, depending on the amount and type of dispute.",
  },
];

const chooseLawyerPoints = [
  "Do they regularly handle your type of matter, such as family, criminal, civil, commercial or property law?",
  "Are they admitted to practise in Victoria, and do they know Victorian courts and procedures?",
  "Do they tell you honestly when part of your matter needs a lawyer in India?",
  "Can you speak in Hindi, Punjabi or English, and have they confirmed availability?",
  "Do they explain your options, the risks and how costs work before you commit?",
  "Is there a clear point of contact, and can you meet by phone or video if you're in Shepparton?",
  "Do the reviews sound genuine? Reviews help, but they never guarantee a result.",
];

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_SHEPPARTON_PAGE_TITLE,
  description: INDIAN_LAWYERS_SHEPPARTON_PAGE_DESCRIPTION,
  path: "/indian-lawyers-shepparton",
  keywords: [
    "Indian Lawyers Shepparton",
    "Indian Lawyer Shepparton",
    "Hindi Speaking Lawyer Shepparton",
    "Punjabi Speaking Lawyer Shepparton",
    "Indian Family Lawyers Shepparton",
    "Indian Criminal Lawyers Shepparton",
    "Indian Commercial Lawyers Shepparton",
    "Divorce Lawyer Shepparton",
  ],
});

export default function IndianLawyersSheppartonPage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Indian Lawyers in Shepparton" }];

  return (
    <div className="family-landing-page indian-lawyers-geelong-page indian-lawyers-shepparton-page">
      <StructuredData data={createIndianLawyersSheppartonPageGraphSchema(indianLawyersSheppartonFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Shepparton clients"
        title="Indian Lawyers in Shepparton"
        intro={
          <>
            <p>
              Bansal Lawyers assists Indian families and business owners in Greater Shepparton with family,
              divorce, criminal, civil, commercial and property matters. If you&apos;re searching for{" "}
              <strong>Indian lawyers in Shepparton</strong>, you can speak with us in English, Hindi or Punjabi
              by phone or secure video, without travelling to Melbourne for your first conversation.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              We help with family and divorce matters, criminal charges, civil and commercial disputes, and
              property. If your situation also involves India, such as a marriage, a flat or a business with
              relatives, we&apos;ll explain what Australian law can do and when you may also need a lawyer in
              India. Not sure where your problem fits? Just tell us what&apos;s happened.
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
          {
            label: "Phone and video from Shepparton",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Shepparton"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families and business owners in Shepparton and Victoria"
            body={
              <>
                <p style={proseLead}>
                  Greater Shepparton has an established Indian community, and Punjabi is among the most commonly
                  spoken languages there other than English, based on 2021 Census data. Legal problems don&apos;t
                  pick a convenient time, and they feel heavier when you&apos;re working through them in your second
                  language.
                </p>
                <p style={proseBody}>
                  We help people in Shepparton with separation and parenting arrangements, criminal charges,
                  business and money disputes, and property matters. You can speak with us in English, Hindi or
                  Punjabi, though it&apos;s best to confirm language availability when you book. Court papers are always
                  in English, so we go through them with you and explain what they mean.
                </p>
                <p style={proseBody}>
                  Many clients also have ties to India, whether that&apos;s a marriage, family land or a business with
                  relatives. We&apos;ll explain how Australian law applies and tell you early if a lawyer in India is
                  needed for part of the matter.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Shepparton"
            intro="We act in family, criminal, civil, commercial and property law, and we can also help with visas and wills. Below is what each area covers for people in Shepparton, and what to do first if you're facing a deadline."
          />
          <div className="service-detail-grid geelong-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Family Law</h3>
              <p>
                Separation, parenting arrangements, property settlement and consent orders are all areas where our{" "}
                <strong>Indian family lawyers in Shepparton</strong> can advise. Consent orders are court orders made
                on terms you and your former partner agree. We also act in family violence matters, including
                intervention orders. Time limits matter here. Married couples generally have 12 months from the date
                the divorce takes effect to apply for property orders, and de facto couples generally have two years
                from the end of the relationship. Early advice on{" "}
                <Link href="/family-lawyers-melbourne/child-custody-lawyer-melbourne/">
                  parenting arrangements
                </Link>{" "}
                and{" "}
                <Link href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/">
                  property settlement
                </Link>{" "}
                keeps your options open.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Divorce</h3>
              <p>
                Before you apply, our <strong>Indian divorce lawyers in Shepparton</strong> can check your eligibility
                and prepare the paperwork. You need to have been separated for at least 12 months, and that can include
                time under the same roof if the separation is genuine. A divorce only ends the marriage, so property and
                parenting are separate steps. We can explain{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">
                  what a divorce application involves
                </Link>
                , from working out your separation date to the court paperwork. If you&apos;d rather apply yourself, you
                can use the{" "}
                <a
                  href="https://online.fcfcoa.gov.au/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  court&apos;s online portal
                </a>
                .
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Criminal Law</h3>
              <p>
                If you&apos;ve been charged, summonsed or asked to attend a police interview, our{" "}
                <strong>Indian criminal lawyers in Shepparton</strong> can explain the allegation and your options in
                plain language. We assist with traffic offences, assault and property offences, bail applications,
                breaches of intervention orders and Magistrates&apos; Court hearings. Write down your court date and which
                court it&apos;s in, keep every document you&apos;ve been given, and get advice before any police interview.
                Early advice on{" "}
                <Link href="/criminal-lawyers-melbourne/">charges, bail and court appearances</Link> gives us time to
                review the evidence.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Civil Law</h3>
              <p>
                For unpaid debts, contract disagreements, legal notices and negotiation, our{" "}
                <strong>Indian civil lawyers in Shepparton</strong> can step in early. Often the first step is a letter
                of demand, which states what is owed and by when, and many disputes settle at that stage. In Victoria
                you generally have six years to bring a claim for breach of contract from when the breach happened,
                though shorter deadlines can apply in some situations. The Magistrates&apos; Court can hear money claims
                up to $100,000. If a matter does go to court, we&apos;ll explain each step and what to expect.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Commercial Law</h3>
              <p>
                Business owners can turn to our <strong>Indian commercial lawyers in Shepparton</strong> for contracts,
                loan agreements, shareholder and partnership documents, and buying or selling a business. Family
                businesses are often partnerships or private companies shared between parents, siblings or cousins, and
                disputes usually start at home before they become legal problems. We read the agreement and the records
                first, then advise on negotiation or a buy-out. For{" "}
                <Link href="/commercial-lawyers-melbourne/partnership-agreement-lawyer-melbourne/">
                  partnership and shareholder disputes
                </Link>
                , that early review matters.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Property Law</h3>
              <p>
                Whether you&apos;re buying, selling or leasing, our <strong>Indian property lawyers in Shepparton</strong>{" "}
                can advise on conveyancing, contract review and landlord and tenant issues. If you&apos;re selling, we can
                prepare the Section 32 statement, the disclosure document a seller must give a buyer before the contract
                is signed. It pays to{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  have the contract checked
                </Link>{" "}
                first, because paperwork and deadlines are where most property problems start. We also step in when a
                settlement or property dispute goes wrong.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="india-australia-matters" className="shepparton-india-australia-section shepparton-card-section">
          <SectionHeader
            title="Legal Matters Involving India and Australia"
            intro="Many of our Shepparton clients have a foot in both countries. A few common situations:"
          />
          <div className="shepparton-card-grid" role="list">
            {indiaAustraliaSituations.map((situation) => (
              <article key={situation.title} className="shepparton-topic-card" role="listitem">
                <span className="eyebrow">{situation.eyebrow}</span>
                <h3>{situation.title}</h3>
                <p>{situation.description}</p>
              </article>
            ))}
          </div>
          <p className="shepparton-card-section__footnote">
            We advise on Australian law. When Indian law or an Indian registry is involved, we&apos;ll say so early and
            tell you when you&apos;ll need a lawyer there too.
          </p>
        </Section>

        <Section tone="warm" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
          <SectionHeader
            title="Courts and Legal Processes for Shepparton Clients"
            intro="Most matters involving Shepparton residents are dealt with locally, but not every court sits in town all the time. These are the venues you're most likely to see."
          />
          <div className="shepparton-card-grid" role="list">
            {sheppartonCourtVenues.map((venue) => (
              <article key={venue.title} className="shepparton-topic-card" role="listitem">
                <span className="eyebrow">{venue.eyebrow}</span>
                <h3>{venue.title}</h3>
                <p>{venue.description}</p>
              </article>
            ))}
          </div>
          <div className="shepparton-courts-path">
            <div className="shepparton-courts-path__header shepparton-courts-path__header--compact">
              <h3>Civil disputes tend to follow a similar path:</h3>
            </div>
            <ProcessSteps items={civilDisputeSteps} columns={4} />
          </div>
        </Section>

        <Section tone="white" id="how-to-choose">
          <div className="contact-intro-grid geelong-how-to-choose-grid">
            <div className="contact-intro-main">
              <h2>How to Choose an Indian Lawyer in Shepparton</h2>
              <p style={proseLead}>
                People often search for the <strong>best Indian lawyer in Shepparton</strong>. There&apos;s no official
                ranking, so it&apos;s more useful to compare lawyers on things you can actually check. Use this list when
                you talk to us or to anyone else.
              </p>
            </div>
            <div className="geelong-choose-panel">
              <ul className="points-list geelong-choose-points">
                {chooseLawyerPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section tone="warm" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers"
            intro="Choosing a lawyer is a matter of trust, and you shouldn't have to take our word for it. Here's what we offer, so you can judge whether it suits you."
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>We Explain Things in Plain English</h3>
              <p>
                You&apos;ll get a straight explanation of where you stand, what could go wrong and what usually happens
                next, without legal jargon. If a technical term is unavoidable, we&apos;ll explain it in a sentence. We also
                check your documents and deadlines carefully and flag anything time-sensitive early, so a court date or
                a notice doesn&apos;t catch you off guard.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Advice in Hindi, Punjabi or English</h3>
              <p>
                Ajay Bansal speaks English, Hindi and Punjabi, so you can describe sensitive things in the language
                you&apos;re most at ease with. Please confirm your language preference when you book. Court documents and
                contracts are written in English, so we go through them with you and explain what each part means before
                you sign or respond.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Several Areas of Law, One Team</h3>
              <p>
                Legal problems rarely stay in one box. A separation can affect a visa, and a business dispute can involve
                property. Because our team works across family, criminal, civil, commercial, property and immigration
                law, we can look at the whole picture instead of one issue at a time, and we&apos;ll tell you if something is
                outside what we do.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Easy to Reach From Shepparton</h3>
              <p>
                You don&apos;t need to travel to Melbourne for advice. We offer phone and video consultations, and you can
                share documents by email. If you&apos;d rather meet in person, our office is at Level 8, 278 Collins Street,
                Melbourne. Family members overseas can often join a call too, so everyone hears the same advice at the
                same time.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Fees and First Consultation</h3>
              <p>
                We don&apos;t publish fixed fees on this page because costs depend on your matter. We confirm the
                consultation fee when you book. In that first conversation we review your situation, look at documents
                if you have them, explain your options and any time limits, and outline sensible next steps. Costs after
                that depend on whether the other side agrees, whether children are involved, and whether court is needed.
                Victoria Legal Aid may help some people with certain matters, depending on income and case type.
              </p>
            </article>
          </div>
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
            title="How to Arrange a Consultation"
            intro="Booking is simple, and you don't need to know the legal area before you call."
          />
          <div className="service-detail-grid geelong-services-grid">
            <article className="service-text-block">
              <h3>Call or Email Us</h3>
              <p>
                Phone{" "}
                <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. We&apos;re open {officeHoursDescription}.
                Mention any court dates or deadlines so we can prioritise your call.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Book Online</h3>
              <p>
                You can{" "}
                <Link href="/contact/">request a consultation online</Link> and add a short note about your matter and any
                urgent dates. Let us know your preferred language and whether you&apos;d like a phone, video or in-person
                appointment.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Choose Phone, Video or the Melbourne Office</h3>
              <p>
                If you&apos;re in Shepparton, phone or video is usually the easiest option. We can also meet you at Level 8,
                278 Collins Street, Melbourne. Either way, your matter is confidential, and we&apos;ll check who is on the
                call before we discuss it.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Bring the Right Documents</h3>
              <p>
                Bring what you have: photo ID, court or police paperwork, contracts or agreements, messages, bank
                statements, and your marriage certificate for a family matter. A one-page timeline with dates and names
                helps a lot. If something is missing, come anyway and we&apos;ll tell you what else we need.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="meet-ajay" className="geelong-meet-ajay-section">
          <ImageTextSection
            title="Meet Ajay Bansal"
            imageSrc="/images/team/ajay-bansal-director.webp"
            imageAlt="Ajay Bansal - Director and Principal Lawyer at Bansal Lawyers"
            portraitImage
            body={
              <>
                <p>
                  <Link href="/about/ajay-bansal/">Ajay Bansal</Link> founded Bansal Lawyers and is its Director and
                  Principal Lawyer. He has 7 years of experience and has helped hundreds of clients with immigration,
                  family, property, commercial, criminal and civil matters. He appears in the Victorian and Federal
                  courts and acts for clients across Australia.
                </p>
                <p>
                  For families, Ajay deals with parenting arrangements, property settlement and family violence matters.
                  For business owners, he handles contracts, transactions, property and disputes. He speaks English,
                  Hindi and Punjabi, so you can talk through sensitive things in the language you&apos;re most comfortable
                  with.
                </p>
                <p>
                  His approach is simple. He gets to know your situation, explains where you stand in plain terms and
                  helps you make decisions without dragging things out. You can read about{" "}
                  <Link href="/about/ajay-bansal/">his background and languages</Link>, or ask when you book who will
                  handle your matter.
                </p>
              </>
            }
            action={{ label: "View Ajay's profile", href: "/about/ajay-bansal/" }}
          />
        </Section>

        <Section tone="white" id="faqs">
          <Faq
            items={indianLawyersSheppartonFaqs}
            title="FAQs About Indian Lawyers Shepparton"
            subtitle="Common questions from Shepparton clients before they book."
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Speak With Indian Lawyers Serving Shepparton"
        text={
          <p>
            Speak with a Melbourne team that acts for Indian families and business owners in Shepparton, in English,
            Hindi or Punjabi. Call{" "}
            <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a>, mobile{" "}
            <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
            <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. Our office is at {businessDetails.address}
            . {officeHoursDescription}.
          </p>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Shepparton",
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
                Most Shepparton clients start by phone or secure video. When you&apos;d like to meet in person, book a
                consultation at our CBD office for family, divorce, criminal, civil, commercial or property matters.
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