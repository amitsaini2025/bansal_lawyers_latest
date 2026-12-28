import Link from "next/link";
import { IndianLawyersHowToChooseSection } from "@/components/landing/IndianLawyersHowToChooseSection";
import { ImageTextSection } from "@/components/sections/ImageTextSection";
import { Section, SectionHeader } from "@/components/ui";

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

const disclaimerStyle = {
  fontSize: "0.95rem",
  lineHeight: 1.65,
  color: "var(--ink-secondary)",
  marginTop: "1.25rem",
  fontStyle: "italic" as const,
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

const melbourneCourtRows = [
  {
    issue: "Divorce, parenting orders, property settlement after separation",
    venue: "Federal Circuit and Family Court of Australia",
    note: "Divorce is federal law, so the process is the same across Australia. Parenting applications generally need a family dispute resolution certificate first, unless an exception applies.",
  },
  {
    issue: "Family violence intervention orders",
    venue: "Magistrates' Court of Victoria",
    note: "Police can also apply for an order. In danger now? Call 000.",
  },
  {
    issue: "Most criminal charges",
    venue: "Magistrates' Court of Victoria",
    note: "More serious offences go to the County Court, and the most serious to the Supreme Court.",
  },
  {
    issue: "Money claims up to $100,000",
    venue: "Magistrates' Court of Victoria",
    note: "VCAT may suit some smaller disputes.",
  },
  {
    issue: "Money claims over $100,000",
    venue: "County Court or Supreme Court",
    note: "Usually involves more formal steps and cost.",
  },
] as const;

const civilDisputeSteps = [
  "Gather the contract, invoices and messages.",
  "Send or answer a letter of demand.",
  "Try negotiation or mediation.",
  "File a claim in VCAT or a court if it doesn't settle.",
] as const;

const feeFactors = [
  "Whether you and the other side agree, or it's contested",
  "Whether it stays in negotiation or goes to a court or tribunal",
  "Court filing fees, which are separate from legal fees",
  "Translations, if court documents need them",
] as const;

const regionalHubLinks = [
  { label: "Indian Lawyers in Geelong", href: "/indian-lawyers-geelong/" },
  { label: "Indian Lawyers in Shepparton", href: "/indian-lawyers-shepparton/" },
  { label: "Indian Lawyers in Ballarat", href: "/indian-lawyers-ballarat/" },
  { label: "Indian Lawyers in Bendigo", href: "/indian-lawyers-bendigo/" },
  { label: "Indian Lawyers in Tarneit", href: "/indian-lawyers-tarneit/" },
  { label: "Indian Lawyers in Truganina", href: "/indian-lawyers-truganina/review/" },
  { label: "Indian Lawyers in Point Cook", href: "/indian-lawyers-point-cook/" },
] as const;

export function IndianLawyersMelbourneHubContent() {
  const regionalLinksColumnOne = regionalHubLinks.slice(0, 3);
  const regionalLinksColumnTwo = regionalHubLinks.slice(3);

  return (
    <>
      <Section tone="white" id="legal-assistance">
        <ImageTextSection
          reverse
          title="Legal Assistance for the Indian Community in Melbourne"
          imageSrc="/images/legal-consultation-clarity.webp"
          imageAlt="Legal consultation for Indian families and individuals in Melbourne"
          body={
            <>
              <p style={proseLead}>
                Searching for Indian lawyers in Melbourne usually means you want two things. Someone who knows Victorian
                law properly, and someone you can talk to without translating your life as you go. Bansal Lawyers is a
                Melbourne firm on Collins Street that advises Indian individuals, families and business owners. You can
                speak with us in English, Hindi or Punjabi.
              </p>
              <p style={proseBody}>
                Many of our clients married in India, own a flat or land there, or run a business with relatives. Some of
                those questions fall under Australian law and some don&apos;t. We advise on Australian law only. So if part of
                your matter sits in India, we&apos;ll say so early and tell you where you may need a local lawyer as well. Meet
                us in person, or by phone or video if that&apos;s easier.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="white" id="hindi-punjabi-speaking">
        <div style={{ maxWidth: "52rem" }}>
          <h2>Hindi and Punjabi Speaking Lawyers in Melbourne</h2>
          <p style={proseLead}>
            Legal words are hard enough in your first language. In your second, they can feel overwhelming. At Bansal
            Lawyers, you can explain what happened, ask questions and hear your options in English, Hindi or Punjabi.
            That means fewer misunderstandings, especially when the matter is personal, like a separation, a criminal
            charge or a family business dispute.
          </p>
          <p style={proseBody}>
            Hindi and Punjabi speaking lawyers in Melbourne still work under Victorian law, and court hearings and
            documents are in English. So we explain each step as it comes, and tell you early if a document needs a
            certified English translation for court.
          </p>
        </div>
      </Section>

      <Section tone="warm" id="legal-services">
        <SectionHeader
          title="Our Legal Services in Melbourne"
          intro="We act in the areas Indian families and business owners ask about most. Below, each area is explained in plain terms, with where the matter is usually heard and what tends to happen first. If your problem doesn't fit neatly into one of them, tell us what's going on and we'll work out where it belongs."
        />
        <div className="service-detail-grid geelong-services-grid">
          <article className="service-text-block" id="family-law">
            <h3>Indian Family Lawyers in Melbourne</h3>
            <p>
              Separation gets harder when relatives overseas have opinions and the paperwork crosses two countries.{" "}
              <Link href="/family-lawyers-melbourne/">Indian family lawyers in Melbourne</Link> see this mix often:
              parenting arrangements, property that includes assets in India, and intervention orders where safety is a
              concern. Most parents have to try family dispute resolution, a type of mediation, before applying for
              parenting orders. Exceptions include urgent matters and family violence. Many families settle by agreement,
              and a lawyer can help turn that agreement into court-approved orders so it can be enforced. If it
              can&apos;t be settled, we explain what court involves before you decide.
            </p>
          </article>

          <article className="service-text-block" id="divorce-law">
            <h3>Indian Divorce Lawyers in Melbourne</h3>
            <p>
              A divorce in Australia needs 12 months of separation, and time under the same roof can count if the
              separation was real. One of you must also be an Australian citizen, regard Australia as home and plan to
              stay, or have lived here for the 12 months before applying. A marriage held in India can still be ended
              here if Australia recognises it.{" "}
              <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">
                Indian divorce lawyers in Melbourne
              </Link>{" "}
              can prepare the divorce application
              properly, including the marriage certificate and translation. The court&apos;s filing fee is $1,170 from 1 July
              2026 and is reviewed each year. A divorce only ends the marriage. Married couples generally have 12 months
              from the date it takes effect to apply for property orders.
            </p>
          </article>

          <article className="service-text-block" id="criminal-law">
            <h3>Indian Criminal Lawyers in Melbourne</h3>
            <p>
              Most criminal charges in Victoria start in the Magistrates&apos; Court. More serious offences go to the
              County Court, and the most serious go to the Supreme Court. If you&apos;ve been charged, or police want to
              interview you, speak to a lawyer before you reply.{" "}
              <Link href="/criminal-lawyers-melbourne/">Indian criminal lawyers in Melbourne</Link> can talk you through
              the charge in the language you&apos;re most comfortable with and check what the police say they can prove.
              They can also go through bail, pleas and penalties. A lawyer can explain your charge and court date so you
              know where you stand before the first hearing. Bring your summons or charge sheet. Nobody can promise an
              outcome.
            </p>
          </article>

          <article className="service-text-block" id="civil-law">
            <h3>Indian Civil Lawyers in Melbourne</h3>
            <p>
              Someone owes you money, or says you owe them. That&apos;s a civil dispute. The Magistrates&apos; Court of
              Victoria generally hears money claims up to $100,000, and larger claims go to the County or Supreme Court.
              VCAT handles some smaller disputes.{" "}
              <Link href="/civil-lawyers-melbourne/">Indian civil lawyers in Melbourne</Link> often start with a letter
              of demand, which says what&apos;s owed and by when. Time limits matter too, because most contract and debt
              claims generally have to be started within six years. Whether you need to recover an unpaid debt or answer
              a claim against you, bring the contract, invoices and messages to the first meeting.
            </p>
          </article>

          <article className="service-text-block" id="commercial-law">
            <h3>Indian Commercial Lawyers in Melbourne</h3>
            <p>
              Many family businesses run on trust rather than paperwork. Then a parent retires, a cousin wants out, or the
              shop lease turns out to be in one person&apos;s name, and the gaps show.{" "}
              <Link href="/commercial-lawyers-melbourne/">Indian commercial lawyers in Melbourne</Link> help with
              partnership and shareholder disputes, contracts, supplier and payment problems, and leases. We usually begin
              with the agreement, the company records and the bank statements, because they show who owns what and what was
              promised. Early advice on where a partnership or contract dispute stands can protect the relationship as
              well as the money. Options might include a buy-out, a letter of demand or a claim.
            </p>
          </article>

          <article className="service-text-block" id="property-law">
            <h3>Indian Property Lawyers in Melbourne</h3>
            <p>
              In Victoria, a seller must give the buyer a Section 32 statement before the contract is signed. It sets out
              key details about the property. For most private sales of residential property, buyers get a cooling-off
              period of three clear business days, but not at auction.{" "}
              <Link href="/property-lawyers-melbourne/">Indian property lawyers in Melbourne</Link> read the contract
              and Section 32 with you, explain the terms in plain English and flag anything that should change. That
              matters more when co-buyers, family money or an overseas buyer are involved. It&apos;s worth having the
              contract reviewed before signing. A lawyer or licensed conveyancer can then handle the transfer and
              settlement.
            </p>
          </article>

          <article className="service-text-block" id="immigration-law">
            <h3>Indian Immigration Lawyers in Melbourne</h3>
            <p>
              Visa problems are stressful because the rules change often and a small mistake can cost months.{" "}
              <Link href="/immigration-lawyers-melbourne/">Indian immigration lawyers in Melbourne</Link> help with visa
              applications, refusals and cancellations, and with reviews of a decision. Many of our clients are partners,
              parents, students, skilled workers or business owners with family overseas. If a visa has been refused or
              cancelled, the time limit to ask for a review can be short, so it&apos;s best not to wait. A lawyer can check
              your visa options and next steps and explain them in English, Hindi or Punjabi. Bring your passport details,
              your visa grant or refusal letter, and any Department of Home Affairs correspondence.
            </p>
          </article>

          <article className="service-text-block" id="wills-law">
            <h3>Indian Wills Lawyers in Melbourne</h3>
            <p>
              A will is easy to put off, and much harder on your family if it&apos;s missing.{" "}
              <Link href="/wills-lawyers-melbourne/">Indian wills lawyers in Melbourne</Link> help you decide who receives
              what, who looks after your children and who carries out your wishes. In Victoria, a will must be in writing
              and signed in front of two witnesses. A gift to a witness can fail, so it&apos;s worth having it done properly.
              Property in India usually needs separate advice, because a Victorian will may not cover it. We can talk you
              through making or updating a will. We can also explain enduring powers of attorney, if you&apos;d like someone
              you trust to make decisions for you. Bring a list of your assets and the names of the people you want to
              include.
            </p>
          </article>
        </div>
      </Section>

      <Section tone="warm" id="other-victorian-hubs" className="melbourne-regional-hubs-section">
        <div style={{ maxWidth: "52rem" }}>
          <h2>Call Us If You&apos;re Looking For:</h2>
          <div className="melbourne-hub-region-links">
            <ul className="melbourne-hub-region-links__col">
              {regionalLinksColumnOne.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="melbourne-hub-region-links__link">
                    <span aria-hidden="true">→</span> {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="melbourne-hub-region-links__col">
              {regionalLinksColumnTwo.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="melbourne-hub-region-links__link">
                    <span aria-hidden="true">→</span> {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" id="courts-and-processes" className="shepparton-courts-section shepparton-card-section">
        <SectionHeader
          title="Courts and Legal Processes for Melbourne Clients"
          intro="Which court you go to depends on the type of problem and, for money claims, the amount. Here's the usual picture in Victoria."
        />
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Your issue</th>
                <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>
                  Where it&apos;s usually heard
                </th>
                <th style={{ ...thTdStyle, background: "var(--surface-alt)", fontWeight: 600 }}>Worth knowing</th>
              </tr>
            </thead>
            <tbody>
              {melbourneCourtRows.map((row) => (
                <tr key={row.issue}>
                  <td style={thTdStyle}>{row.issue}</td>
                  <td style={thTdStyle}>{row.venue}</td>
                  <td style={thTdStyle}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...proseBody, marginTop: "1.25rem" }}>
          Victoria doesn&apos;t generally require set steps before you file a civil claim, though everyone is expected to
          act reasonably once a case starts. Family law is different, because parenting disputes have the mediation step
          above. A typical civil dispute runs in this order:
        </p>
        <ol style={{ marginTop: "0.75rem", paddingLeft: "1.25rem", lineHeight: 1.75, color: "var(--ink-secondary)" }}>
          {civilDisputeSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Section>

      <IndianLawyersHowToChooseSection
        title="How to Choose the Right Indian Lawyer in Melbourne"
        lead={
          <p className="contact-intro-lead">
            Choose a lawyer who is qualified to practise in Victoria, works regularly in your area of law, and explains
            things in a language you&apos;re comfortable with. &apos;Indian lawyer&apos; usually describes that last part:
            someone who understands your community and speaks Hindi or Punjabi. It doesn&apos;t mean Indian-qualified. If
            you&apos;re searching for the <strong>best Indian lawyer in Melbourne</strong>, these questions will tell you
            more than any ranking:
          </p>
        }
      />

      <Section tone="white" id="legal-fees">
        <div style={{ maxWidth: "52rem" }}>
          <h2>Legal Fees and First Consultation</h2>
          <p style={proseLead}>
            Your lawyer must give you a written costs estimate if the work is likely to cost more than $750, not counting
            GST and disbursements. This is called costs disclosure. It should explain how you&apos;ll be charged and give an
            estimate of the total. You can also ask for a bill that&apos;s itemised. The Victorian Legal Services Board
            explains your rights.
          </p>
          <p style={proseBody}>
            When you book with Bansal Lawyers, we confirm the consultation fee before any work starts. Costs after that
            depend on the matter. The main things that change the price:
          </p>
          <ul style={{ marginTop: "0.75rem", paddingLeft: "1.25rem", lineHeight: 1.75, color: "var(--ink-secondary)" }}>
            {feeFactors.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
          <p style={disclaimerStyle}>
            General information only, not legal advice. Fees and time limits change, so confirm current details before you
            rely on them.
          </p>
        </div>
      </Section>
    </>
  );
}