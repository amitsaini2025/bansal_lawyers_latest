import type { Metadata } from "next";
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
  Section,
  SectionHeader,
  TrustBar,
} from "@/components/ui";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { indianLawyersBallaratFaqs } from "@/lib/indian-lawyers-ballarat-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createMetadata } from "@/lib/metadata";
import {
  createIndianLawyersBallaratPageGraphSchema,
  INDIAN_LAWYERS_BALLARAT_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_BALLARAT_PAGE_TITLE,
} from "@/lib/schema";
import { businessDetails, officeHoursDescription } from "@/lib/site";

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

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse" as const,
  marginTop: "1.25rem",
  fontSize: "1.02rem",
  lineHeight: 1.65,
};

const thTdStyle = {
  border: "1px solid var(--line)",
  padding: "0.85rem 1rem",
  textAlign: "left" as const,
  verticalAlign: "top" as const,
};

const ballaratCourtRows = [
  {
    matter: "Criminal charges and traffic offences",
    venue: "Ballarat Magistrates' Court, 100 Grenville Street South, for many matters",
    note: "Serious charges can move to a higher court",
  },
  {
    matter: "Family violence intervention orders",
    venue: "Ballarat Magistrates' Court",
    note: "Ballarat is listed as a Specialist Family Violence Court",
  },
  {
    matter: "Civil money claims up to $100,000",
    venue: "Magistrates' Court, or VCAT for some dispute types",
    note: "Check which one before filing",
  },
  {
    matter: "Divorce, parenting and property",
    venue: "Federal Circuit and Family Court of Australia",
    note: "Ballarat is a circuit (visiting) location. Documents can't be filed there",
  },
] as const;

const indiaAustraliaRows = [
  {
    question: "Married in India",
    australia: "Divorce is possible if eligibility rules are met",
    india: "Any case already running in India",
  },
  {
    question: "Divorced in India",
    australia: "Recognition depends on Australian law tests",
    india: "What the Indian decree actually did, and whether it's final",
  },
  {
    question: "House or land in India",
    australia: "Can be taken into account in a property settlement",
    india: "Title transfer, sale and registration",
  },
  {
    question: "Wills",
    australia: "Your Australian assets need a valid plan",
    india: "Whether you also need an Indian will",
  },
  {
    question: "Someone acting for you in India",
    australia: "A power of attorney can be prepared for a set task",
    india: "Signing, certification, stamping and use there",
  },
] as const;

const chooseLawyerPoints = [
  "Do they handle matters like yours? Ask how often they work on your type of problem, whether that's a divorce, a charge or a business dispute.",
  "Can they explain the Victorian and Australian rules? You should come away understanding what applies to you and what doesn't.",
  "Will they tell you if you need a lawyer in India too?",
  "Can you speak in the language you're comfortable with? Mention Hindi or Punjabi if that helps.",
  "Do they explain costs before work starts?",
  "Is it easy to reach them? Do they explain what you'll need, and can you meet by phone or video if you're in Ballarat?",
  "Do they talk about risks?",
  "Do they ask about deadlines straight away?",
];

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_BALLARAT_PAGE_TITLE,
  description: INDIAN_LAWYERS_BALLARAT_PAGE_DESCRIPTION,
  path: "/indian-lawyers-ballarat",
  keywords: [
    "Indian Lawyers Ballarat",
    "Indian Lawyer Ballarat",
    "Hindi Speaking Lawyer Ballarat",
    "Punjabi Speaking Lawyer Ballarat",
    "Indian Family Lawyers Ballarat",
    "Indian Criminal Lawyers Ballarat",
    "Indian Commercial Lawyers Ballarat",
    "Divorce Lawyer Ballarat",
    "Indian Property Lawyers Ballarat",
  ],
});

export default function IndianLawyersBallaratPage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Indian Lawyers in Ballarat" }];

  return (
    <div className="family-landing-page indian-lawyers-ballarat-page">
      <StructuredData data={createIndianLawyersBallaratPageGraphSchema(indianLawyersBallaratFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Ballarat clients"
        title="Indian Lawyers in Ballarat"
        intro={
          <>
            <p>
              Bansal Lawyers helps people in Ballarat with family, divorce, criminal, civil, commercial and property
              matters. Our office is in the Melbourne CBD, but you can speak with us by phone or secure video, which
              saves you a day of driving if you&apos;ve been searching for{" "}
              <strong>Indian lawyers in Ballarat</strong>.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              We advise under Australian and Victorian law. When your situation also involves India, such as a marriage
              there, family property or relatives overseas, we&apos;ll explain what can be handled here and when you may
              need advice in India too.
            </p>
          </>
        }
        primaryAction={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        aside={<HeroBookingPlaceholder defaultPracticeArea="family" turnstileSiteKey={turnstileSiteKey} />}
      />

      <TrustBar
        className="trust-bar--ballarat-hub"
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
            label: "Phone and video from Ballarat",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Ballarat"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families and business owners in Ballarat and Victoria"
            body={
              <>
                <p style={proseLead}>
                  When you married in Punjab and separated in Ballarat, or when family land back home is part of the
                  picture, legal questions rarely stay in one country.
                </p>
                <p style={proseBody}>
                  If you&apos;d be more comfortable in Hindi or Punjabi, ask when you book. Court documents are prepared
                  in English, but we can talk through them with you before you sign or respond. We&apos;ll also tell you
                  early if part of your matter needs a lawyer in India.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Ballarat"
            intro="Here's what we can help with, and what usually comes up in each area. Not sure where your problem fits? That's fine. Tell us what happened and we'll work it out together."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Family Lawyers for Indian Families in Ballarat</h3>
              <p>
                Family law covers what happens to your children, your money and your safety when a relationship ends.
                People looking for <strong>Indian family lawyers in Ballarat</strong> often have relatives in two
                countries, which adds another layer.
              </p>
              <p>
                If you&apos;ve just separated, we&apos;ll help you work out what to sort out first and which dates to
                write down. On parenting, the child&apos;s best interests come first, and many parents can agree on
                arrangements without a hearing. We also advise on{" "}
                <Link href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/">
                  property settlements
                </Link>{" "}
                and{" "}
                <Link href="/family-lawyers-melbourne/binding-financial-agreement-lawyer-melbourne/">
                  financial agreements
                </Link>
                , which are private contracts about dividing your finances. If family violence is involved, we can help
                you apply for or respond to an intervention order. In danger now? Call 000. Most parents must try family
                dispute resolution, a type of mediation, before asking a court for parenting orders. Urgent matters and
                family violence are exceptions.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Divorce Lawyers in Ballarat</h3>
              <p>
                You can apply for divorce in Australia after 12 months of separation, if you meet the eligibility rules.
                People searching for <strong>Indian divorce lawyers in Ballarat</strong> usually start with the same
                few questions.
              </p>
              <p>
                If your marriage was registered in India, you can generally still apply here if you meet the citizenship
                or residence tests. Separation can include time under one roof, but you may need extra evidence. If
                you&apos;ve been married for less than two years, you may need a{" "}
                <Link href="/blog/step-by-step-guide-applying-divorce-in-australia/">counselling certificate</Link>{" "}
                unless an exception applies. Bring your marriage certificate, with translation or an affidavit if it
                isn&apos;t in English, your separation date, visa or citizenship proof, and details of any children. We
                explain{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">what a divorce application involves</Link>
                .
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Ballarat</h3>
              <p>
                Get advice before you explain your side to police. If you&apos;re looking for{" "}
                <strong>Indian criminal lawyers in Ballarat</strong>, timing matters a lot.
              </p>
              <p>
                If police have a lawful reason to ask, you must give your name and address, but you can generally answer
                &quot;no comment&quot; to other questions, with some exceptions. We review charges, evidence and options{" "}
                <Link href="/criminal-lawyers-melbourne/">before your first court hearing</Link>. Many Ballarat criminal
                matters are heard at the Ballarat Magistrates&apos; Court. We assist with bail, traffic and
                drink-driving offences, intervention orders and related charges. Breaching an order is a criminal
                offence, even when the contact seems small.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Civil and Debt Dispute Lawyers in Ballarat</h3>
              <p>
                A civil dispute is a non-criminal argument about money, contracts or property. If you&apos;re searching
                for <strong>Indian civil lawyers in Ballarat</strong>, start by gathering the paperwork.
              </p>
              <p>
                For a contract disagreement, we check what was agreed in writing or messages and whether a clear letter
                of demand is needed. If you&apos;re being chased for money, we help you gather proof and reply with
                care. Property disputes may involve deposits, damage or co-ownership. Many matters settle through{" "}
                <Link href="/civil-lawyers-melbourne/">negotiation and mediation</Link>. VCAT hears some disputes;
                the Magistrates&apos; Court hears civil claims up to $100,000.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Ballarat</h3>
              <p>
                Commercial law covers how businesses run day to day and what happens when owners disagree. People
                looking for <strong>Indian commercial lawyers in Ballarat</strong> often run businesses with family,
                sometimes on handshake deals.
              </p>
              <p>
                In a partner dispute, we look at the records and payments first. A written partnership agreement should
                cover profit shares, roles and how someone can exit. We assist with shareholder disputes such as
                deadlocks and buy-outs, and we review supplier and customer contracts. Watch for personal guarantees.
                If you&apos;re{" "}
                <Link href="/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne/">
                  buying or selling a business
                </Link>
                , have the contract reviewed before you sign.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Property and Conveyancing Lawyers in Ballarat</h3>
              <p>
                The easiest time to fix a problem is before you sign. Buyers who look for{" "}
                <strong>Indian property lawyers in Ballarat</strong> often come to us with a few common concerns.
              </p>
              <p>
                We review contracts of sale, including price, deposit, finance conditions, settlement date and special
                terms, and we check the Section 32 statement. We also assist buyers, sellers, landlords and tenants when
                disputes arise over ownership, deposits, repairs, notices or late settlements, and we explain documents,
                mortgages and stamp duty for property transfers between family members.
              </p>
              <p>
                On a private sale you usually have three clear business days to cool off on a home, starting the day
                after you sign. It doesn&apos;t apply to auctions or company buyers. Ending the contract during cool-off
                costs $100 or 0.2% of the price. We can{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  check your contract and Section 32 statement
                </Link>{" "}
                before you commit.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
          <SectionHeader
            title="Which Courts Handle Matters for Ballarat Residents?"
            intro="It depends on the type of matter. Here's the short version. Check your own court papers for the exact place and date."
          />
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Your matter</th>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>
                    Where it generally goes
                  </th>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Good to know</th>
                </tr>
              </thead>
              <tbody>
                {ballaratCourtRows.map((row) => (
                  <tr key={row.matter}>
                    <td style={thTdStyle}>{row.matter}</td>
                    <td style={thTdStyle}>{row.venue}</td>
                    <td style={thTdStyle}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section tone="warm" id="india-australia-matters" className="shepparton-india-australia-section shepparton-card-section">
          <SectionHeader
            title="Legal Matters Involving India and Australia"
            intro={
              <>
                Australian law can deal with many issues for people living here, even when the story began in India. It
                can&apos;t do everything, though. This matters most for{" "}
                <Link href="/commercial-lawyers-melbourne/partnership-agreement-lawyer-melbourne/">
                  family businesses and assets in two countries
                </Link>
                .
              </>
            }
          />
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Question</th>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>In Australia</th>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>
                    What may need Indian advice
                  </th>
                </tr>
              </thead>
              <tbody>
                {indiaAustraliaRows.map((row) => (
                  <tr key={row.question}>
                    <td style={thTdStyle}>{row.question}</td>
                    <td style={thTdStyle}>{row.australia}</td>
                    <td style={thTdStyle}>{row.india}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="shepparton-card-section__footnote">
            Keep originals safe. Get certified translations for anything an Australian court will need to read. And
            don&apos;t sign papers sent from overseas until you know what they do.
          </p>
        </Section>

        <Section tone="white" id="how-to-choose">
          <div className="contact-intro-grid shepparton-how-to-choose-grid">
            <div className="contact-intro-main">
              <h2>How to Choose the Best Indian Lawyer in Ballarat</h2>
              <p style={proseLead}>
                Nobody can honestly be certified as the best lawyer for everyone, so it&apos;s better to judge a lawyer
                by how they work with you. If you&apos;re comparing options for the{" "}
                <strong>best Indian lawyer in Ballarat</strong>, focus on whether they understand your type of problem,
                explain things in a way you can follow, and are upfront about costs. A good first conversation will
                tell you most of what you need to know.
              </p>
              <p style={proseBody}>Use this checklist when you speak to a lawyer:</p>
            </div>
            <div className="shepparton-choose-panel">
              <ol className="shepparton-civil-path-list shepparton-choose-points">
                {chooseLawyerPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section tone="warm" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers for Ballarat Clients?"
            intro="We're a Melbourne law firm, and we're upfront about that. Here's what you can expect if you're contacting us from Ballarat."
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                Issues often overlap — a separation can affect a family business, home loans or intervention orders. We
                work across family, criminal, civil, commercial and property law so we can look at the whole picture
                instead of one issue at a time.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                We understand cultural nuances like family money, parents&apos; expectations and overseas property.{" "}
                <Link href="/about/ajay-bansal/">Ajay Bansal</Link>, Director and Principal Lawyer, speaks English,
                Hindi and Punjabi. Request your preferred language when you book.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Legal Advice</h3>
              <p>
                You should leave a meeting knowing where you stand. We explain your options, the risks and the likely
                next steps without piling on legal terms. If a deadline is close, we&apos;ll flag it. And if a fight may
                cost more than it&apos;s worth, you deserve to hear that too. The decision stays with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Phone and Video Consultations for Ballarat Clients</h3>
              <p>
                We don&apos;t have a Ballarat office. Our office is at Level 8, 278 Collins Street, Melbourne VIC 3000.
                From Ballarat, you can book a phone or secure video consultation, or visit us in the city. A phone or
                video call is a simple way to start, and it saves you the trip. Before the call, gather your documents
                and note the key dates. Prefer to meet in person? Tell us when you book.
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

        <Section tone="white" id="faqs">
          <Faq
            items={indianLawyersBallaratFaqs}
            title="Frequently Asked Questions – Indian Lawyers in Ballarat"
            subtitle="Common questions from Ballarat clients before they book."
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Speak with Indian Lawyers Serving Ballarat"
        text={
          <>
            <p>
              Got a separation, a charge, an unpaid bill or a contract waiting for your signature? Tell us what&apos;s
              happening. We&apos;ll listen and explain where you stand.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              You can talk to us by phone or secure video from Ballarat, so there&apos;s no need to travel for a first
              conversation. When you get in touch, it helps to have any court papers, notices, contracts or key dates
              nearby. If you have a deadline coming up, mention it straight away. We&apos;ll let you know whether we can
              act for you and what the next step looks like.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Ballarat",
          "Family, criminal, civil, commercial and property law",
        ]}
      />

      <Section tone="warm" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <span className="eyebrow">Melbourne CBD</span>
              <h2>Our Melbourne Office</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)" }}>
                The office is at Level 8, 278 Collins Street, Melbourne VIC 3000, between Swanston and Elizabeth Streets.
                Trams on Collins Street stop nearby.
              </p>
              <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", marginTop: "1rem" }}>
                Most Ballarat clients start by phone or secure video. When you&apos;d like to meet in person, book a
                consultation at our CBD office.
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