import type { Metadata } from "next";
import Link from "next/link";
import { ClientTestimonialsCarousel } from "@/components/sections/ClientTestimonialsCarousel";
import { GoogleReviewSummaryBadge } from "@/components/sections/GoogleReviewSummaryBadge";
import { ImageTextSection } from "@/components/sections/ImageTextSection";
import { StructuredData } from "@/components/seo";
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
import { indianLawyersGeelongFaqs } from "@/lib/indian-lawyers-geelong-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createMetadata } from "@/lib/metadata";
import {
  createIndianLawyersGeelongPageGraphSchema,
  INDIAN_LAWYERS_GEELONG_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_GEELONG_PAGE_TITLE,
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

const chooseLawyerPoints = [
  "Experience in your type of matter, not just general experience",
  "Qualifications, and whether they hold a current practising certificate",
  "Clear explanations without jargon, in a language you're comfortable in",
  "Straight answers about fees before you commit",
  "Honesty about what they can and can't do",
];

const consultationSteps: ProcessItem[] = [
  {
    title: "Contact Bansal Lawyers",
    description: `Call us on ${businessDetails.nationalLine} or book a time online. Choose a phone call, secure video or a visit to our Melbourne CBD office.`,
  },
  {
    title: "Explain Your Legal Requirements",
    description:
      "Tell us briefly what has happened, what help you need and any deadlines or court dates coming up. A close date can change what we do first.",
  },
  {
    title: "Prepare Relevant Documents",
    description:
      "Gather what you have: agreements, court papers, letters or emails, identification and any other records about your matter. They don't need to be perfectly organised.",
  },
  {
    title: "Discuss the Next Steps",
    description:
      "We'll explain the legal process, your options, what could happen next and any fees that apply, so you can decide what to do and when.",
  },
];

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_GEELONG_PAGE_TITLE,
  description: INDIAN_LAWYERS_GEELONG_PAGE_DESCRIPTION,
  path: "/indian-lawyers-geelong",
  keywords: [
    "Indian Lawyers Geelong",
    "Indian Lawyer Geelong",
    "Hindi Speaking Lawyer Geelong",
    "Punjabi Speaking Lawyer Geelong",
    "Indian Family Lawyers Geelong",
    "Indian Criminal Lawyers Geelong",
    "Indian Commercial Lawyers Geelong",
    "Divorce Lawyer Geelong",
  ],
});

export default function IndianLawyersGeelongPage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Indian Lawyers in Geelong" }];

  return (
    <div className="family-landing-page indian-lawyers-geelong-page">
      <StructuredData data={createIndianLawyersGeelongPageGraphSchema(indianLawyersGeelongFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Geelong clients"
        title="Indian Lawyers in Geelong"
        intro={
          <>
            <p>
              If you live in Geelong and need legal help, you don&apos;t have to work out where to start on your own.
              Bansal Lawyers is a Victorian firm that assists individuals, families and business owners with family,
              divorce, criminal, civil, commercial and property matters. If you&apos;re searching for{" "}
              <strong>Indian lawyers in Geelong</strong>, we offer advice in English, Hindi and Punjabi, by phone or
              secure video, so you can speak to us from home.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              We&apos;re based in Melbourne&apos;s CBD, and we&apos;ll be upfront about that. Most Geelong clients start
              with a phone or video call. If you&apos;d rather meet face to face, you can visit us in the city.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Legal problems rarely turn up one at a time. A separation can bring parenting questions, a property split
              and sometimes a court date. A business disagreement can become a debt claim. Whatever you&apos;re facing,
              we&apos;ll talk through how we can help, how it works and what to have ready for your first conversation.
            </p>
          </>
        }
        primaryAction={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        aside={<HeroBookingPlaceholder defaultPracticeArea="family" turnstileSiteKey={turnstileSiteKey} />}
      />

      <TrustBar
        items={[
          "English, Hindi and Punjabi",
          "Family, Criminal, Civil, Commercial & Property Law",
          "Phone and video from Geelong",
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Geelong"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families and business owners in Geelong and Victoria"
            body={
              <>
                <p style={proseLead}>
                  People come to us with all sorts of problems. A couple separates and needs to sort out the kids and
                  the house. Someone is charged after a traffic stop. A business owner is chasing an unpaid invoice, or
                  a partner has stopped talking.
                </p>
                <p style={proseBody}>
                  What helps most is plain advice that fits your situation. We explain your options, what could happen
                  next and what each path may cost you in time and stress. Some matters also have a link to India, such
                  as a marriage registered there, family property back home or relatives overseas who want to follow
                  along. We take that into account where it matters.
                </p>
                <p style={proseBody}>
                  We don&apos;t assume every Indian family has the same needs, though. Two clients with the same
                  background can want very different things from their lawyer, so we start by listening to what you want.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services in Geelong"
            intro="We act in six areas of law that often affect families and business owners. Here's what we can help with in each one, and when it's worth getting advice early. Start with the one that matches your situation. If your problem crosses two areas, which is common, we can look at both in the same conversation."
          />
          <div className="service-detail-grid geelong-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Family Lawyers for Indian Families in Geelong</h3>
              <p>
                When a relationship ends or a family dispute needs sorting out, it helps to talk to{" "}
                <strong>Indian family lawyers in Geelong</strong> who can explain where you stand. That can mean
                separation, a disagreement about the children, a property settlement or a financial agreement. We also
                advise on family violence and intervention orders, which can feel overwhelming when you&apos;re thinking
                about safety as well as the kids.
              </p>
              <p>
                A good family lawyer explains where you stand before you decide anything. We help you understand your
                options, negotiate an agreement where that&apos;s realistic, and{" "}
                <Link href="/family-lawyers-melbourne/child-custody-lawyer-melbourne/">
                  work out parenting arrangements
                </Link>{" "}
                that put the children first. Plenty of families reach an agreement without a final hearing, and consent
                orders can make that agreement binding once the court approves them. If it can&apos;t be settled, we can
                prepare your case and represent you in court.
              </p>
              <p>
                If you&apos;re not sure where you stand, talk to us before you make any big decisions about the house,
                the children or money.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Divorce Lawyers in Geelong</h3>
              <p>
                If you married in India but now live in Australia, <strong>Indian divorce lawyers in Geelong</strong>{" "}
                can explain how divorce works here. You can generally apply here if the marriage is recognised in
                Australia and you meet the court&apos;s rules, including at least 12 months and one day of separation
                and a connection to Australia. You&apos;ll need your marriage certificate too, with an English translation
                if needed. The court explains{" "}
                <a
                  href="https://www.fcfcoa.gov.au/fl/divorce/who-can-apply"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  who can apply for a divorce
                </a>{" "}
                on its website.
              </p>
              <p>
                A divorce only ends the marriage. It doesn&apos;t decide parenting arrangements or divide property.
                Those are separate issues with their own steps, and property claims generally have to be started within
                12 months of the divorce taking effect.
              </p>
              <p>
                If you&apos;re{" "}
                <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">thinking of filing for divorce</Link>, or
                you were divorced overseas, we can look at your situation and explain what applies. Whether an overseas
                divorce is recognised in Australia depends on the legal requirements being met, so it needs checking
                against your facts.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Geelong</h3>
              <p>
                Being questioned, arrested or{" "}
                <Link href="/criminal-lawyers-melbourne/">charged with an offence</Link> is stressful, and it helps to
                have someone explain what&apos;s happening in plain language. That&apos;s where{" "}
                <strong>Indian criminal lawyers in Geelong</strong> can step in.
              </p>
              <p>
                We can advise before a police interview, prepare a bail application, and appear for you in court. We
                also act in traffic matters, including licence suspensions and drink driving, and in matters involving
                intervention orders and family violence charges.
              </p>
              <p>
                Getting advice early matters. What you say to police, and when, can affect how a case unfolds, so
                it&apos;s best to speak to a lawyer before you give a formal interview.
              </p>
              <p>
                We can&apos;t promise any particular result, and nobody honest can. What we can do is explain the
                charge, your options and what to expect at each stage, so you&apos;re not facing court or the police
                interview blind. Call us as soon as you can, even if your first hearing is weeks away.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Civil and Debt Dispute Lawyers in Geelong</h3>
              <p>
                Not every dispute is criminal or about family law. If a contract wasn&apos;t honoured, you&apos;re owed
                money, a property disagreement has stalled or a claim is heading to court,{" "}
                <strong>Indian civil lawyers in Geelong</strong> can help individuals, families and businesses see where
                they stand.
              </p>
              <p>
                A civil lawyer starts by looking at the facts and the paperwork. From there, we explain your rights, what
                outcome is realistic and what your options are. That might be a letter of demand, negotiation, mediation or
                a claim in a court or tribunal.
              </p>
              <p>
                Money disputes are a good example. If you&apos;re owed money, or you&apos;re being chased for a{" "}
                <Link href="/civil-lawyers-melbourne/debt-dispute-lawyer-melbourne/">disputed debt</Link>, the contract,
                invoices and messages usually decide who is in the stronger position. Keep everything, and bring it to
                your first call.
              </p>
              <p>Many disputes can be resolved without a hearing, but it helps to know where you stand before you reply to the other side.</p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Geelong</h3>
              <p>
                If you&apos;re a business owner, entrepreneur or partner, legal questions come up sooner or later, and{" "}
                <strong>Indian commercial lawyers in Geelong</strong> can help with contracts, shareholder and partnership
                matters, buying or selling a business, and disputes when a deal goes wrong.
              </p>
              <p>
                Most business disputes start with something that was never written down. If you&apos;re going into
                business with someone, it&apos;s far safer to{" "}
                <Link href="/commercial-lawyers-melbourne/partnership-agreement-lawyer-melbourne/">
                  put a partnership agreement in writing
                </Link>{" "}
                at the start, while everyone still gets along. It sets out who does what, how profits are shared and what
                happens if someone wants out.
              </p>
              <p>
                If a dispute has already started, we can review the agreements, explain your position and look at
                settlement before it gets expensive. Where a dispute needs to go further, we can also advise on court
                proceedings.
              </p>
              <p>
                Timely advice usually costs less than fixing a problem later, whether that&apos;s a contract before you
                sign it or a disagreement before it hardens.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Property and Conveyancing Lawyers in Geelong</h3>
              <p>
                Contract problems, ownership disagreements and disputes with buyers, sellers, landlords or tenants can
                turn tense fast. <strong>Indian property lawyers in Geelong</strong> can help with the legal side,
                including transfers between family members or co-owners.
              </p>
              <p>
                If you&apos;re <Link href="/property-lawyers-melbourne/">buying or selling a property</Link>, we can
                review the contract of sale and the Section 32 vendor statement. Property settlement after a separation is
                a family law matter and is handled separately from standard conveyancing.
              </p>
              <p>
                If you&apos;re not sure which of these fits your situation, describe what&apos;s happened and we&apos;ll
                point you to the right area of law.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="india-australia-matters">
          <div style={{ maxWidth: "52rem" }}>
            <h2>Legal Matters Involving India and Australia</h2>
            <p style={proseLead}>
              Some legal problems sit in both countries at once. A marriage registered in India, a divorce that happened
              there, owning land or savings in India, or family affected by a will or inheritance can all raise questions
              on both sides.
            </p>
            <p style={proseBody}>
              The rules from each country may apply to different parts of the problem. An Australian court might consider
              overseas property in a settlement, but enforcing an order in India is a separate question. We don&apos;t
              gloss over that; we explain what Australian law can do and what it can&apos;t.
            </p>
            <p style={proseBody}>
              We advise on Australian law. If Indian law is involved too, we&apos;ll say so early and can coordinate with
              an appropriately qualified practitioner there when that helps.
            </p>
            <p style={proseBody}>
              Mention any overseas angle when you call. It changes what documents we need and sometimes what you should do
              first. Advice is available in English, Hindi and Punjabi — tell us your preferred language when you book.
            </p>
          </div>
        </Section>

        <Section tone="warm" id="how-to-choose">
          <div className="contact-intro-grid">
            <div className="contact-intro-main">
              <h2>How to Choose the Best Indian Lawyer in Geelong</h2>
              <p style={proseLead}>
                Finding the <strong>best Indian lawyer in Geelong</strong> really means finding the right lawyer for your
                problem. Here&apos;s what to check:
              </p>
              <p style={proseBody}>
                Ask these questions at the first call, and speak to more than one lawyer if you like. Bansal Lawyers is one
                option for talking through a family, criminal, civil, commercial or property matter. We&apos;d rather you
                leave with a clear picture than feel pushed to sign up.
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

        <Section tone="white" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers in Geelong"
            intro="We won't call ourselves the best. Here's what you get when you call: clear advice, a lawyer who listens and a plan you can follow."
          />
          <div className="service-detail-grid geelong-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                Your problem might touch more than one area of law. A separation can involve family law, property and
                sometimes a criminal charge. We help you work out which area fits first, so you know who to speak to and
                what to bring.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                We take cultural and family considerations seriously, including matters that involve both India and
                Australia. We don&apos;t assume what any client needs. We ask, listen and explain things respectfully, in
                English, Hindi or Punjabi, whichever you prefer.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Legal Advice</h3>
              <p>
                You&apos;ll get plain explanations of your options, how the process works and what could come next, shaped
                around your situation. We don&apos;t guarantee outcomes, because no honest lawyer can, but we do tell you
                where you stand.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Consultation Options for Geelong Clients</h3>
              <p>
                Geelong clients can speak to us by phone or secure video, from home or work. If you&apos;d like to meet in
                person, our office is in Melbourne&apos;s CBD. Just tell us which suits you best.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Legal Consultation in Geelong"
            intro="Getting started is simple. Here's how a first conversation works, step by step."
          />
          <ProcessSteps items={consultationSteps} columns={4} />
        </Section>

        <Section tone="white" id="meet-ajay" className="geelong-meet-ajay-section">
          <ImageTextSection
            title="Meet Ajay Bansal, Principal Lawyer"
            imageSrc="/images/team/ajay-bansal-director.webp"
            imageAlt="Ajay Bansal - Director and Principal Lawyer at Bansal Lawyers"
            portraitImage
            body={
              <>
                <p>
                  <Link href="/about/ajay-bansal/">Ajay Bansal</Link> is the founder, Director and Principal Lawyer of
                  Bansal Lawyers. He has seven years of experience, and he advises on family, criminal, civil, commercial
                  and property matters. He appears in Victorian and federal courts and acts for clients across Australia,
                  including Geelong.
                </p>
                <p>
                  Ajay speaks English, Hindi and Punjabi, and consults in person at the Melbourne CBD office or by phone
                  and video. He aims to help clients make informed decisions without ambiguity or delay — explaining the
                  legal position clearly before asking you to choose a path.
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

        <Section tone="warm" id="geelong-map">
          <Container>
          <div className="location-grid">
            <div>
              <span className="eyebrow">Serving Geelong</span>
              <h2>Consultations for Geelong Clients</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.7", color: "var(--ink)" }}>
                We assist clients across Geelong and surrounding areas by phone, secure video and in-person meetings at
                our Collins Street office in the Melbourne CBD.
              </p>
              <address style={{ fontStyle: "normal", margin: "1.5rem 0", color: "var(--navy-950)", fontWeight: 600 }}>
                Level 8, 278 Collins Street,
                <br />
                Melbourne VIC 3000
              </address>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <ButtonLink href="/contact" variant="primary">
                  Book a Consultation
                </ButtonLink>
                <ButtonLink
                  href="https://www.google.com/maps/dir/?api=1&destination=Geelong+VIC+3220"
                  variant="secondary"
                >
                  Directions to Geelong
                </ButtonLink>
              </div>
            </div>
            <div className="office-map-frame" aria-label="Map of Geelong Victoria">
              <iframe
                title="Geelong Victoria map"
                src="https://maps.google.com/maps?q=Geelong,+VIC+3220&t=&z=11&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          </Container>
        </Section>

        <Section tone="white" id="faqs">
          <Faq
            items={indianLawyersGeelongFaqs}
            title="FAQs About Indian Lawyers in Geelong"
            subtitle="Common questions from Geelong clients before they book."
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="speak-with-us"
        title="Book a Consultation with Bansal Lawyers"
        text={
          <>
            <p>
              If something is weighing on you, a conversation is a good first step. Call us on{" "}
              <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <Link href="/contact/">get in touch through the website</Link>. We assist with family, divorce, criminal,
              civil, commercial and property matters, with advice in English, Hindi and Punjabi. We&apos;ll listen first
              and explain your options plainly.
            </p>
            <p style={{ marginTop: "1rem" }}>
              <strong>Office:</strong> {businessDetails.address}
              <br />
              <strong>Phone:</strong>{" "}
              <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a>
              <br />
              <strong>Mobile:</strong> <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>
              <br />
              <strong>Hours:</strong> {officeHoursDescription} Melbourne time
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Geelong",
          "Family, criminal, civil, commercial and property law",
        ]}
      />
    </div>
  );
}