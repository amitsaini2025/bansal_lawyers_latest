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
import { indianLawyersPointCookFaqs } from "@/lib/indian-lawyers-point-cook-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createIndianLawyersPointCookPageGraphSchema } from "@/lib/schema";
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

const consultationDocuments = [
  "Marriage certificate (with a certified English translation if needed) and photo ID",
  "Court, police or tribunal papers, including any intervention order",
  "Contracts, invoices and messages",
  "Property records, loan statements and bank statements",
  "Divorce papers from India, if you have them",
] as const;

export function IndianLawyersPointCookLanding() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Indian Lawyers in Point Cook" }];

  return (
    <div className="family-landing-page indian-lawyers-tarneit-page indian-lawyers-point-cook-page">
      <StructuredData data={createIndianLawyersPointCookPageGraphSchema(indianLawyersPointCookFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Point Cook clients"
        title="Indian Lawyers in Point Cook"
        intro={
          <>
            <p>
              Bansal Lawyers is a Melbourne firm helping people in Point Cook and across Wyndham with family, divorce,
              criminal, civil, commercial and property matters. You can speak with us in English, Hindi or Punjabi, by
              phone, secure video or at our Collins Street office.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              You don&apos;t need to know which area of law applies. Tell us what&apos;s happened and we&apos;ll explain your
              options, any deadlines and what we can do from Melbourne when part of the problem sits in India.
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
            icon: "languages-speaking",
          },
          {
            label: "Family, Criminal, Civil, Commercial & Property Law",
            icon: "practice-areas",
          },
          {
            label: "Phone and video from Point Cook",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Point Cook"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families in Point Cook and Wyndham"
            body={
              <>
                <p style={proseLead}>
                  Point Cook sits in the City of Wyndham, and the legal problems that bring people to us often have family
                  at the centre. A marriage has ended. A business is owned by parents, brothers or cousins. There&apos;s a
                  flat or a block of land in India that nobody has sorted out. Many of the people we act for as{" "}
                  <Link href="/indian-lawyers-melbourne/">Indian lawyers in Melbourne</Link> are families and business
                  owners, and their questions tend to mix family, money and two countries.
                </p>
                <p style={proseBody}>
                  Some of those questions are answered by Australian law and some by Indian law. We advise on Australian
                  law only. If part of your matter sits in India, such as property or a case already filed there,
                  we&apos;ll tell you what we can do from Melbourne and when you&apos;ll also need a lawyer there.
                </p>
                <p style={proseBody}>
                  Court papers and contracts are written in English, but we go through them with you in the language
                  you&apos;re most comfortable in. You&apos;ll hear what the document says, what it means for you and what
                  happens next, without the legal jargon.
                </p>
                <p style={proseBody}>
                  For Point Cook residents, consultations can be by phone, secure video or at our Melbourne office. Family
                  members in India can join the call too, if you want them there.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services for Point Cook Clients"
            intro="Below are the main areas we help with. Each one starts with a short, direct answer, then explains what usually happens in Victoria. If your matter touches more than one area, which is common, we look at the whole picture rather than one piece of it."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Indian Family Lawyers in Point Cook</h3>
              <p>
                Family law deals with children, money and property when a relationship ends. If you&apos;re searching for{" "}
                <strong>Indian family lawyers in Point Cook</strong>, we can advise and act for you on parenting
                arrangements, property settlements and financial agreements. Most separated parents must try family
                dispute resolution, a form of mediation, before they can ask a court for parenting orders. Exceptions apply,
                including family violence and urgent cases. Anything you and your ex-partner agree can be written up as
                consent orders, which are court orders made on agreed terms. We also help people apply for or respond to a{" "}
                <Link href="/family-lawyers-melbourne/intervention-order-lawyer-melbourne/">
                  family violence intervention order
                </Link>
                . In Victoria, these are usually heard in the Magistrates&apos; Court. If you&apos;re in danger right now,
                call 000.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Indian Divorce Lawyers in Point Cook</h3>
              <p>
                A divorce is a court order that ends a marriage. It doesn&apos;t divide property or decide where children
                live. If you&apos;re looking for <strong>Indian divorce lawyers in Point Cook</strong>, we can check your
                eligibility and separation date and help you file your{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">divorce application</Link> correctly. You
                generally need to have been separated for at least 12 months and one day, and one of you must be an
                Australian citizen, regard Australia as your permanent home, or have lived here for the 12 months before you
                apply. Separating under the same roof can count, with extra paperwork. Parenting arrangements are decided
                separately, with the child&apos;s best interests at the centre. Married couples generally have 12 months from
                the day the divorce takes effect to apply to court for property orders, so it helps to speak to a{" "}
                <Link href="/family-lawyers-melbourne/property-settlement-lawyer-melbourne/">
                  property settlement lawyer
                </Link>{" "}
                early.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Point Cook</h3>
              <p>
                Being charged, or asked to attend a police interview, is stressful, and what you do first can matter. If you
                need <strong>Indian criminal lawyers in Point Cook</strong>, we can explain the charge, look at the evidence
                you&apos;ve been given and represent you in court. Police can ask for your name and address, but you can tell
                them you want to speak to a lawyer before you answer anything else. Bail rules in Victoria are strict and
                have changed in recent years, so current advice matters. Breaching an intervention order is also a criminal
                offence. If you have a court date coming up, try to speak to a{" "}
                <Link href="/criminal-lawyers-melbourne/">criminal lawyer</Link> before the court date rather than at the
                courtroom door. Depending on where the alleged offence happened, your matter may be heard at the Wyndham
                Law Courts in Werribee.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Indian Civil Lawyers in Point Cook</h3>
              <p>
                A civil dispute is a non-criminal disagreement, usually about money, a contract or property. If you&apos;re
                looking for <strong>Indian civil lawyers in Point Cook</strong>, we can help whether you&apos;re owed money
                or you&apos;ve been told you owe it. We start with the paperwork: the contract, the invoices and the messages.
                The next step is often a letter of demand, which says what&apos;s owed, why, and by when. If you need a{" "}
                <Link href="/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/">civil dispute lawyer</Link> to chase an
                unpaid invoice, negotiation usually comes before court. In Victoria, the Magistrates&apos; Court hears money
                claims up to $100,000, and contract claims generally have a six-year time limit. If court papers arrive,
                check the response deadline straight away, because it can be short.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Point Cook</h3>
              <p>
                Commercial law covers the legal side of owning or running a business.{" "}
                <strong>Indian commercial lawyers in Point Cook</strong> can review a contract before you sign, draft
                agreements and help when owners fall out. Many family businesses are run by parents, siblings or cousins,
                and trouble often starts when nobody wrote down who owns what. A{" "}
                <Link href="/commercial-lawyers-melbourne/">commercial lawyer</Link> handling a partnership or shareholder
                dispute usually starts with the agreement, the company records and the payments. In a general partnership,
                partners can generally be personally responsible for the business&apos;s debts, which is one reason to get
                the terms on paper early. We also advise on loan agreements and business sales, and we try to settle
                disputes sensibly before they reach a courtroom.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Indian Property Lawyers In Point Cook</h3>
              <p>
                Property law covers buying, selling and owning land or a home. If you want{" "}
                <strong>Indian property lawyers in Point Cook</strong>, we can act as your{" "}
                <Link href="/property-lawyers-melbourne/buying-property-lawyer-melbourne/">buying property lawyer</Link> and
                check the contract and section 32 statement before you commit. The section 32 statement is the seller&apos;s
                disclosure document, and the seller must give it to you before you sign. A{" "}
                <Link href="/blog/property-contract-review-victoria/">cooling-off period of three business days</Link>{" "}
                generally applies to private residential sales in Victoria, though not to auction purchases. We also help
                with property ownership disputes, and with property settlements where assets sit overseas. Those are
                covered in the next section.
              </p>
            </article>
          </div>
        </Section>

        <Section
          tone="warm"
          id="india-australia-matters"
          className="shepparton-india-australia-section shepparton-card-section"
        >
          <SectionHeader
            title="Legal Matters Involving India and Australia"
            intro="Marriages, property and family ties that cross borders raise their own questions. Australian courts apply Australian law, and what happens in India follows Indian law. Here's how the three most common situations work in practice."
          />
          <div className="shepparton-card-grid" role="list">
            <article className="shepparton-topic-card" role="listitem">
              <h3>Divorce In Australia After an Indian Marriage</h3>
              <p>
                Yes, you can generally divorce in Australia after an Indian marriage. The marriage needs to be recognised
                here, which generally means it was valid where it took place. You or your spouse must also meet the
                Australian citizenship or residence test, and you must have been separated for at least 12 months and one
                day. You file your marriage certificate, with a certified English translation if it isn&apos;t in English. A
                spouse living in India doesn&apos;t stop you from applying, but getting the court papers to them can take extra
                steps. The court&apos;s own steps for applying are set out on its{" "}
                <a
                  href="https://www.fcfcoa.gov.au/fl/divorce/apply-for-divorce"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  divorce application page
                </a>
                , and we can check your eligibility first.
              </p>
            </article>

            <article className="shepparton-topic-card" role="listitem">
              <h3>Recognition of Indian Divorce Orders in Australia</h3>
              <p>
                Often yes, but not automatically. Under section 104 of the Family Law Act, Australia can recognise a divorce
                granted overseas where you or your spouse had a qualifying link to that country when it was granted, such
                as living there or being a citizen. Recognition can be refused in some situations, for example where one
                spouse wasn&apos;t given a fair chance to take part. If you&apos;ve been divorced in India and now want to remarry or
                sort out property here, it helps to have the recognition question answered first. Bring the divorce papers
                and the date the decree took effect. An overseas divorce doesn&apos;t necessarily close off a property claim in
                Australia, and the time limits can work differently.
              </p>
            </article>

            <article className="shepparton-topic-card" role="listitem">
              <h3>Property and Financial Matters Involving India</h3>
              <p>
                Property in India can be part of an Australian property settlement. A flat, land or a share in a family
                business there can be counted alongside your Australian assets. The catch is enforcement. An Australian order
                binds you and your spouse, but it doesn&apos;t automatically change title records in India, and local steps may
                still be needed. That&apos;s why some clients need a lawyer in India as well. We advise on Australian law only,
                and we&apos;ll say early if part of your matter needs local advice. Bring ownership papers, valuations, bank
                details, and anything about family businesses. Time limits for property claims still apply, whether the asset
                is in Point Cook or in India.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers?"
            intro={
              <>
                People often search for the <strong>best Indian lawyer in Point Cook</strong>. We won&apos;t put a label
                like that on ourselves. What we can offer is clear advice, a team that works across several areas of law,
                and consultations that fit around your week.
              </>
            }
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                Legal problems rarely stay in one box. A separation can affect a visa, and a business dispute can turn into
                a property issue. Because our team works across six areas of law, including immigration, family, criminal,
                commercial, property and civil law, we can look at the full picture instead of one piece. You won&apos;t be sent
                to a new firm and asked to start your story again every time the issue shifts.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                Many of our clients married in India, own property there or run a business with relatives. You don&apos;t have
                to explain why family expectations or relatives overseas are part of the problem. When you&apos;re comparing{" "}
                <strong>Indian lawyers in Point Cook</strong>, it&apos;s worth asking who you&apos;ll actually speak to and in
                which language. Our principal lawyer, Ajay Bansal, advises in English, Hindi and Punjabi, and we go through
                English court documents with you.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Advice</h3>
              <p>
                We tell you where you stand, what could go wrong and what comes next. If there&apos;s a deadline or a court date,
                we point it out early so it doesn&apos;t catch you off guard. We&apos;ll also say so when a claim probably isn&apos;t
                worth the time and cost. We can&apos;t promise an outcome, a timeframe or a fee before we&apos;ve looked at your
                documents. We can promise a straight explanation in plain English.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Consultation Options</h3>
              <p>
                Point Cook residents don&apos;t have to travel into the city. You can{" "}
                <Link href="/contact/">book a phone or video consultation</Link>, or come to our Collins Street office if
                you&apos;d rather meet in person. Family members in India can join by phone or video too. Tell us your
                preferred language when you book, and let us know who else will be on the call. We&apos;ll check who&apos;s joining
                before we discuss your matter.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Legal Consultation"
            intro="Getting started is simple. You don't need a full file or a perfect summary. Here's how a first consultation usually works."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Contact Bansal Lawyers</h3>
              <p>
                Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>, or{" "}
                <Link href="/contact/">send an enquiry</Link> through the website. If you have a court date or a deadline,
                say so in your first message and call as well, because some time limits are short. You don&apos;t need to send
                confidential documents in your first message.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Explain Your Legal Requirements</h3>
              <p>
                Tell us briefly what&apos;s happened, which area of law it seems to fall under and whether any dates are coming
                up. If you&apos;re not sure, that&apos;s fine. Mention the language you&apos;d like to use and whether a relative in India
                will join. We&apos;ll let you know if we can help, or if you&apos;d be better served by a different lawyer, including
                one in India.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Prepare Relevant Documents</h3>
              <p>
                Bring what you have. Missing papers aren&apos;t a reason to put off the call. Depending on your matter, that
                might include:
              </p>
              <ul className="points-list" style={{ marginTop: "1rem" }}>
                {consultationDocuments.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ marginTop: "1rem" }}>A rough timeline of key dates helps too.</p>
            </article>
            <article className="service-text-block">
              <h3>Discuss the Next Steps</h3>
              <p>
                After the first conversation, we&apos;ll explain your options, any time limits and what we&apos;d do next. Then
                it&apos;s up to you. Point Cook residents can arrange a phone, secure video or Melbourne office consultation.
                When you book, we confirm the consultation fee before any work starts.
              </p>
              <p style={{ marginTop: "1rem", color: "var(--ink-secondary)", lineHeight: 1.7 }}>
                <strong style={{ color: "var(--navy-950)" }}>{businessDetails.name}</strong>
                <br />
                {businessDetails.address}
                <br />
                Phone: <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a>
                <br />
                Mobile: <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>
                <br />
                Email: <a href={businessDetails.emailMailto}>{businessDetails.email}</a>
                <br />
                Hours: Monday to Friday, 9:30 am to 6:00 pm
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

        <Section tone="warm" id="faqs">
          <Faq
            items={indianLawyersPointCookFaqs}
            title="FAQs About Indian Lawyers in Point Cook"
            subtitle=""
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Speak With Bansal Lawyers"
        text={
          <>
            <p>
              If you&apos;re in Point Cook and you&apos;re not sure where to start, call us. Tell us what&apos;s happened and
              we&apos;ll explain your options in English, Hindi or Punjabi, without jargon.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              You can speak to us by phone, secure video or at our Melbourne CBD office, and family in India can join too.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a> to arrange a consultation. The sooner you
              ask, the more options you usually have.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Point Cook",
          "Family, divorce, criminal, civil, commercial and property law",
        ]}
      />

      <Section tone="warm" id="office">
        <Container>
          <div className="location-grid">
            <div>
              <span className="eyebrow">Melbourne CBD</span>
              <h2>Our Melbourne Office</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)" }}>
                Level 8, 278 Collins Street, Melbourne VIC 3000, between Swanston and Elizabeth Streets. Trams on Collins
                Street stop nearby.
              </p>
              <p style={{ color: "var(--ink-secondary)", lineHeight: "1.7", marginTop: "1rem" }}>
                Most Point Cook clients start by phone or secure video. When you&apos;d like to meet in person, book a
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