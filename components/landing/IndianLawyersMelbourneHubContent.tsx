import Link from "next/link";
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

const chooseLawyerPoints = [
  {
    title: "Do they handle your type of problem regularly?",
    body: "A divorce, a criminal charge and a property purchase each need different experience.",
  },
  {
    title: "Can you talk to them in your language?",
    body: "Ask whether you can get advice in Hindi or Punjabi, and who will actually be handling your matter.",
  },
  {
    title: "Do they say what they can't do?",
    body: "A good lawyer will tell you early if you'll also need a lawyer in India.",
  },
  {
    title: "Will you get costs in writing before work starts?",
    body: "More on that below.",
  },
  {
    title: "Do they avoid promising results?",
    body: "Nobody can guarantee an outcome, and anyone who does is a warning sign.",
  },
  {
    title: "Can you meet the way you prefer?",
    body: "In person, by phone or by video should all be options.",
  },
] as const;

const feeFactors = [
  "Whether you and the other side agree, or it's contested",
  "Whether it stays in negotiation or goes to a court or tribunal",
  "Court filing fees, which are separate from legal fees",
  "Translations, if court documents need them",
] as const;

export function IndianLawyersMelbourneHubContent() {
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

      <Section tone="warm" id="legal-services">
        <SectionHeader
          title="Our Legal Services in Melbourne"
          intro="We act in the areas Indian families and business owners ask about most. Below, each area is explained in plain terms, with where the matter is usually heard and what tends to happen first. If your problem doesn't fit neatly into one of them, tell us what's going on and we'll work out where it belongs."
        />
        <div className="service-detail-grid shepparton-services-grid">
          <article className="service-text-block" id="hub-family-law">
            <h3>Family Lawyers for Indian Families in Melbourne</h3>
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

          <article className="service-text-block" id="hub-divorce-law">
            <h3>Indian Divorce Lawyers in Melbourne</h3>
            <p>
              A divorce in Australia needs 12 months of separation, and time under the same roof can count if the
              separation was real. One of you must also be an Australian citizen, regard Australia as home and plan to
              stay, or have lived here for the 12 months before applying. A marriage held in India can still be ended
              here if Australia recognises it.{" "}
              <Link href="/family-lawyers-melbourne/divorce-lawyer-melbourne/">Indian divorce lawyers in Melbourne</Link>{" "}
              can prepare the divorce application properly, including the marriage certificate and translation. The
              court&apos;s{" "}
              <a
                href="https://www.fcfcoa.gov.au/fl/fees/charging/fees"
                rel="noopener noreferrer"
                target="_blank"
              >
                filing fee
              </a>{" "}
              is $1,170 from 1 July
              2026 and is reviewed each year. A divorce only ends the marriage. Married couples generally have 12 months
              from the date it takes effect to apply for property orders.
            </p>
          </article>

          <article className="service-text-block" id="hub-criminal-law">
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

          <article className="service-text-block" id="hub-civil-law">
            <h3>Civil and Debt Dispute Lawyers in Melbourne</h3>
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

          <article className="service-text-block" id="hub-commercial-law">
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

          <article className="service-text-block" id="hub-property-law">
            <h3>Property and Conveyancing Lawyers in Melbourne</h3>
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
        <p style={proseBody}>
          You can read how to{" "}
          <a href="https://www.vic.gov.au/resolve-civil-dispute" rel="noopener noreferrer" target="_blank">
            resolve a civil dispute in Victoria
          </a>{" "}
          step by step.
        </p>
      </Section>

      <Section tone="warm" id="how-to-choose">
        <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
          <h2>How to Choose the Right Indian Lawyer in Melbourne</h2>
          <p style={proseLead}>
            Choose a lawyer who is qualified to practise in Victoria, works regularly in your area of law, and explains
            things in a language you&apos;re comfortable with. &apos;Indian lawyer&apos; usually describes that last part:
            someone who understands your community and speaks Hindi or Punjabi. It doesn&apos;t mean Indian-qualified. If
            you&apos;re searching for the <strong>best Indian lawyer in Melbourne</strong>, these questions will tell you
            more than any ranking:
          </p>
          <ul style={{ marginTop: "1.25rem", paddingLeft: "1.25rem", lineHeight: 1.75, color: "var(--ink-secondary)" }}>
            {chooseLawyerPoints.map((point) => (
              <li key={point.title} style={{ marginTop: "0.5rem" }}>
                <strong>{point.title}</strong>
                {point.body ? ` ${point.body}` : null}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" id="legal-fees">
        <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
          <h2>Legal Fees and First Consultation</h2>
          <p style={proseLead}>
            Your lawyer must give you a written costs estimate if the work is likely to cost more than $750, not counting
            GST and disbursements. This is called costs disclosure. It should explain how you&apos;ll be charged and give an
            estimate of the total. You can also ask for a bill that&apos;s itemised. The{" "}
            <a
              href="https://lsbc.vic.gov.au/consumers/legal-costs/your-right-written-costs-estimate"
              rel="noopener noreferrer"
              target="_blank"
            >
              Victorian Legal Services Board
            </a>{" "}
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
        </div>
      </Section>

      <Section tone="warm" id="arrange-consultation">
        <div style={{ maxWidth: "52rem", margin: "0 auto" }}>
          <h2>How to Arrange a Consultation with Bansal Lawyers</h2>
          <p style={proseLead}>
            You don&apos;t need to have it all worked out before you call. A short conversation is enough to start.
            Here&apos;s how it usually goes.
          </p>
          <h3 style={{ marginTop: "1.75rem", fontSize: "1.25rem" }}>Contact Bansal Lawyers</h3>
          <p style={proseBody}>
            Call 1300 226 725 or 0422 905 860, email info@bansallawyers.com.au, or{" "}
            <Link href="/contact/">send an enquiry online</Link>. The office is at Level 8, 278 Collins Street,
            Melbourne, open Monday to Friday, 9:30 am to 6:00 pm. You can meet in person, or by phone or video if you&apos;re
            elsewhere in Australia or overseas.
          </p>
          <h3 style={{ marginTop: "1.75rem", fontSize: "1.25rem" }}>Explain Your Legal Requirements</h3>
          <p style={proseBody}>
            Tell us briefly what has happened and what you&apos;d like to achieve. Mention any court date, letter or
            deadline, because some time limits are short. Say who else is involved, and let us know if you&apos;d prefer
            English, Hindi or Punjabi.
          </p>
          <h3 style={{ marginTop: "1.75rem", fontSize: "1.25rem" }}>Prepare Relevant Documents</h3>
          <p style={proseBody}>
            Bring what you have. Depending on the matter, that might be a marriage certificate, ID, court or police
            papers, a contract of sale or lease, invoices and messages, or an existing will. Missing something? Come
            anyway and we&apos;ll tell you what to track down.
          </p>
          <h3 style={{ marginTop: "1.75rem", fontSize: "1.25rem" }}>Discuss the Next Steps</h3>
          <p style={proseBody}>
            After we&apos;ve read your documents, we explain your options, the risks and what usually happens next.
            We&apos;ll also confirm costs in writing before any work begins. We can&apos;t promise an outcome or timeframe
            until we&apos;ve looked at your matter. When you&apos;re ready, you can{" "}
            <Link href="/contact/">book a time that suits you</Link>.
          </p>
        </div>
      </Section>
    </>
  );
}