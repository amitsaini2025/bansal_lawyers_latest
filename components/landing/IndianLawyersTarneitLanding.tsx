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
import { indianLawyersTarneitFaqs } from "@/lib/indian-lawyers-tarneit-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { createIndianLawyersTarneitPageGraphSchema } from "@/lib/schema";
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

const divorceAfterIndianMarriageSteps = [
  "Count 12 months from separation. Living under one roof can count, with extra evidence.",
  "Get your marriage certificate. If it isn't in English, you'll need a translation and the translator's affidavit (sworn statement).",
  "Apply jointly, or on your own.",
  "In a sole application, serve your spouse at least 28 days before the hearing, or 42 days if they're overseas.",
  "Wait for the order, which usually takes effect one month and one day after it's made.",
] as const;

const indiaPropertyRows = [
  {
    question: "Can Indian assets be counted?",
    position: "Yes, they can form part of the property pool",
  },
  {
    question: "Does an Australian order change Indian title?",
    position: "No, local steps may be needed",
  },
  {
    question: "Time limit for married couples",
    position: "Generally 12 months from when an Australian divorce takes effect",
  },
] as const;

const areaHelpPoints = [
  "Family pressures: we give you room to explain the relatives, the gifts and the history.",
  "Plain advice: your options, the risks and the next step, without the jargon.",
  "Your language: English, Hindi or Punjabi, though court documents stay in English.",
  "Your choice of meeting: in person in Melbourne, by phone or on video.",
] as const;

type IndianLawyersTarneitLandingProps = {
  includeStructuredData?: boolean;
  isReviewPreview?: boolean;
};

export function IndianLawyersTarneitLanding({
  includeStructuredData = true,
  isReviewPreview = false,
}: IndianLawyersTarneitLandingProps) {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: isReviewPreview ? "Indian Lawyers in Tarneit (review)" : "Indian Lawyers in Tarneit" },
  ];

  return (
    <div className="family-landing-page indian-lawyers-ballarat-page indian-lawyers-tarneit-page">
      {isReviewPreview ? (
        <div className="tarneit-review-banner" role="status">
          <p>
            <strong>Content review preview</strong> — this URL is not indexed. After approval, use the live page at{" "}
            <Link href="/indian-lawyers-tarneit/">/indian-lawyers-tarneit</Link>.
          </p>
        </div>
      ) : null}
      {includeStructuredData ? (
        <StructuredData data={createIndianLawyersTarneitPageGraphSchema(indianLawyersTarneitFaqs)} />
      ) : null}

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Tarneit clients"
        title="Indian Lawyers in Tarneit"
        intro={
          <>
            <p>
              Looking for <strong>Indian Lawyers in Tarneit</strong> who&apos;ll explain things in words you actually
              use? Bansal Lawyers is a Melbourne firm helping individuals and families with family, divorce, criminal,
              civil, commercial and property matters. You can talk to us in English, Hindi or Punjabi. Our office is on
              Collins Street in the CBD, and if the trip from Tarneit is hard to fit in, we can meet by phone or secure
              video.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Maybe you&apos;ve separated and don&apos;t know what happens to the house. Maybe the police have called,
              an invoice hasn&apos;t been paid, or you&apos;re about to sign a contract you don&apos;t fully follow.
              You don&apos;t need to know which area of law it falls under. Just tell us what&apos;s happened.
              We&apos;ll explain where you stand, what your choices are and whether any date needs attention first. If
              part of the problem sits in India, such as family land or a divorce granted there, we&apos;ll say what we
              can do from Melbourne and when you may need local advice too.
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
            label: "Phone and video from Tarneit",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Assistance for the Indian Community in Tarneit"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families in Tarneit and Wyndham"
            body={
              <>
                <p style={proseLead}>
                  A legal problem in an Indian family rarely stays in one box. A separation might involve a flat in
                  Punjab, money from your parents and a house in Tarneit still under mortgage. A business quarrel might
                  be with your own cousin.
                </p>
                <p style={proseBody}>
                  We start by listening. Who&apos;s involved? What&apos;s been signed? Is there a date you&apos;re
                  worried about? Then we tell you what Australian law says, what it can&apos;t fix, and where you may
                  need a lawyer in India too.
                </p>
                <p style={proseBody}>Here&apos;s how we can help Tarneit residents:</p>
                <ul className="points-list" style={{ marginTop: "1rem" }}>
                  {areaHelpPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Our Legal Services for Tarneit Clients"
            intro="Pick the area closest to your problem. Not sure which one fits? That's fine. Tell us what happened and we'll help you sort it out."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Indian Family Lawyers in Tarneit</h3>
              <p>
                Children, money and safety are often the first worries after a relationship breaks down, and they&apos;re
                usually why people search for <strong>Indian Family Lawyers in Tarneit</strong>. For children, the law
                looks at their best interests, so there&apos;s no automatic equal split of decision-making. Most parents
                need to try family dispute resolution (a type of mediation) before asking a court to decide, unless an
                exception applies, such as family violence or urgency.
              </p>
              <p>
                Still working out where the children will live? A{" "}
                <Link href="/family-lawyers-melbourne/child-custody-lawyer-melbourne/">child custody lawyer</Link> can
                explain your options. An agreement can be made into consent orders, which the court approves. Money can
                be settled that way too, or through a private financial agreement, where each of you needs independent
                legal advice.
              </p>
              <p>
                Family violence matters can&apos;t wait. Call 000 if you&apos;re in danger. An{" "}
                <Link href="/family-lawyers-melbourne/intervention-order-lawyer-melbourne/">
                  intervention order lawyer
                </Link>{" "}
                can help you apply for an order or respond to one.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Indian Divorce Lawyers in Tarneit</h3>
              <p>
                Can you apply yet? That&apos;s the first thing <strong>Indian Divorce Lawyers in Tarneit</strong> should
                check with you. You need 12 months of separation. You or your spouse must also be an Australian citizen,
                be domiciled here (treat it as your permanent home), or have ordinarily lived here for the 12 months
                before filing.
              </p>
              <p>
                Married in India? You can usually still apply. Divorced in India already? Australia may recognise that
                order, so check before filing again.
              </p>
              <p>
                The divorce only ends the marriage. It doesn&apos;t divide your property or settle parenting. Those need
                their own agreement or orders, and you can start on them straight after separation. When you&apos;re
                ready, a <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">divorce lawyer</Link> can
                prepare the application and explain how your spouse must be given the papers.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Tarneit</h3>
              <p>
                Police want to speak with you? Get advice first. You generally need to give your name and address when
                lawfully asked, but you can usually choose not to answer other questions. If you&apos;re in custody, you
                can usually try to contact a lawyer before questioning.
              </p>
              <p>
                A charge sheet can be hard to make sense of. Help from <strong>Indian Criminal Lawyers in Tarneit</strong>{" "}
                should start with reading it together, then checking the evidence and preparing for court. Intervention
                order breaches are criminal charges too. For Tarneit, matters are often listed at the Wyndham Law Courts,
                17 Basalt Road, Werribee, but go by your own court papers.
              </p>
              <p>
                If a family member is in custody, speak with a{" "}
                <Link href="/criminal-lawyers-melbourne/bail-application-lawyer-melbourne/">
                  bail application lawyer
                </Link>{" "}
                quickly. Some charges carry a tougher test, and nobody can promise release. Don&apos;t miss a court date.
                The court can issue a warrant if you do.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Indian Civil Lawyers in Tarneit</h3>
              <p>
                Someone owes you money. Or someone says you owe them. Either way, the paperwork comes first.{" "}
                <strong>Indian Civil Lawyers in Tarneit</strong> can tell you much more with contracts, invoices, bank
                records and messages in front of them. WhatsApp chats count, so don&apos;t delete them.
              </p>
              <p>
                Often a clear letter or a negotiated payment plan sorts things out. For an unpaid or disputed invoice, a{" "}
                <Link href="/civil-lawyers-melbourne/debt-dispute-lawyer-melbourne/">debt dispute lawyer</Link> can step
                in before it grows into a bigger fight. If the argument is about what was promised, such as late, faulty
                or unfinished work, you may need a{" "}
                <Link href="/civil-lawyers-melbourne/contract-dispute-lawyer-melbourne/">
                  contract dispute lawyer
                </Link>
                . If it does reach court, the Magistrates&apos; Court of Victoria hears money claims up to $100,000.
              </p>
              <p>
                Watch the clock. Contract and debt claims generally have a six-year limit, though some differ. A court
                complaint moves much faster: you generally have 21 days after it&apos;s served to file a defence. Ignore
                it, and judgement can be entered against you.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Tarneit</h3>
              <p>
                Family businesses often run on trust. That&apos;s lovely, until one person wants out and nothing was
                written down. That&apos;s often when owners start looking for{" "}
                <strong>Indian Commercial Lawyers in Tarneit</strong>, whether the trouble is a partnership split, a
                shareholder disagreement, a supply arrangement or another business contract.
              </p>
              <p>
                Before you sign, we can explain what you&apos;re promising, especially any personal guarantee (your own
                promise to pay if the business can&apos;t). Already in business with family? A{" "}
                <Link href="/commercial-lawyers-melbourne/shareholder-agreement-lawyer-melbourne/">
                  shareholder agreement lawyer
                </Link>{" "}
                can put the rules on paper, including who decides what, how someone leaves and how their share is valued.
              </p>
              <p>
                If a dispute has started, bring the agreements, company records and bank statements. We&apos;ll look at
                what was agreed, what really happened, and whether negotiation or mediation could settle it before
                anyone goes to court.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Indian Property Lawyers in Tarneit</h3>
              <p>
                Buying a home in Tarneit? Speak to <strong>Indian Property Lawyers in Tarneit</strong> before you sign,
                not after. The seller must give you a Section 32 statement (their disclosure about the property) first.
                Under the{" "}
                <Link href="/blog/property-contract-review-victoria/">Section 32 disclosure rules</Link>, a contract may
                not bind you if that statement is missing, incomplete or inaccurate.
              </p>
              <p>
                Private residential sales generally give you three clear business days to cool off. Auctions
                don&apos;t, and there are other exceptions. So ask a{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  property contract review lawyer
                </Link>{" "}
                to go through the contract and Section 32 early.
              </p>
              <p>
                We also help when co-owners disagree about who owns what, or what happens on a sale. And if you&apos;re
                separating, property overseas can form part of the settlement. List it, even if it&apos;s in a
                parent&apos;s village and you haven&apos;t seen it in years.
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
            intro="Two countries, two sets of rules. An Australian lawyer can explain the Australian side, but some steps in India need Indian advice. It helps to know which is which early."
          />
          <div className="shepparton-card-grid tarneit-india-australia-grid" role="list">
            <article className="shepparton-topic-card" role="listitem">
              <h3>Divorce in Australia After an Indian Marriage</h3>
              <p>
                Yes, you can generally divorce in Australia after marrying in India, if the marriage is recognised here
                and you meet the connection test. The usual steps are:
              </p>
              <ol className="shepparton-civil-path-list tarneit-india-australia-steps">
                {divorceAfterIndianMarriageSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>
                The court filing fee is $1,170, or $390 if you qualify for the reduced fee, from 1 July 2026. Check{" "}
                <a
                  href="https://www.fcfcoa.gov.au/fl/divorce/apply-for-divorce"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  the court&apos;s divorce requirements
                </a>{" "}
                before filing, as details change.
              </p>
            </article>

            <article className="shepparton-topic-card" role="listitem">
              <h3>Recognition of Indian Divorce Orders in Australia</h3>
              <p>
                An Indian divorce is often recognised in Australia, without you applying for a second one. The test sits
                in section 104 of the Family Law Act 1975. In short, there needs to be a proper link to India when the
                case began there, such as either spouse&apos;s residence, domicile or nationality, with some extra
                conditions in certain cases.
              </p>
              <p>
                Recognition can be refused. The big reason is unfairness, for example, if one spouse never had notice of
                the case or a real chance to respond. It can also be refused on public policy grounds.
              </p>
              <p>
                Bring the decree, any earlier court papers, proof of how notice was given and certified translations.
                Planning to remarry, lodge a partner visa or divide property? Get the decree checked first. Don&apos;t
                assume a signed family or community settlement is the same as a court divorce.
              </p>
            </article>

            <article
              className="shepparton-topic-card tarneit-india-australia-property-card"
              role="listitem"
            >
              <h3>Property and Financial Matters Involving India</h3>
              <p>
                An Australian court can take Indian property into account. That could be land, a flat, bank accounts or a
                share in a family business. Both sides must give full and honest financial disclosure.
              </p>
              <div className="tarneit-india-property-table-wrap">
                <table className="tarneit-india-property-table">
                  <thead>
                    <tr>
                      <th scope="col">Question</th>
                      <th scope="col">General position</th>
                    </tr>
                  </thead>
                  <tbody>
                    {indiaPropertyRows.map((row) => (
                      <tr key={row.question}>
                        <th scope="row">{row.question}</th>
                        <td>{row.position}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Timing after an overseas divorce can work differently, so ask early. The court can also consider the
                economic effect of family violence.
              </p>
              <p>
                Need to deal with land back home without flying over? You may be able to{" "}
                <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
                  appoint someone in India
                </Link>{" "}
                under a power of attorney. It lets them act for you, but it doesn&apos;t transfer ownership by itself.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="why-choose">
          <SectionHeader
            title="Why Choose Bansal Lawyers?"
            intro={
              <>
                You want to feel heard, and you want straight answers. Here&apos;s what you can expect if you&apos;re
                comparing <strong>Indian Lawyers in Tarneit</strong> and nearby.
              </>
            }
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Legal Guidance Across Multiple Practice Areas</h3>
              <p>
                One problem can touch several areas of law. A separation may involve a mortgage, a family company and an
                intervention order at once. Our team works across family, criminal, civil, commercial and property law,
                so we can look at how one step affects another before you take it. You won&apos;t have to start from
                scratch each time.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understanding the Needs of the Indian Community</h3>
              <p>
                Jewellery given at the wedding. Money your parents sent for the deposit. In-laws who want a say. These
                details matter to you, so tell us. If you&apos;ve typed <strong>Best Indian Lawyer in Tarneit</strong>{" "}
                into a search bar, try a simple test: does the lawyer listen, explain the Australian rules clearly and
                admit what they can&apos;t do from here?
              </p>
            </article>
            <article className="service-text-block">
              <h3>Clear Communication and Practical Legal Advice</h3>
              <p>
                We explain your position in everyday English, or in Hindi or Punjabi. You&apos;ll hear the options, the
                weak spots and the likely next step. If something isn&apos;t worth fighting about, we&apos;ll say so. We
                can&apos;t promise a result, because every matter turns on its facts, but you&apos;ll know where you
                stand before deciding anything.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Flexible Consultation Options</h3>
              <p>
                Work shifts, school pick-up and the trip into the city don&apos;t always line up. You can visit our
                Collins Street office, take the call from home or join by secure video. Family members in India can join
                too, if you want them there. Just tell us beforehand, so we can check who&apos;s on the call and protect
                your privacy.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="warm" id="consultation">
          <SectionHeader
            title="How to Arrange a Legal Consultation"
            intro="Booking is simple. You don't need a perfect file or the right legal words. Four steps will get you started."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Contact Bansal Lawyers</h3>
              <p>
                Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
                <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, email{" "}
                <a href={businessDetails.emailMailto}>{businessDetails.email}</a>, or{" "}
                <Link href="/contact/">book an appointment</Link> online. Our office is at Level 8, 278 Collins Street,
                Melbourne VIC 3000, open Monday to Friday, 9:30am to 6pm.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Explain Your Legal Requirements</h3>
              <p>
                Tell us in a few lines what&apos;s happened and what you want sorted. Mention any court date, police
                contact, settlement date or deadline straight away. Ask for Hindi or Punjabi when you book. Say whether
                you&apos;d like a phone, secure video or Melbourne office consultation.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Prepare Relevant Documents</h3>
              <p>
                Gather what you have: ID, court or police papers, your marriage certificate, contracts, bank statements,
                property records and messages. A short timeline with dates helps a lot. Missing something? Come anyway.
                We&apos;ll tell you what else to find and what can wait.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Discuss the Next Steps</h3>
              <p>
                At the meeting, we&apos;ll go through the facts, the risks and your choices. Ask about likely costs and
                timing too. Then you decide whether to go ahead. If there&apos;s an urgent date, we&apos;ll point it out
                first, so it doesn&apos;t sneak up on you.
              </p>
            </article>
          </div>
        </Section>

        {isReviewPreview ? (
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
        ) : null}

        <Section tone="warm" id="faqs">
          <Faq
            items={indianLawyersTarneitFaqs}
            title="FAQs About Indian Lawyers in Tarneit"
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
          <p>
            Don&apos;t sit with a worrying letter, court date or family problem on your own. If you&apos;re looking for{" "}
            <strong>Indian Lawyers in Tarneit</strong>, talk with us in English, Hindi or Punjabi. Call{" "}
            <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> to arrange a phone, secure video
            or Melbourne office consultation. Bring what you have. We&apos;ll go through it together, explain your
            options plainly and help you decide what to do next.
          </p>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.nationalLine}`, href: businessDetails.nationalLineTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Tarneit",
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
                Most Tarneit clients start by phone or secure video. When you&apos;d like to meet in person, book a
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