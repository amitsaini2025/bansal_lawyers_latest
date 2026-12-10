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
    matter: "Some smaller civil disputes (tenancy, consumer, building)",
    venue: "VCAT, which also sits at Bendigo Law Courts",
  },
  {
    matter: "Criminal charges against young people and child protection matters",
    venue: "Children's Court of Victoria",
  },
  {
    matter: "Divorce, parenting and property",
    venue:
      "Federal Circuit and Family Court of Australia (sits in Bendigo on a visiting basis; documents are filed on the Commonwealth Courts Portal or at the Melbourne registry)",
  },
  {
    matter: "Serious or higher-value matters and appeals",
    venue: "County Court and Supreme Court of Victoria, at Bendigo Law Courts",
  },
] as const;

const indiaAustraliaMatterPoints: { title: string; body: ReactNode }[] = [
  {
    title: "Property in India and a separation",
    body:
      "When the Federal Circuit and Family Court decides a property settlement, it can take overseas property into account. That can include a house, land or a business interest in India. An Australian order binds you and your spouse, but it does not by itself change title records in India. A transfer there can need further steps, and a lawyer in India is usually needed for those.",
  },
  {
    title: "Gifts, loans and dowry",
    body:
      "Money from parents or relatives often comes up in a property settlement. Since 10 June 2025, the Family Law Act has named dowry abuse as an example of economic or financial abuse, which the court can consider as family violence.",
  },
  {
    title: "Wills for assets in both countries",
    body:
      "Land in India is dealt with under the law of the place where it sits, so an Australian will may not be enough on its own. Many people need both an Australian will and an Indian will, drafted carefully so one does not cancel out the other. Indian succession rules can differ by religion.",
  },
  {
    title: "Power of attorney for use in India",
    body: (
      <>
        If you need someone to act for you in India, a power of attorney for that purpose may need to be signed before a
        notary public. We are not a notary public, so we will refer you to one. Both Australia and India are parties to
        the Apostille Convention, so a DFAT apostille is usually the next step, followed by stamping or registration in
        India. We can help with the Australian side of preparing the document. See also our{" "}
        <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
          Indian power of attorney advice
        </Link>
        .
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
  "Marriage certificate, with an English translation if needed",
  "Court, police or tribunal papers",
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
              Bansal Lawyers is a Melbourne law firm that assists individuals, families and business owners with
              family, divorce, criminal, civil, commercial and property matters. If you are looking for{" "}
              <strong>Indian lawyers in Bendigo</strong>, you can speak with us in English, Hindi or Punjabi by phone or
              secure video.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Our office is at Level 8, 278 Collins Street in Melbourne, so we are not in Bendigo itself. You can visit
              us in the city when you need to, or get started remotely from Bendigo.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              We also help when your situation involves both countries, such as a marriage in India, property overseas
              or relatives abroad. We advise on Australian and Victorian law, and we will tell you early when you need a
              lawyer in India too.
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
                  Many people searching for <strong>Indian lawyers in Bendigo</strong> need help with matters that
                  cross borders, whether that is family, money, property or relatives in two countries.
                </p>
                <p style={proseBody}>
                  <Link href="/about/ajay-bansal/">Ajay Bansal</Link>, Director and Principal Lawyer, speaks English,
                  Hindi and Punjabi. Tell us your language preference when you book. Our office is in the Melbourne CBD,
                  and we act for clients across Victoria. Family members in India can often join a consultation by phone
                  or video if you let us know when you book.
                </p>
                <p style={proseBody}>
                  We advise on <strong>Australian law only</strong>, and we will explain clearly when part of your matter
                  also needs a lawyer in India.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Bendigo"
            intro="We work across six areas of law so we can look at your situation as a whole, not just one issue at a time."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Family Lawyers for Indian Families in Bendigo</h3>
              <p>
                Separation is rarely tidy, especially when you married in India, your parents helped buy the house and
                relatives overseas have strong views. If you are looking for <strong>Indian family lawyers in Bendigo</strong>
                , we advise on separation, parenting arrangements, property settlement, consent orders and family violence
                matters.
              </p>
              <p>
                Most parents must try family dispute resolution before asking a court for parenting orders, with
                exceptions for urgency and family violence. We can help you{" "}
                <Link href="/family-lawyers-melbourne/child-custody-lawyer-melbourne/">
                  sort out parenting arrangements
                </Link>
                . Intervention orders are decided in the Magistrates&apos; Court. In danger now? Call 000.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Indian Divorce Lawyers in Bendigo</h3>
              <p>
                Did you marry in India and separate here? You can generally apply for a divorce in Australia once you have
                been separated for 12 months. You or your spouse also needs to be an Australian citizen, treat Australia as
                your permanent home, or have lived here ordinarily for the 12 months before applying.
              </p>
              <p>
                If you are after <strong>Indian divorce lawyers in Bendigo</strong>, we can{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">
                  prepare your divorce application
                </Link>
                , explain what the court looks at, and plan what comes next. A divorce only ends the marriage. Property
                and parenting are separate. Married couples generally have 12 months from the day the divorce order takes
                effect to apply for property orders, so do not let that date slip.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Bendigo</h3>
              <p>
                A charge, a police interview or a court date can knock the wind out of you. If you need{" "}
                <strong>Indian criminal lawyers in Bendigo</strong>, we advise on assault and property charges, traffic
                offences and licence suspensions, bail applications and breaches of intervention orders.
              </p>
              <p>
                Most criminal charges start in the Magistrates&apos; Court, which deals with all summary offences and some
                more serious ones. We will read the charge sheet with you, explain what the police have to prove and go
                through your options in English, Hindi or Punjabi. If you would like a lawyer to{" "}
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
                Money disputes with relatives, landlords or business partners are stressful. If you are searching for{" "}
                <strong>Indian civil lawyers in Bendigo</strong>, we help with contract disputes, unpaid invoices, letters
                of demand and legal notices.
              </p>
              <p>
                The Magistrates&apos; Court hears civil claims up to $100,000. Smaller disputes can go to VCAT depending
                on the type of matter. Many cases settle through{" "}
                <Link href="/civil-lawyers-melbourne/">negotiation and mediation</Link> once the paperwork is clear.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Bendigo</h3>
              <p>
                Family businesses, supplier problems and unpaid invoices come up often. People looking for{" "}
                <strong>Indian commercial lawyers in Bendigo</strong> often need contracts reviewed or disputes sorted
                before they escalate.
              </p>
              <p>
                We review and draft contracts, partnership and shareholder agreements, loan agreements and documents for{" "}
                <Link href="/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne/">
                  buying or selling a business
                </Link>
                , and we advise on debt recovery when money is owed.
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
                If you are buying, we compare the Section 32 statement with what you have been told. If you are selling,
                we check your disclosure is complete. We can go through the paperwork with you by phone or video, and it
                is far easier to{" "}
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
                <strong>We advise on Australian law only</strong>, and we will tell you where you will also need a lawyer
                in India.
              </>
            }
          />
          <ul className="points-list" style={{ marginTop: "1.25rem" }}>
            {indiaAustraliaMatterPoints.map((item) => (
              <li key={item.title} style={{ marginBottom: "1rem" }}>
                <strong>{item.title}.</strong> {item.body}
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="warm" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
          <SectionHeader
            title="Courts and Legal Processes for Bendigo Clients"
            intro="If you are dealing with a charge or a court date in Bendigo, the venue depends on the matter. Most local hearings are at Bendigo Law Courts, 188 Hargreaves Street. The building houses five courts and tribunals. The table below is a guide only. Always check your own court papers for the exact place and date."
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
            For criminal court dates, aim to arrive about 30 minutes early. If you need language help at court, TIS
            National is 131 450. The Bendigo Law Courts registry can be reached on (03) 9087 5733.
          </p>
        </Section>

        <Section tone="white" id="how-to-choose">
          <div className="contact-intro-grid shepparton-how-to-choose-grid">
            <div className="contact-intro-main">
              <h2>How to Choose the Right Indian Lawyer in Bendigo</h2>
              <p style={proseLead}>
                Choose a lawyer who regularly handles your type of matter, knows Victorian law and courts, can speak your
                language if you need that, and gives you a written cost estimate. There is no official ranking for the{" "}
                <strong>best Indian lawyer in Bendigo</strong>. Compare lawyers on how they listen, explain things and
                handle deadlines.
              </p>
              <p style={proseBody}>
                Questions to ask:
              </p>
              <p style={proseBody}>
                Be wary of anyone who promises a particular result. A good lawyer explains the risks and what could happen
                next.
              </p>
            </div>
            <div className="shepparton-choose-panel">
              <ol className="shepparton-civil-path-list shepparton-choose-points">
                {chooseLawyerQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section tone="warm" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers for Bendigo Clients"
            intro="You have choices, so here's what we offer in plain terms. We won't promise results, because no honest lawyer can. We will explain where you stand and what could happen next."
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                We work across immigration, family, criminal, commercial, property and civil law. Problems rarely stay
                in one box. A separation can affect a visa, and a business dispute can involve property. With one team,
                you do not have to find a new firm and explain everything again.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                Many of our clients married in India, own property there or run a business with relatives. We know those
                matters can involve family expectations, money moving between countries and documents that have to work
                in two places. We listen first, and we do not rush you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Advice in Hindi, Punjabi and English</h3>
              <p>
                Ajay Bansal speaks English, Hindi and Punjabi, so you can explain what happened in the language you are
                most comfortable with. Tell us your preference when you book and we will confirm availability. Court
                documents are still in English, so we will go through them with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Advice</h3>
              <p>
                We explain your options, the risks and the likely next steps in plain English. If there is a deadline or a
                court date, we will point it out early. We will also tell you straight if a matter probably is not worth
                the time and cost. We cannot promise an outcome.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Phone and Video Consultations for Bendigo Clients</h3>
              <p>
                You can meet us by phone or secure video from Bendigo, or at our Collins Street office if you are in
                Melbourne. Family members in India can join the call too. What you tell us is confidential, so we will
                check who is on the line before we start.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="legal-fees">
          <SectionHeader
            title="Legal Fees and First Consultation"
            intro="What you pay depends on your matter and how much work it needs, so there is not one price for everything. We cannot promise an outcome, timeframe or total fee until we have reviewed your situation."
          />
          <p style={proseBody}>
            In the first consultation we go through your documents if you have them, set out your options, any time limits
            and sensible next steps. Under Victorian law, if legal costs are likely to be more than $750 excluding GST and
            disbursements, we must give you a written estimate. You can{" "}
            <a href="https://www.lsc.vic.gov.au/" rel="noopener noreferrer" target="_blank">
              read more about your right to a written costs estimate
            </a>{" "}
            from the Legal Services Commissioner.
          </p>
          <p style={proseBody}>
            Victoria Legal Aid may help some people with certain matters, depending on income and the type of case.
          </p>
        </Section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Consultation with Bansal Lawyers"
            intro="Getting started takes a few minutes. You do not need to know which area of law your problem falls under. Tell us briefly what happened, and we will point you to the right person on the team."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Call or Email Bansal Lawyers</h3>
              <p>
                Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> (1300 BANSAL) or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. Tell us what the matter is about, any
                court dates, and if you prefer to speak in Hindi or Punjabi. Our office hours are Monday to Friday, 9:30
                am to 6 pm Melbourne time. You can also{" "}
                <Link href="/contact/">send a short message online</Link>.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Book a Legal Consultation Online</h3>
              <p>
                You can <Link href="/contact/">pick a time online</Link> and choose how long you need and who you would
                like to meet. Add a short summary of what has happened and any urgent dates.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Choose Phone, Video or Melbourne Office Consultation</h3>
              <p>
                Phone, secure video, or visit in person at Level 8, 278 Collins Street, Melbourne, between Swanston and
                Elizabeth Streets. If you are in Bendigo and cannot easily get to the city, phone or video is usually the
                simplest way to start. Tell us which you would prefer when you book.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Documents to Prepare Before Your Consultation</h3>
              <ul className="points-list">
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
                  Principal Lawyer. He has seven years of experience helping hundreds of clients with immigration, family,
                  property, commercial, criminal and civil matters. He appears in Victorian and Federal courts for
                  clients across Australia.
                </p>
                <p>
                  For families, Ajay deals with parenting arrangements, property settlement and family violence matters.
                  For business owners, he handles contracts, transactions, property and disputes. He speaks English,
                  Hindi and Punjabi, and works alongside solicitor Michael Saleh and the rest of the team.
                </p>
                <p>
                  His approach is simple: get to know your situation, explain where you stand in plain terms, and help you
                  decide without dragging things out.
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
            subtitle="Common questions from Bendigo clients before they book."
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
              Some legal matters run on strict time limits, so it is far easier to talk before a deadline than after
              one. If you want <strong>Indian lawyers in Bendigo</strong> who will explain things in your language, we
              are here to listen and tell you where you stand. We meet Bendigo clients by phone or video, in English,
              Hindi or Punjabi.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. Our office is at {businessDetails.address}
              . {officeHoursDescription} Melbourne time.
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