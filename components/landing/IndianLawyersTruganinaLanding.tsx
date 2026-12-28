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
import { indianLawyersTruganinaFaqs } from "@/lib/indian-lawyers-truganina-faqs";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";
import { INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH } from "@/lib/indian-lawyers-truganina-seo";
import { createIndianLawyersTruganinaPageGraphSchema } from "@/lib/schema";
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

const truganinaChallengeRows = [
  {
    situation: "Your parents paid part of the deposit",
    why: "A gift and a loan can be treated differently",
    step: "Keep the transfer records and write down what was agreed",
  },
  {
    situation: "You've separated while on a partner visa",
    why: "Your visa may be affected",
    step: "Get family and migration advice together",
  },
  {
    situation: "One parent wants to take a child to India",
    why: "You may need consent or a court order",
    step: "Ask before anyone books flights",
  },
  {
    situation: "Someone's holding your passport or jewellery",
    why: "It may be family violence",
    step: "Contact police or a support service, then a lawyer",
  },
  {
    situation: "A relative looks after your land in India",
    why: "Casual arrangements can turn into disputes",
    step: "Check the title and any power of attorney",
  },
  {
    situation: "A friend wants you to guarantee a loan",
    why: "You could end up paying it",
    step: "Get independent advice before you sign",
  },
] as const;

const lawyerChoiceQuestions = [
  "Have you handled this kind of matter?",
  "Who'll actually be doing the work?",
  "Are there deadlines I should know about?",
  "What's this likely to cost, and what could change that?",
  "Can we settle it without going to court?",
  "Will I need advice in India as well?",
] as const;

export function IndianLawyersTruganinaLanding({
  pagePath = INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH,
}: {
  pagePath?: string;
} = {}) {
  const turnstileSiteKey = getTurnstileSiteKey();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Indian Lawyers in Truganina" },
  ];

  return (
    <div className="family-landing-page indian-lawyers-tarneit-page indian-lawyers-truganina-page">
      <StructuredData
        data={createIndianLawyersTruganinaPageGraphSchema(indianLawyersTruganinaFaqs, pagePath)}
      />

      <Breadcrumbs items={breadcrumbs} />

      <Hero
        eyebrow="Bansal Lawyers · Truganina clients"
        title="Indian Lawyers Serving Truganina"
        intro={
          <>
            <p>
              Looking for <strong>Indian Lawyers in Truganina</strong>? Bansal Lawyers helps individuals, families and
              business owners with family, divorce, criminal, civil, commercial, property, immigration and wills matters.
              Our office is in Melbourne&apos;s CBD, and if the trip doesn&apos;t suit you, we can talk by phone or secure
              video. You can speak with Ajay Bansal in English, Hindi or Punjabi, which helps when the details are
              personal or hard to explain.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              People usually call when something&apos;s already worrying them. It might be a letter they don&apos;t
              understand, a marriage that&apos;s ending, a police officer asking them to come in, or a block of land back
              home that three relatives have opinions about. You don&apos;t need to know what kind of legal problem it is.
              Just tell us what happened and which date you&apos;re worried about. We&apos;ll explain where you stand under
              Australian law in everyday language, point out anything urgent and talk through your next steps, including
              where you may also need advice in India.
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
            label: "Family, Criminal, Civil, Commercial, Property, Immigration & Wills",
            icon: "practice-areas",
          },
          {
            label: "Phone and video from Truganina",
            icon: "phone-video",
          },
        ]}
      />

      <div id="content">
        <Section tone="white" id="legal-assistance">
          <ImageTextSection
            reverse
            title="Legal Support for Truganina's Indian Community"
            imageSrc="/images/legal-consultation-clarity.webp"
            imageAlt="Legal consultation for Indian families in Truganina and Wyndham"
            body={
              <>
                <p style={proseLead}>
                  If you live in Truganina, you already know how many Indian families have settled here. At the 2021
                  Census, 26.2% of the suburb&apos;s 36,305 residents reported Indian ancestry and 6.4% reported Punjabi
                  ancestry, according to the Australian Bureau of Statistics. People could choose more than one.
                </p>
                <p style={proseBody}>
                  Many households also live across two countries at once. Parents may have helped with a deposit,
                  marriages may have taken place in Punjab, Delhi or Gujarat, and visa status can change what happens
                  next. Tell us those details early so the advice fits your facts.
                </p>
                <p style={proseBody}>
                  Ajay Bansal, Director and Principal Lawyer, speaks English, Hindi and Punjabi. You can describe
                  sensitive family or money worries in the language that feels most natural, though court documents
                  are generally still in English.
                </p>
              </>
            }
          />
        </Section>

        <Section tone="warm" id="legal-services">
          <SectionHeader
            title="Areas of Law We Can Assist You With"
            intro="Legal problems often overlap. A separation can touch visas, homes and wills at once. Below are the main areas we help with; tell us what happened if more than one applies."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block" id="family-law">
              <h3>Indian Family Lawyers in Truganina</h3>
              <p>
                Separation is hard enough without guessing at the rules. When people come to{" "}
                <strong>Indian Family Lawyers in Truganina</strong>, they&apos;re usually worried about the kids, the money
                or their safety. Often all of it.
              </p>
              <p>
                You don&apos;t have to wait for a divorce to sort out parenting and property. A{" "}
                <Link href="/family-lawyers-melbourne/">Melbourne family lawyer</Link> can explain where to start. With
                children, what matters most is what&apos;s best for them. You&apos;ll generally need to try mediation (called
                family dispute resolution) before asking a court for parenting orders, though there are exceptions such
                as family violence or urgency.
              </p>
              <p>
                Watch the dates. If you were married, you generally have 12 months after the divorce takes effect to start
                a property or maintenance case. De facto couples generally have two years from separating. After that, you
                need the court&apos;s permission.
              </p>
              <p>
                In danger right now? Call 000. 1800RESPECT is also there day and night on 1800 737 732.
              </p>
            </article>

            <article className="service-text-block" id="divorce-law">
              <h3>Indian Divorce Lawyers in Truganina</h3>
              <p>
                Here&apos;s something that catches people out: a divorce ends the marriage, and that&apos;s about it. It
                doesn&apos;t split your property or decide where the children live. It&apos;s one of the first things{" "}
                <strong>Indian Divorce Lawyers in Truganina</strong> will explain.
              </p>
              <p>
                The{" "}
                <a
                  href="https://www.fcfcoa.gov.au/fl/divorce/apply-for-divorce"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  steps for applying for divorce
                </a>{" "}
                start with 12 months of separation. Living in the same house can still count, but you&apos;ll have to give
                the court extra evidence. If you married in India, you can generally apply here as long as the marriage is
                recognised and you or your spouse meet the citizenship, residency or permanent home rules.
              </p>
              <p>
                Is your marriage certificate in Hindi or Punjabi? You&apos;ll need an English translation plus the
                translator&apos;s sworn statement. Married under two years? You&apos;ll usually need a counselling
                certificate too. Check{" "}
                <a
                  href="https://www.fcfcoa.gov.au/fl/divorce/who-can-apply"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  who can apply for divorce
                </a>{" "}
                before you pay the court fee. Once made, the order generally takes effect after one month and one day.
              </p>
            </article>

            <article className="service-text-block" id="criminal-law">
              <h3>Indian Criminal Lawyers in Truganina</h3>
              <p>
                A phone call from the police can rattle anyone. It&apos;s tempting to go in and &quot;just explain&quot;.
                Please speak to someone first. <strong>Indian Criminal Lawyers in Truganina</strong> can tell you what&apos;s
                being alleged and what your choices are.
              </p>
              <p>
                In Victoria, police have to caution you before questioning you as a suspect. You generally don&apos;t have
                to answer their questions, although you may need to give your name and address. You can also try to contact
                a lawyer and a friend or relative. Struggling to follow in English? Police generally have to get an
                interpreter and wait.
              </p>
              <p>
                So get advice from a{" "}
                <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">police interview lawyer</Link>{" "}
                first, even if you&apos;re sure it&apos;s a mix-up.
              </p>
              <p>
                We help with things like traffic offences, assault charges, bail and breaches of intervention orders. Tell
                us your visa status too, since a conviction may affect it.
              </p>
            </article>

            <article className="service-text-block" id="civil-law">
              <h3>Indian Civil Lawyers in Truganina</h3>
              <p>
                Someone owes you money. Or the builder has stopped picking up. These are civil disputes, which simply means
                disagreements that aren&apos;t criminal cases. The first thing{" "}
                <strong>Indian Civil Lawyers in Truganina</strong> will ask is what you can show.
              </p>
              <p>
                So hang on to the contract, invoices, bank records and yes, the WhatsApp chats. Then look at the dates.
                Many contract claims in Victoria have a six-year limit, but other claims can be different. A{" "}
                <Link href="/civil-lawyers-melbourne/contract-dispute-lawyer-melbourne/">
                  contract dispute lawyer
                </Link>{" "}
                can check which one applies to you.
              </p>
              <p>
                Claims up to $100,000 can be heard in the Magistrates&apos; Court of Victoria, while some disputes go to
                VCAT, a less formal tribunal. Been served with a Magistrates&apos; Court complaint? You generally have 21
                days to file a defence. If you don&apos;t, the other side may win without a hearing.
              </p>
              <p>
                If it hasn&apos;t reached court, we can help you reply to a letter of demand without admitting something by
                accident.
              </p>
            </article>

            <article className="service-text-block" id="commercial-law">
              <h3>Indian Commercial Lawyers in Truganina</h3>
              <p>
                Lots of businesses begin with a handshake. Two mates buy a truck, or an uncle lends money for a takeaway
                shop. It&apos;s all fine until people remember the deal differently.{" "}
                <strong>Indian Commercial Lawyers in Truganina</strong> can help you write it down while everyone still
                agrees.
              </p>
              <p>
                About to sign a lease, supplier contract or sale agreement? A{" "}
                <Link href="/commercial-lawyers-melbourne/business-contract-lawyer-melbourne/">
                  business contract lawyer
                </Link>{" "}
                can tell you what happens if things go wrong. Read any personal guarantee very carefully, because it can
                put your own money on the line for a company&apos;s debt.
              </p>
              <p>
                If you&apos;re going into business with someone, put an{" "}
                <Link href="/commercial-lawyers-melbourne/partnership-agreement-lawyer-melbourne/">
                  agreement between business partners
                </Link>{" "}
                in place. It can cover who owns what, who decides and how one of you can leave.
              </p>
              <p>
                We also help with loans, buying or selling a business and chasing unpaid debts. Show us the draft before
                any deposit moves.
              </p>
            </article>

            <article className="service-text-block" id="property-law">
              <h3>Indian Property Lawyers in Truganina</h3>
              <p>
                Found a house you love? Slow down for a moment before signing.{" "}
                <strong>Indian Property Lawyers in Truganina</strong> can go through the contract and Section 32 statement
                with you. That statement is what the seller has to disclose about the property.
              </p>
              <p>
                You should get it before you sign. A{" "}
                <Link href="/property-lawyers-melbourne/property-contract-review-lawyer-melbourne/">
                  property contract review
                </Link>{" "}
                of both documents can pick up easements, odd conditions, settlement dates, and anything that doesn&apos;t
                match what the agent told you.
              </p>
              <p>
                With many private home sales, you have three clear business days to change your mind after signing.
                That&apos;s the cooling-off period. You don&apos;t get it at auction, or if you buy within three clear
                business days before or after one. There are other exceptions too, including purchases by a company.
              </p>
              <p>
                Pooling money with parents or siblings? Agree whose names go on the title, and write down whether the
                money is a gift or a loan. We also handle leases, transfers and property disputes.
              </p>
            </article>

            <article className="service-text-block" id="immigration-law">
              <h3>Indian Immigration Lawyers in Truganina</h3>
              <p>
                Few things unsettle a household like a refusal or cancellation letter. Before anything else, find the
                deadline in it.
              </p>
              <p>
                Depending on the decision, an{" "}
                <Link href="/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne/">ART appeal lawyer</Link> can check
                whether you can have it reviewed. That review is by the Administrative Review Tribunal. Many migration
                decisions have a 28-day limit. Some are shorter, such as 14 days under this general rule if you&apos;re in
                immigration detention. And for migration decisions, the Tribunal generally can&apos;t give you more time.
              </p>
              <p>
                Please don&apos;t work out the date from memory. Keep the decision, the email that brought it and a note of
                when it arrived, and send them to us quickly.
              </p>
              <p>
                We help with visa refusals, cancellations, tribunal reviews, court challenges, character issues and
                citizenship refusals.
              </p>
            </article>

            <article className="service-text-block" id="wills-law">
              <h3>Indian Wills Lawyers in Truganina</h3>
              <p>
                Got a house here and a plot in India? A single simple will might not cover it properly.
              </p>
              <p>
                A Victorian will generally has to be written, signed by you and witnessed by two people. Getting married
                usually cancels your old will, unless you made it with that marriage in mind. Divorce can cancel what
                you&apos;ve left to your ex. Separation by itself doesn&apos;t, which is worth remembering.
              </p>
              <p>
                Land in India generally follows Indian law. A{" "}
                <Link href="/wills-lawyers-melbourne/">wills lawyer</Link> may suggest a separate will for Indian land,
                worded carefully so it doesn&apos;t wipe out your Australian one. Religion and the type of property can
                affect the rules there.
              </p>
              <p>
                We can help you list what you own, pick an executor (the person who carries out your wishes) and think
                about powers of attorney. Some steps in India may need a lawyer over there.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="india-australia-matters">
          <SectionHeader title="Australian Legal Matters With Connections to India" />
          <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
            <p style={proseLead}>
              Our advice is on Australian law. If part of your problem sits in India, we&apos;ll say so, and tell you where
              you may need help from a lawyer there.
            </p>
            <p style={proseBody}>
              <strong>Divorce in two countries.</strong> A case in India can affect what happens here, and the other way
              round. Whether an Indian divorce counts in Australia depends on the facts. If papers arrive from India,
              don&apos;t ignore them.
            </p>
            <p style={proseBody}>
              <strong>Property overseas.</strong> That flat or farmland can matter in an Australian property settlement.
              Getting an Australian order enforced in India may be hard, so bring it up early.
            </p>
            <p style={proseBody}>
              <strong>Inheritance.</strong> The Reserve Bank of India allows non-resident Indians (NRIs) and Overseas
              Citizens of India (OCIs) to inherit property, subject to foreign exchange rules. Your citizenship and OCI
              status matter. Bringing sale money to Australia has its own conditions and limits.
            </p>
            <p style={proseBody}>
              <strong>Documents.</strong> A Victorian power of attorney usually won&apos;t work in India. An{" "}
              <Link href="/property-lawyers-melbourne/indian-power-of-attorney-lawyer-melbourne/">
                Indian power of attorney lawyer
              </Link>{" "}
              can draft one for use there. It&apos;ll generally need to be notarised, often with an apostille (an official
              certificate so another country will accept it).
            </p>
          </div>
        </Section>

        <Section tone="warm" id="common-challenges" className="truganina-challenges-section">
          <SectionHeader
            title="Common Legal Challenges Faced by Indian Families in Truganina"
            intro="No two families are the same. Still, a few situations come with living between two countries, and they're easier to handle early."
          />
          <h3 className="visually-hidden">Situations, why they matter, and sensible first steps</h3>
          <div className="truganina-challenges-grid" role="list">
            {truganinaChallengeRows.map((row) => (
              <article key={row.situation} className="truganina-challenge-card" role="listitem">
                <h3 className="truganina-challenge-card__title">{row.situation}</h3>
                <div className="truganina-challenge-card__body">
                  <div className="truganina-challenge-card__field">
                    <span className="truganina-challenge-card__label">Why it matters</span>
                    <p>{row.why}</p>
                  </div>
                  <div className="truganina-challenge-card__field truganina-challenge-card__field--step">
                    <span className="truganina-challenge-card__label">A sensible first step</span>
                    <p>{row.step}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="truganina-challenges-footnote">
            More than one of these sound familiar? Tell us at the start, so fixing one problem doesn&apos;t make another
            worse.
          </p>
        </Section>

        <Section tone="white" id="choosing-a-lawyer" className="truganina-choose-lawyer-section">
          <div className="contact-intro-grid shepparton-how-to-choose-grid truganina-choose-lawyer-grid">
            <div className="contact-intro-main">
              <h2>Getting the Right Legal Support for Your Circumstances</h2>
              <p style={proseLead}>
                A good fit is a lawyer who handles your kind of problem, explains it clearly and is open about costs.
              </p>
              <p style={proseBody}>
                Maybe you typed <strong>Best Indian Lawyer in Truganina</strong> into Google. Fair enough, but a search
                result can&apos;t tell you who suits your situation. These questions will help more:
              </p>
            </div>
            <div className="shepparton-choose-panel truganina-choose-lawyer-panel">
              <p className="truganina-choose-lawyer-panel__label">Questions to ask at the first call</p>
              <ol className="shepparton-civil-path-list shepparton-choose-points">
                {lawyerChoiceQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
            </div>
          </div>
          <div className="service-detail-grid truganina-choose-lawyer-footnotes">
            <article className="service-text-block">
              <h3>Written cost information in Victoria</h3>
              <p>
                In Victoria, a law practice generally has to give you written costs information when fees are likely to
                be over $750, not counting GST and outlays. Ask for an estimate in writing.
              </p>
            </article>
            <article className="service-text-block">
              <h3>If cost is a worry</h3>
              <p>
                Worried you can&apos;t afford it? Victoria Legal Aid may be able to help, depending on your circumstances
                and the type of matter.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="warm" id="our-approach">
          <SectionHeader
            title="The Bansal Lawyers Approach to Client Support"
            intro="You should walk away from a conversation with us understanding your situation better. So we listen, read your paperwork, and then talk through your choices and their risks."
          />
          <div className="service-detail-grid shepparton-why-grid">
            <article className="service-text-block">
              <h3>Advice That Considers Your Individual Circumstances</h3>
              <p>
                Two people can walk in holding the same letter and need completely different advice. That&apos;s why we ask
                about your dates, documents, family, visa and what you actually want. You&apos;ll hear the weak points as
                well as the strong ones. Nobody can promise you a result, but you can know your options and roughly what
                each will take.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Communication in English, Hindi and Punjabi</h3>
              <p>
                Talk to Ajay Bansal in English, Hindi or Punjabi, or mix them if that&apos;s how you speak at home.
                Contracts and court forms will usually be in English, and we can go through them in the language you
                prefer. Mention it when you book so we can confirm who&apos;s free. For police interviews and hearings,
                ask about an accredited interpreter.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Guidance Through Legal Processes and Documentation</h3>
              <p>
                The paperwork builds up fast: forms, affidavits, notices, court dates. We&apos;ll explain what each one is
                for and what you need to find. Where we&apos;ve agreed to act, we can prepare or check documents and deal
                with the other side for you. You&apos;ll also know which jobs are yours, so nothing slips between us.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Consultations for Clients Across Truganina&apos;s Western Suburbs</h3>
              <p>
                Whether you&apos;re in Truganina, Tarneit, Point Cook, Werribee or nearby, you can talk to us by phone or
                secure video. If you&apos;d rather sit across a table, come to Level 8, 278 Collins Street, Melbourne.
                Working shifts or doing the school run? Tell us what times suit. Our listed hours are Monday to Friday,
                9:30 am to 6 pm.
              </p>
            </article>
          </div>
        </Section>

        <Section tone="white" id="first-consultation">
          <SectionHeader
            title="Your First Consultation – What to Expect"
            intro="You don't need a tidy folder or legal words. Bring what you've got. The first chat is about understanding the problem and spotting anything urgent."
          />
          <div className="service-detail-grid shepparton-services-grid">
            <article className="service-text-block">
              <h3>Tell Us About Your Legal Matter</h3>
              <p>
                Start wherever it makes sense to you, then we&apos;ll fill in the dates together. It helps to know
                who&apos;s involved, what you&apos;ve signed or said already and what you&apos;re hoping will happen. Tell
                us the awkward bits too. It&apos;s much better to hear them from you now than from the other side later.
                And if there&apos;s a court date, say that first.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Understand the Documents You May Need</h3>
              <p>
                Bring photo ID and anything linked to the problem. That could be your marriage certificate and bank
                statements, or charge sheets and bail papers. For business or property matters, bring contracts, notices
                and payment records. For visas, bring the decision letter. Please don&apos;t delete messages or edit
                screenshots. Missing something? Come anyway and we&apos;ll work out how to get it.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Explore Available Legal Options</h3>
              <p>
                Next, we&apos;ll go through what you can realistically do. You might negotiate, try mediation, send a
                formal reply, apply to a tribunal or go to court. Sometimes it makes sense to wait, and sometimes waiting
                is risky. We&apos;ll explain the likely cost and effort of each choice, and what we still need to check.
              </p>
            </article>
            <article className="service-text-block">
              <h3>Plan the Next Steps With Our Team</h3>
              <p>
                By the end, you should know what to do first and by when. If you&apos;d like us to act, we&apos;ll set out
                what we&apos;ll do and what it costs. Take time to think if you need it. When you&apos;re ready,{" "}
                <Link href="/contact/">book an appointment online</Link> and add a few lines about what&apos;s going on.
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
            items={indianLawyersTruganinaFaqs}
            title="Frequently Asked Questions About Legal Services in Truganina"
            subtitle=""
            contactTitle="Want advice on your own matter?"
            contactButtonLabel="Book a Consultation"
            contactHref="/contact"
          />
        </Section>
      </div>

      <CtaSection
        id="arrange-consultation"
        title="Arrange a Consultation With Bansal Lawyers"
        text={
          <>
            <p>
              Not knowing is often the worst part. If you&apos;ve been searching for{" "}
              <strong>Indian Lawyers in Truganina</strong>, tell us what&apos;s happened and which date is worrying you.
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
              <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, or email{" "}
              <a href={businessDetails.emailMailto}>{businessDetails.email}</a>. You&apos;ll find us at Level 8, 278
              Collins Street, Melbourne VIC 3000, and we&apos;re happy to meet by phone or video too.
            </p>
          </>
        }
        action={{ label: "Book a Consultation", href: "/contact" }}
        secondaryAction={{ label: `Call ${businessDetails.phone}`, href: businessDetails.phoneTel }}
        phone={businessDetails.nationalLine}
        phoneLabel="Call the Office"
        badges={[
          "English, Hindi and Punjabi",
          "Phone and video from Truganina",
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
                Most Truganina clients start by phone or secure video. When you&apos;d like to meet in person, book a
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