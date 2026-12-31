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
  Section,
  SectionHeader,
  TrustBar,
} from "@/components/ui";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { indianLawyersBendigoFaqs } from "@/lib/indian-lawyers-bendigo-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createIndianLawyersBendigoPageGraphSchema } from "@/lib/schema";
import { businessDetails } from "@/lib/site";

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

const bendigoCourtRows = [
  {
    matter: "Criminal charges (most)",
    venue: "Magistrates' Court of Victoria, at Bendigo Law Courts",
  },
  {
    matter: "Family violence and personal safety intervention orders",
    venue: "Magistrates' Court of Victoria, at Bendigo Law Courts",
  },
  {
    matter: "Civil claims up to $100,000",
    venue: "Magistrates' Court of Victoria",
  },
  {
    matter: "Some smaller civil disputes, such as certain tenancy, consumer and building matters",
    venue: "VCAT, which also sits at Bendigo Law Courts",
  },
  {
    matter: "Criminal charges against young people, and child protection matters",
    venue: "Children's Court of Victoria",
  },
  {
    matter: "Divorce, parenting and property",
    venue:
      "Federal Circuit and Family Court of Australia. It sits in Bendigo on a visiting basis, and documents are filed on the Commonwealth Courts Portal or at the Melbourne Registry",
  },
  {
    matter: "Serious or higher-value matters, and appeals",
    venue: "County Court and Supreme Court of Victoria, which both sit at Bendigo Law Courts",
  },
] as const;

const indiaAustraliaMatterPoints: { title: string; body: ReactNode }[] = [
  {
    title: "Property in India and a separation",
    body:
      "When the Federal Circuit and Family Court decides a property settlement, it can take overseas property into account. That can include a house, land or a business interest in India. An Australian order binds you and your spouse, but it doesn't by itself change title records in India. A transfer there can need further steps, and a lawyer there.",
  },
  {
    title: "Gifts, loans and dowry",
    body:
      "Money and gifts from parents or relatives can come up in a property settlement. How they're treated depends on the facts and the paperwork, so keep transfer records and any written agreements. Since 10 June 2025, the Family Law Act has named dowry abuse as an example of economic or financial abuse, and the court can consider the economic effect of family violence.",
  },
  {
    title: "Wills for assets in both countries",
    body:
      "Land in India is dealt with under the law of the place where it sits, so one Australian will isn't always enough. Many people need an Australian will and an Indian will, drafted so one doesn't cancel the other. Succession rules in India can also differ by religion.",
  },
  {
    title: "Power of attorney for use in India",
    body: (
      <>
        If a relative in India needs to sell, lease or manage a property for you, a{" "}
        <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
          power of attorney prepared for India
        </Link>{" "}
        is usually written for that one job. It&apos;s typically signed before a notary public (we&apos;re not one, so
        we&apos;ll refer you to one) and then given a DFAT apostille. Australia and India are both parties to the
        Apostille Convention. Stamping and registration, where needed, are done in India.
      </>
    ),
  },
];

const chooseLawyerQuestions = [
  "Do you regularly act in matters like mine, whether that's family, criminal, civil, commercial or property?",
  "Are you a registered lawyer? You can check the Victorian Legal Services Board and Commissioner's register of lawyers.",
  "Who will I speak to, and do they speak Hindi or Punjabi? Court documents are still in English, and some hearings may still need an interpreter.",
  "Does any part of my matter need a lawyer in India, such as a transfer of title or a case already filed there?",
  "Can I have the costs in writing, and what happens if they change?",
];

const consultationDocuments = [
  "Photo ID",
  "Your marriage certificate, with an English translation if it's in another language",
  "Court, police or tribunal papers, and your next court date",
  "Contracts, invoices, leases, company records or a Section 32 statement",
  "Bank, loan and super statements, and property papers, including anything in India",
  "Any existing will or power of attorney",
  "A one-page timeline and your questions",
];

type IndianLawyersBendigoLandingProps = {
  includeStructuredData?: boolean;
};

export function IndianLawyersBendigoLanding({
  includeStructuredData = true,
}: IndianLawyersBendigoLandingProps) {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Indian Lawyers in Bendigo" }];

  return (
    <div className="family-landing-page indian-lawyers-bendigo-page">
      {includeStructuredData ? (
        <StructuredData data={createIndianLawyersBendigoPageGraphSchema(indianLawyersBendigoFaqs)} />
      ) : null}

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Bendigo clients"
        title="Indian Lawyers in Bendigo"
        intro={
          <>
            <p>
              Finding the right lawyer in Bendigo doesn&apos;t have to be a guessing game. Bansal Lawyers is a Melbourne law
              firm that helps individuals, families and business owners with family, divorce, criminal, civil, commercial
              and property matters. If you&apos;re searching for <strong>Indian lawyers in Bendigo</strong>, you can get
              advice in English, Hindi or Punjabi, by phone or secure video, from your own home.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Our office is at Level 8, 278 Collins Street in Melbourne, so we&apos;re not in Bendigo itself. You can still
              get started without leaving town, and you&apos;re welcome to visit us in the city whenever it suits you.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Legal issues typically don&apos;t come alone. A separation can lead to questions about parenting, division of
              property, and a scheduled court appearance. Before you book, this page walks you through the services we
              offer, how the courts in Bendigo work, what a first consultation involves and what to bring along.
            </p>
          </>
        }
        primaryAction={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        aside={<HeroBookingPlaceholder defaultPracticeArea="family" turnstileSiteKey={turnstileSiteKey} />}
      />

      <TrustBar
        className="trust-bar--bendigo-hub"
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
            label: "Phone and video from Bendigo",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Bendigo"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families and business owners in Bendigo and Victoria"
            body={
              <>
                <p style={proseLead}>
                  If you&apos;re looking for <strong>Indian lawyers in Bendigo</strong>, you probably want more than someone
                  who knows the law. You want someone who understands how family, money and relatives in two countries can
                  tangle together, and who&apos;ll explain it in the language you think in.
                </p>
                <p style={proseBody}>
                  That&apos;s what we try to do. <Link href="/about/ajay-bansal/">Ajay Bansal</Link>, our Director and
                  Principal Lawyer, speaks English, Hindi and Punjabi, so you can tell your story your own way. Our office
                  is in the Melbourne CBD, and we act for clients across Victoria. Family members in India can join your
                  consultation by phone or video if that helps.
                </p>
                <p style={proseBody}>
                  We advise on Australian law only. If part of your matter sits in India, we&apos;ll tell you early and say
                  when you&apos;ll also need a lawyer there.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Bendigo"
            intro="We work across six areas of law, so one team can usually look at your whole situation. A separation can affect a business, and a business dispute can involve property. Here's what we help Bendigo clients with, from first advice through to court if it comes to that."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Family Lawyers for Indian Families in Bendigo</h3>
              <p>
                Separation is rarely tidy, especially when you married in India, your parents helped buy the house and
                relatives overseas have strong views. If you&apos;re looking for{" "}
                <strong>Indian family lawyers in Bendigo</strong>, we advise on separation, parenting arrangements,
                property settlement, consent orders and family violence matters.
              </p>
              <p>
                Parents generally must attempt family dispute resolution (mediation) before seeking court parenting
                orders, unless the situation is urgent or involves family violence. If you and your ex-partner can agree,
                we&apos;ll help you{" "}
                <Link href="/family-lawyers-melbourne/child-custody-lawyer-melbourne/">
                  sort out parenting arrangements
                </Link>{" "}
                and record them as consent orders the court can approve. Family violence intervention orders are usually
                decided in the Magistrates&apos; Court. If you&apos;re in danger right now, call 000.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Indian Divorce Lawyers in Bendigo</h3>
              <p>
                Did you marry in India and separate here? You can generally apply for a divorce in Australia once
                you&apos;ve been separated for 12 months. You or your spouse also needs to be an Australian citizen, treat
                Australia as your permanent home, or have lived here ordinarily for the 12 months before applying. If
                you&apos;re after <strong>Indian divorce lawyers in Bendigo</strong>, we can{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">
                  prepare your divorce application
                </Link>
                , explain what the court looks at, and plan what comes next. A divorce only ends the marriage. Property
                and parenting are separate. Married couples generally have 12 months from the day the divorce order takes
                effect to apply for property orders, so don&apos;t let that date slip.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Bendigo</h3>
              <p>
                A charge, a police interview or a court date can knock the wind out of you. If you need{" "}
                <strong>Indian criminal lawyers in Bendigo</strong>, we advise on assault and property charges, traffic
                offences and licence suspensions, bail applications and breaches of intervention orders. Most criminal
                charges start in the Magistrates&apos; Court, which deals with all summary offences and some more serious
                ones. We&apos;ll read the charge sheet with you, explain what the police have to prove and go through your
                options in English, Hindi or Punjabi. If you&apos;d like a lawyer to{" "}
                <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">
                  speak for you in court
                </Link>
                , tell us the court and your date early. Victoria Legal Aid duty lawyers are sometimes available at court
                for people who qualify.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Civil and Debt Dispute Lawyers in Bendigo</h3>
              <p>
                Money disputes get personal quickly, especially when the other side is a relative, a landlord or someone
                you&apos;ve trusted for years. If you want <strong>Indian civil lawyers in Bendigo</strong>, we help with
                contract disputes, unpaid invoices, letters of demand, legal notices and negotiation. Many disputes settle
                after a firm letter or a sensible reply, so we usually start there. If you&apos;re trying to{" "}
                <Link href="/commercial-lawyers-melbourne/debt-recovery-lawyer-melbourne/">
                  recover the money you&apos;re owed
                </Link>
                , bring the contract, invoices and messages to your first consultation. If a settlement isn&apos;t possible,
                the Magistrates&apos; Court hears civil claims up to $100,000, and some smaller disputes go to VCAT. Never
                ignore a court complaint, because the time to respond is short.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Bendigo</h3>
              <p>
                Plenty of family businesses start on trust and a handshake. That works until someone wants out, a supplier
                doesn&apos;t deliver or an invoice goes unpaid. If you&apos;re looking for{" "}
                <strong>Indian commercial lawyers in Bendigo</strong>, we review and draft contracts, partnership and
                shareholder agreements, loan agreements and business sales, and we help with debt recovery. When{" "}
                <Link href="/commercial-lawyers-melbourne/commercial-dispute-lawyer-melbourne/">
                  business partners fall out
                </Link>
                , we start with your agreement, the company records and the payment records. Then we talk through your
                options, from a negotiated buy-out to a formal claim. Advice before you sign is often easier than fixing a
                problem afterwards.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Property and Conveyancing Lawyers in Bendigo</h3>
              <p>
                Buying, selling or leasing is a big decision, and the small print is where problems hide. If you want{" "}
                <strong>Indian property lawyers in Bendigo</strong>, we review contracts of sale and Section 32 vendor
                statements and give conveyancing-related legal advice. We also help with commercial leases, residential
                tenancy issues and property disputes.
              </p>
              <p>
                If you&apos;re buying, we compare the Section 32 statement with what you&apos;ve been told. If you&apos;re selling,
                we check your disclosure is complete. We can go through the paperwork with you by phone or video, and it&apos;s
                far easier to{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  check the contract before signing
                </Link>{" "}
                than to unpick it later. Property in India works differently, and we cover that below.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="india-australia-matters" className="shepparton-india-australia-section shepparton-card-section">
          <SectionHeader
            title="Legal Matters Involving India and Australia"
            intro={
              <>
                Many of our clients married in India, own a flat or land there, or run a business with relatives. Some of
                those questions are answered by Australian law and others by Indian law.{" "}
                <strong>We advise on Australian law only</strong>, and we&apos;ll tell you where you&apos;ll also need a lawyer
                in India.
              </>
            }
          />
          <div className="shepparton-card-grid bendigo-india-australia-grid" role="list">
            {indiaAustraliaMatterPoints.map((item) => (
              <article key={item.title} className="shepparton-topic-card" role="listitem">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section tone="warm" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
          <SectionHeader
            title="Courts and Legal Processes for Bendigo Clients"
            intro={
              <>
                Most court matters for Bendigo clients are heard at the Bendigo Law Courts, 188 Hargreaves Street.
                It&apos;s one building with{" "}
                <a
                  href="https://www.mcv.vic.gov.au/court/bendigo-law-courts"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  five courts and tribunals
                </a>
                , so it helps to know which one your paperwork mentions. Check your summons or notice, or ask us.
              </>
            }
          />
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Your matter</th>
                  <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>
                    Where it&apos;s usually heard
                  </th>
                </tr>
              </thead>
              <tbody>
                {bendigoCourtRows.map((row) => (
                  <tr key={row.matter}>
                    <td style={thTdStyle}>{row.matter}</td>
                    <td style={thTdStyle}>{row.venue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ ...proseBody, marginTop: "1.25rem" }}>
            Your first criminal court date is usually a short mention. You&apos;ll be asked whether you plead guilty or not
            guilty, or whether you need more time to get advice. Plan to arrive at least 30 minutes early. Court staff
            can&apos;t give legal advice. If you need an interpreter to speak with court staff, call TIS National on 131 450
            and give them the court&apos;s number, (03) 9087 5733.
          </p>
        </Section>

        <Section tone="white" id="how-to-choose">
          <div className="contact-intro-grid shepparton-how-to-choose-grid">
            <div className="contact-intro-main">
              <h2>How to Choose the Right Indian Lawyer in Bendigo</h2>
              <p style={proseLead}>
                Choose a lawyer who regularly handles your type of matter, knows Victorian law and courts, speaks your
                language and gives you a written cost estimate before work starts. Here are five questions worth asking
                anyone you speak to:
              </p>
            </div>
            <div className="shepparton-choose-panel">
              <ol className="shepparton-civil-path-list shepparton-choose-points">
                {chooseLawyerQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
            </div>
            <div className="contact-intro-main" style={{ gridColumn: "1 / -1" }}>
              <p style={proseBody}>
                There&apos;s no official ranking of the <strong>best Indian lawyer in Bendigo</strong>, so use these
                questions rather than a slogan. Be wary of anyone who promises an outcome. Reviews can help, but
                they&apos;re not a guarantee of how your matter will go.
              </p>
            </div>
          </div>
        </Section>

        <Section tone="warm" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers for Bendigo Clients"
            intro="You have choices, so here's what we offer in plain terms. We won't promise results, because no honest lawyer can. We'll explain where you stand and what could happen next."
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                We work across immigration, family, criminal, commercial, property and civil law. Problems rarely stay
                in one box. A separation can affect a visa, and a business dispute can involve property. With one team,
                you don&apos;t have to find a new firm and explain everything again.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                Many of our clients married in India, own property there or run a business with relatives. We know those
                matters can involve family expectations, money moving between countries and documents that have to work
                in two places. We listen first, and we don&apos;t rush you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Advice in Hindi, Punjabi and English</h3>
              <p>
                Ajay Bansal speaks English, Hindi and Punjabi, so you can explain what happened in the language you&apos;re
                most comfortable with. Tell us your preference when you book and we&apos;ll confirm availability. Court
                documents are still in English, so we&apos;ll go through them with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Advice</h3>
              <p>
                We explain your options, the risks and the likely next steps in plain English. If there&apos;s a deadline or a
                court date, we&apos;ll point it out early. We&apos;ll also tell you straight if a matter probably isn&apos;t worth
                the time and cost. We can&apos;t promise an outcome.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Phone and Video Consultations</h3>
              <p>
                You can meet us by phone or secure video from Bendigo, or at our Collins Street office if you&apos;re in
                Melbourne. Family members in India can join the call too. What you tell us is confidential, so we&apos;ll
                check who&apos;s on the line before we start.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="legal-fees">
          <SectionHeader title="Legal Fees and First Consultation" />
          <p style={proseLead}>
            What you pay depends on your matter and how much work it needs, so there isn&apos;t one price for everything.
          </p>
          <p style={proseBody}>
            Under Victorian law, your lawyer must give you a written estimate of the total cost if your legal costs are
            likely to be more than $750, not counting GST and disbursements. You can read more about{" "}
            <a
              href="https://lsbc.vic.gov.au/consumers/legal-costs-and-billing/get-your-lawyers-costs-writing"
              rel="noopener noreferrer"
              target="_blank"
            >
              your right to a written costs estimate
            </a>{" "}
            from the Legal Services Commissioner. If the estimate changes significantly, your lawyer must tell you.
          </p>
          <p style={proseBody}>
            In your first consultation, you tell us what happened, and we go through your documents. Then we set out your
            options, any time limits and the next steps. It&apos;s up to you whether you go ahead. We can&apos;t promise an
            outcome, a timeframe or a fee until we&apos;ve looked at your matter.
          </p>
        </Section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Consultation with Bansal Lawyers"
            intro="Getting started takes a few minutes. You don't need to know which area of law your problem falls under. Tell us briefly what's happened, and we'll point you to the right person on the team."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Call or Email Bansal Lawyers</h3>
              <p>
                Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> (1300 BANSAL) or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. Tell us what the matter is, whether you
                have a court date or deadline, and whether you&apos;d like Hindi or Punjabi. If that&apos;s easier, you can{" "}
                <Link href="/contact/">send a short message online</Link>. Our office hours are Monday to Friday, 9:30
                am to 6 pm Melbourne time.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Book a Legal Consultation Online</h3>
              <p>
                Prefer to choose your own time? You can <Link href="/contact/">pick a time online</Link>, along with how
                long you&apos;d like to talk and how you&apos;d like to meet. Have your name, phone number and a short summary of
                the issue ready. If you have a court date or deadline coming up, say so when you book, so we can try to
                see you sooner.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Choose Phone, Video or Melbourne Office Consultation</h3>
              <p>
                You can talk by phone, meet on secure video, or visit us at Level 8, 278 Collins Street, Melbourne,
                between Swanston and Elizabeth Streets. Phone and video work well if you&apos;re in Bendigo and can&apos;t easily
                get to the city. Tell us which you&apos;d prefer when you book, and let us know if family members in India will
                join.
              </p>
            </article>
            <article className="service-text-block bendigo-consultation-documents">
              <h3>Documents to Prepare Before Your Consultation</h3>
              <p>
                Bring what you have. If something&apos;s missing, come anyway, and we&apos;ll tell you what else to look for.
              </p>
              <ul className="bendigo-documents-list">
                {consultationDocuments.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Section>

        <Section tone="white" id="meet-ajay" className="shepparton-meet-ajay-section">
          <ImageTextSection
            title="Meet Ajay Bansal – Director and Principal Lawyer"
            imageSrc="/images/team/ajay-bansal-director.webp"
            imageAlt="Ajay Bansal - Director and Principal Lawyer at Bansal Lawyers"
            portraitImage
            body={
              <>
                <p>
                  <Link href="/about/ajay-bansal/">Ajay Bansal</Link> founded Bansal Lawyers and is its Director and
                  Principal Lawyer. He has seven years of experience and has helped hundreds of clients with immigration,
                  family, property, commercial, criminal and civil matters. He appears in the Victorian and Federal courts
                  and acts for clients across Australia.
                </p>
                <p>
                  For families, Ajay deals with parenting arrangements, property settlement and family violence matters.
                  For business owners, he handles contracts, transactions, property and disputes. His approach is simple.
                  He gets to know your situation, explains where you stand in plain terms, and helps you decide without
                  dragging things out.
                </p>
                <p>
                  Ajay speaks English, Hindi and Punjabi, so you can talk about sensitive things in the language you&apos;re
                  most at ease with. He works alongside solicitor Michael Saleh and the rest of the team.
                </p>
              </>
            }
            action={{ label: "View Ajay's profile", href: "/about/ajay-bansal/" }}
          />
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
            items={indianLawyersBendigoFaqs}
            title="Frequently Asked Questions – Indian Lawyers in Bendigo"
            subtitle=""
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Speak with Indian Lawyers Serving Bendigo"
        text={
          <>
            <p>
              Some legal matters run on strict time limits, so it&apos;s far easier to talk before a deadline than after
              one. If you want <strong>Indian lawyers in Bendigo</strong> who&apos;ll explain things in your language,
              we&apos;re here to listen and tell you where you stand. We meet Bendigo clients by phone or video, in
              English, Hindi or Punjabi.
            </p>
            <p className="bendigo-speak-cta__contact-line">
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a>.
            </p>
            <p className="bendigo-speak-cta__hours-line">
              <strong>Hours:</strong> Monday to Friday, 9:30 am to 6 pm Melbourne time.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Bendigo",
          "Family, criminal, civil, commercial and property law",
        ]}
      />

      <Section tone="warm" id="office" className="bendigo-office-section">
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
                Most Bendigo clients start by phone or secure video. When you would like to meet in person, book a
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