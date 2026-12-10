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
    matter: "Criminal charges (most matters)",
    venue: "Magistrates' Court of Victoria, at Bendigo Law Courts, 188 Hargreaves Street",
    note: "Arrive about 30 minutes early for criminal court dates",
  },
  {
    matter: "Family violence and personal safety intervention orders",
    venue: "Magistrates' Court of Victoria, at Bendigo Law Courts",
    note: "Call 000 if you are in immediate danger",
  },
  {
    matter: "Civil claims up to $100,000",
    venue: "Magistrates' Court of Victoria",
    note: "Check your court papers for the exact court and date",
  },
  {
    matter: "Tenancy, consumer and building disputes",
    venue: "VCAT, which also sits at Bendigo Law Courts",
    note: "The tribunal depends on the type of dispute",
  },
  {
    matter: "Criminal charges against young people and child protection",
    venue: "Children's Court of Victoria",
    note: "Separate from adult criminal matters",
  },
  {
    matter: "Divorce, parenting and property",
    venue: "Federal Circuit and Family Court of Australia",
    note: "Sits in Bendigo on a visiting basis. Documents are filed on the Commonwealth Courts Portal or at the Melbourne registry",
  },
  {
    matter: "Serious or higher-value matters and appeals",
    venue: "County Court and Supreme Court of Victoria, at Bendigo Law Courts",
    note: "Not every matter starts in these courts",
  },
] as const;

const indiaAustraliaTopics: {
  eyebrow: string;
  title: string;
  description: ReactNode;
}[] = [
  {
    eyebrow: "Overseas property",
    title: "Property in India and a separation",
    description:
      "The Federal Circuit and Family Court can take overseas property into account in a settlement, such as a house, land or business interest. An Australian order binds the spouses but does not automatically change title records in India, which usually needs a transfer and advice from a lawyer in India.",
  },
  {
    eyebrow: "Money between families",
    title: "Gifts, loans and dowry",
    description:
      "Money from parents or relatives is often part of a settlement dispute. Since 10 June 2025, the Family Law Act treats dowry abuse as an example of economic or financial abuse, which the court can consider as family violence.",
  },
  {
    eyebrow: "Estate planning",
    title: "Wills for assets in both countries",
    description:
      "Land in India is governed by Indian law, so an Australian will may not be enough on its own. Many people need both an Australian and an Indian will, drafted so one does not cancel out the other. Indian succession rules can differ by religion.",
  },
  {
    eyebrow: "Documents for India",
    title: "Power of attorney for use in India",
    description: (
      <>
        A power of attorney for India may need to be signed before a notary public, apostilled through DFAT because both
        countries are parties to the Apostille Convention, and completed with stamping or registration in India. We can{" "}
        <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
          advise on preparing documents for use overseas
        </Link>
        .
      </>
    ),
  },
];

const chooseLawyerQuestions = [
  "Do you regularly act in matters like mine, whether family, criminal, civil, commercial or property?",
  "Are you a registered lawyer? You can check the Victorian Legal Services Board and Commissioner's register.",
  "Who will I speak to, and do they speak Hindi or Punjabi? Court documents are still in English, so interpreters may still be needed.",
  "Does any part of my matter need a lawyer in India, for example to transfer title?",
  "Can I have the costs in writing before work starts?",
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
              Bansal Lawyers helps people in Bendigo with family, divorce, criminal, civil, commercial and property
              matters. Our office is in the Melbourne CBD, but you can speak with us by phone or secure video if you
              have been searching for <strong>Indian lawyers in Bendigo</strong>.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              We advise on Australian and Victorian law only. When your situation also involves India, such as a
              marriage there, family property or relatives overseas, we explain what can be handled here and when you
              may need a lawyer in India as well.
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
                  Legal problems rarely stay in one box. A separation can affect a visa, and a business dispute can
                  involve property in two countries.
                </p>
                <p style={proseBody}>
                  If you would be more comfortable in Hindi or Punjabi, tell us when you book. Court documents are
                  prepared in English, but we can talk through them with you before you sign or respond. We advise on
                  Australian law only, and we will tell you clearly where you will also need a lawyer in India.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Bendigo"
            intro="Here's what we can help with, and what usually comes up in each area. Not sure where your problem fits? Tell us what happened and we'll work it out together."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Indian Divorce Lawyers in Bendigo – Family Law</h3>
              <p>
                Family law covers children, money and safety when a relationship ends. People looking for{" "}
                <strong>Indian family lawyers in Bendigo</strong> often have relatives in two countries, which adds
                another layer.
              </p>
              <p>
                We advise on parenting arrangements,{" "}
                <Link href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/">
                  property settlements
                </Link>
                , consent orders and family violence matters, including intervention orders. Most parents must try
                family dispute resolution before asking a court for parenting orders, with exceptions for urgency and
                family violence. In danger now? Call 000.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Divorce Lawyers in Bendigo</h3>
              <p>
                You can apply for divorce in Australia after 12 months of separation if you meet the eligibility rules.
                People searching for <strong>Indian divorce lawyers in Bendigo</strong> often ask whether an overseas
                marriage or divorce is recognised here.
              </p>
              <p>
                If your marriage was registered in India, you can generally still apply here if you meet the citizenship
                or residence tests. Bring your marriage certificate, with translation if it is not in English, your
                separation date and details of any children. We explain{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">what a divorce application involves</Link>
                .
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Bendigo</h3>
              <p>
                Get advice before you explain your side to police. If you are looking for{" "}
                <strong>Indian criminal lawyers in Bendigo</strong>, timing matters.
              </p>
              <p>
                You must give your name and address when police have a lawful reason to ask, but you can generally
                answer &quot;no comment&quot; to other questions, with some exceptions. We review charges, evidence and
                options <Link href="/criminal-lawyers-melbourne/">before your first court hearing</Link>. Many Bendigo
                criminal matters are heard at Bendigo Law Courts. For language help at court, TIS National is 131 450. The
                court registry can be reached on (03) 9087 5733.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Civil and Debt Dispute Lawyers in Bendigo</h3>
              <p>
                A civil dispute is a non-criminal argument about money, contracts or property. If you are searching for{" "}
                <strong>Indian civil lawyers in Bendigo</strong>, start by gathering the paperwork.
              </p>
              <p>
                We help with contract disagreements, debt recovery and property disputes. Many matters settle through{" "}
                <Link href="/civil-lawyers-melbourne/">negotiation and mediation</Link>. VCAT hears some disputes; the
                Magistrates&apos; Court hears civil claims up to $100,000.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Bendigo</h3>
              <p>
                Commercial law covers how businesses run and what happens when owners disagree. People looking for{" "}
                <strong>Indian commercial lawyers in Bendigo</strong> often run businesses with family.
              </p>
              <p>
                In a partner dispute, we look at the records and payments first. We assist with shareholder disputes
                such as deadlocks and buy-outs, and we review supplier and customer contracts. If you are{" "}
                <Link href="/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne/">
                  buying or selling a business
                </Link>
                , have the contract reviewed before you sign.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Property and Conveyancing Lawyers in Bendigo</h3>
              <p>
                We review contracts of sale and Section 32 vendor statements and provide conveyancing-related legal
                advice. Buyers who look for <strong>Indian property lawyers in Bendigo</strong> often want the contract
                checked before signing.
              </p>
              <p>
                We also help with commercial leases, residential tenancy issues and property disputes. Property in India
                works differently, and we cover cross-border points in the section below. We can{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  check the contract before signing
                </Link>
                .
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="india-australia-matters" className="shepparton-india-australia-section shepparton-card-section">
          <SectionHeader
            title="Legal Matters Involving India and Australia"
            intro={
              <>
                Many clients married in India, own property there or run businesses with relatives.{" "}
                <strong>We advise on Australian law only</strong>, and we will tell you where you will also need a lawyer
                in India.
              </>
            }
          />
          <div className="shepparton-card-grid" role="list">
            {indiaAustraliaTopics.map((topic) => (
              <article key={topic.title} className="shepparton-topic-card" role="listitem">
                <span className="eyebrow">{topic.eyebrow}</span>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section tone="warm" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
          <SectionHeader
            title="Courts and Legal Processes for Bendigo Clients"
            intro="Bendigo Law Courts at 188 Hargreaves Street houses five courts and tribunals. The table below is a guide only. Always check your own court papers for the exact place and date."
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
                {bendigoCourtRows.map((row) => (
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

        <Section tone="white" id="how-to-choose">
          <div className="contact-intro-grid shepparton-how-to-choose-grid">
            <div className="contact-intro-main">
              <h2>How to Choose the Right Indian Lawyer in Bendigo</h2>
              <p style={proseLead}>
                Choose a lawyer with regular experience in your type of matter, knowledge of Victorian law and courts,
                language support if you need it, and written cost estimates. There is no official ranking for the{" "}
                <strong>best Indian lawyer in Bendigo</strong>, so compare lawyers on things you can actually check.
              </p>
              <p style={proseBody}>Questions to ask when you speak to a lawyer:</p>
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
            intro="You have choices, so here is what we offer in plain terms. We won't promise results, because no honest lawyer can. We will explain where you stand and what could happen next."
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
                <Link href="/about/ajay-bansal/">Ajay Bansal</Link> speaks English, Hindi and Punjabi, so you can
                explain what happened in the language you are most comfortable with. Tell us your preference when you
                book and we will confirm availability. Court documents are still in English, so we will go through them
                with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Advice</h3>
              <p>
                You should leave a meeting knowing your options, the risks and the likely next steps. We flag deadlines
                and court dates early. If a fight may cost more than it is worth, you deserve to hear that too. The
                decision stays with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Phone and Video Consultations</h3>
              <p>
                We meet Bendigo clients by phone or secure video, or in person at Level 8, 278 Collins Street, Melbourne.
                Family members in India can join a call if you tell us when you book. That saves a trip when you just
                need a first conversation.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="legal-fees">
          <SectionHeader
            title="Legal Fees and First Consultation"
            intro="Fees depend on the matter and the amount of work required. We cannot promise an outcome, timeframe or total fee until we have reviewed your situation."
          />
          <p style={proseBody}>
            In the first consultation we review your documents if you have them, set out options, time limits and next
            steps. Under Victorian law, if legal costs are likely to exceed $750 excluding GST and disbursements, we
            provide a written estimate. Victoria Legal Aid may help some people with certain matters, depending on income
            and the case.
          </p>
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
            intro="Getting started takes a few minutes. You do not need to know which area of law your problem falls under. Tell us briefly what happened, and we will point you to the right person on the team."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Call or Email Bansal Lawyers</h3>
              <p>
                Phone{" "}
                <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. Tell us the nature of the matter,
                any court dates and whether you prefer Hindi or Punjabi. Our office hours are {officeHoursDescription}{" "}
                Melbourne time. You can also{" "}
                <Link href="/contact/">send a short message online</Link>.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Book a Legal Consultation Online</h3>
              <p>
                You can <Link href="/contact/">pick a time online</Link> and choose the duration and the person you
                would like to meet. Add a short note about your matter and any urgent dates.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Choose Phone, Video or Melbourne Office Consultation</h3>
              <p>
                Phone, secure video or an in-person meeting at Level 8, 278 Collins Street, Melbourne, between Swanston
                and Elizabeth Streets. For clients in Bendigo who cannot travel to the city, phone or video is usually the
                simplest way to start.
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