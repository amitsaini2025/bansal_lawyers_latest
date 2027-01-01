import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/seo";
import { DynamicArticleMeta } from "@/components/blog/DynamicArticleMeta";
import { RecommendedArticles } from "@/components/blog/RecommendedArticles";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  Section,
  TrustBar,
} from "@/components/ui";
import { howToResolveACivilDisputeInVictoriaFaqs } from "@/lib/how-to-resolve-a-civil-dispute-in-victoria-faqs";
import { createMetadata } from "@/lib/metadata";
import {
  createHowToResolveACivilDisputeInVictoriaBlogGraphSchema,
  HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_DESCRIPTION,
  HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_PATH,
  HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_TITLE,
} from "@/lib/schema";
import { businessDetails } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `${HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_TITLE} | Bansal Lawyers`,
  description: HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_DESCRIPTION,
  path: HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_PATH,
  keywords: [
    "civil dispute Victoria",
    "resolve a civil dispute",
    "civil dispute lawyer Melbourne",
    "letter of demand Victoria",
    "civil mediation Victoria",
    "VCAT civil dispute",
    "civil litigation Victoria",
  ],
  image: "/images/blog/how-to-resolve-a-civil-dispute-in-victoria.jpg",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "How to Resolve a Civil Dispute in Victoria" },
];

const h2Style = {
  fontFamily: "var(--font-serif)",
  fontSize: "clamp(1.3rem, 2.3vw, 1.65rem)",
  color: "var(--navy-900)",
  marginTop: "1.75rem",
  marginBottom: "1rem",
  lineHeight: 1.3,
  fontWeight: 700,
} as const;

const h3Style = {
  fontFamily: "var(--font-serif)",
  fontSize: "1.15rem",
  color: "var(--navy-900)",
  marginTop: "1.35rem",
  marginBottom: "0.5rem",
  fontWeight: 700,
} as const;

const faqStyle = {
  fontFamily: "var(--font-serif)",
  fontSize: "1.15rem",
  color: "var(--navy-900)",
  marginTop: "1.5rem",
  marginBottom: "0.5rem",
  fontWeight: 700,
} as const;

const prose = {
  fontSize: "1.05rem",
  lineHeight: 1.75,
  color: "var(--ink-secondary)",
  marginBottom: "1rem",
} as const;

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse" as const,
  background: "var(--white)",
  border: "1px solid var(--line)",
};

const thStyle = {
  padding: "0.85rem 1rem",
  textAlign: "left" as const,
  fontSize: "0.95rem",
};

const tdStyle = {
  padding: "0.85rem 1rem",
  fontSize: "0.95rem",
  lineHeight: 1.55,
  verticalAlign: "top" as const,
  borderTop: "1px solid var(--line)",
};

export default function HowToResolveACivilDisputeInVictoriaPage() {
  return (
    <>
      <StructuredData
        data={createHowToResolveACivilDisputeInVictoriaBlogGraphSchema(
          howToResolveACivilDisputeInVictoriaFaqs
        )}
      />

      <Breadcrumbs items={breadcrumbs} />

      <section
        style={{
          background: "var(--navy-900)",
          color: "var(--white)",
          padding: "clamp(2.75rem, 5.5vw, 4.25rem) 0 clamp(2.25rem, 4.5vw, 3.25rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container>
          <div className="blog-post-layout">
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.85rem, 4vw, 2.75rem)",
                lineHeight: 1.22,
                color: "var(--white)",
                margin: "0 0 1.25rem",
                fontWeight: 700,
              }}
            >
              How to Resolve a Civil Dispute in Victoria: Legal Options and Steps
            </h1>
            <DynamicArticleMeta
              publishedDate="Dec 02, 2026"
              category="Civil Law"
              initialWords={3600}
              initialReadTime="14 min read"
            />
          </div>
        </Container>
      </section>

      <TrustBar
        items={[
          "Assess, Demand & Negotiate",
          "VCAT & Victorian Courts",
          "Letter of Demand Advice",
          "Melbourne CBD & Virtual Consultations",
        ]}
      />

      <Section tone="white">
        <Container>
          <div
            className="blog-post-layout"
            style={{
              marginBottom: "2.5rem",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--line)",
              boxShadow: "var(--shadow)",
            }}
          >
            <Image
              src="/images/blog/how-to-resolve-a-civil-dispute-in-victoria.jpg"
              alt="How to resolve a civil dispute in Victoria — steps and legal options — Bansal Lawyers"
              width={1200}
              height={628}
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              priority
            />
          </div>

          <article className="blog-post-layout" style={{ display: "grid", gap: "0.25rem" }}>
              <p style={{ ...prose, color: "var(--ink)", marginTop: 0 }}>
                A civil dispute in Victoria is a disagreement about money, property, contracts or other private rights
                between people or businesses, and most are settled without a court hearing. The usual path runs from
                assessing your claim and writing a letter of demand, through negotiation and mediation, to VCAT or a
                court if those steps fail. This guide explains each step in order, the time limits and court limits that
                apply, the costs worth weighing before you commit, how to enforce a decision, and the points at which
                getting legal advice can save you time and money.
              </p>

              <section>
                <h2 style={{ ...h2Style, marginTop: 0 }}>
                  What Is a Civil Dispute and Can It Be Resolved Without Going to Court?
                </h2>
                <p style={prose}>
                  A civil dispute is a non-criminal disagreement between people or businesses, usually about money,
                  property, contracts or services. Most do not end in a final hearing. Negotiation, a letter of demand
                  or mediation often resolves them faster and at lower cost than formal proceedings. Courts and tribunals
                  also expect parties to try to settle before they file.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Step 1: Assess Your Claim Before Taking Action</h2>
                <p style={prose}>
                  Before you write to anyone, get clear on what you actually have. A weak or poorly documented claim is
                  the main reason disputes drag on.
                </p>

                <h3 style={h3Style}>What went wrong, and what do you want</h3>
                <p style={prose}>
                  Write down what was agreed, what happened, and what you want out of it. That might be a payment, a
                  repair, a refund, or the other side stopping something. Put real numbers on it. &ldquo;I want this
                  fixed&rdquo; is hard to negotiate. &ldquo;I want $4,200 paid by 30 November&rdquo; isn&apos;t.
                </p>

                <h3 style={h3Style}>Who is legally responsible</h3>
                <p style={prose}>
                  Check who you really dealt with. Was it a person, a company, or just a trading name? You can look up a
                  business on{" "}
                  <a href="https://abr.business.gov.au/" rel="noopener noreferrer" target="_blank">
                    ABN Lookup
                  </a>{" "}
                  and check a company&apos;s status on the{" "}
                  <a href="https://asic.gov.au/" rel="noopener noreferrer" target="_blank">
                    ASIC registers
                  </a>
                  . If you go after the wrong party, you lose time and money.
                </p>
                <p style={{ ...prose, fontStyle: "italic" }}>
                  Example: you paid a tradesperson who used a business name, but the contract was actually with a company.
                  A claim against the individual could fail.
                </p>

                <h3 style={h3Style}>Which documents matter</h3>
                <p style={prose}>
                  Gather the contract or quote, emails and texts, invoices, receipts, photos, and any notes from phone
                  calls. Put them in date order. In many disputes, the records decide who wins.
                </p>

                <h3 style={h3Style}>Time Limits That Apply to a Civil Claim in Victoria</h3>
                <p style={prose}>
                  Under the Limitation of Actions Act 1958 (Vic), most contract and debt claims must be started within six
                  years of the cause of action arising, which is usually the date of the breach. Other types of claims,
                  such as personal injury, defamation, claims involving deceased estates and building defects, can have
                  shorter or different time limits. If you miss the deadline, your claim can be lost, so check early.
                </p>

                <h3 style={h3Style}>What Your Contract Says About Disputes</h3>
                <p style={prose}>
                  Plenty of contracts set out a process to follow first, like written notice, a cooling-off period or
                  mediation. If you skip it, it can come back to bite you. Read the dispute clause before you send
                  anything.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Step 2: Write to the Other Party (Letter of Demand)</h2>
                <p style={prose}>
                  A letter of demand is a written request that says what the problem is, what you want, and by when. It
                  often does the job on its own, because it shows you&apos;re serious and you know your case.
                </p>
                <p style={{ ...prose, marginBottom: "0.5rem" }}>A good letter covers:</p>
                <ul style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem" }}>
                  <li>who the parties are and the key dates</li>
                  <li>what went wrong, in short, factual terms</li>
                  <li>the exact amount or action you want</li>
                  <li>a clear deadline, commonly 7 to 14 days</li>
                  <li>what you&apos;ll do if you don&apos;t hear back</li>
                </ul>
                <p style={prose}>
                  Keep the tone calm and factual. Don&apos;t make threats or get personal, because a court may read the
                  letter later. If you&apos;d rather not write it alone, a lawyer can prepare or check the{" "}
                  <Link href="/civil-lawyers-melbourne/legal-notice-lawyer-melbourne/">legal notice</Link> so it says
                  what it needs to and nothing that hurts you.
                </p>
                <p style={{ ...prose, fontStyle: "italic" }}>
                  Common mistake: asking for more than you can prove. It weakens your credibility.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Step 3: Negotiate to Settle the Dispute</h2>
                <p style={prose}>
                  Negotiation just means talking it through, either directly or through lawyers, until you reach a deal.
                  It&apos;s usually the cheapest and fastest way to finish a dispute.
                </p>

                <h3 style={h3Style}>The Meaning of &ldquo;Without Prejudice&rdquo;</h3>
                <p style={prose}>
                  A &ldquo;without prejudice&rdquo; message is a genuine offer to settle, and it generally can&apos;t be
                  used in court as an admission if the matter ends up there. Section 131 of the Evidence Act 2008 (Vic)
                  gives this protection to settlement talks, with some exceptions. Label your offers clearly, but
                  remember that writing the words on the page doesn&apos;t guarantee protection.
                </p>

                <h3 style={h3Style}>Recording a Settlement</h3>
                <p style={prose}>
                  Get the deal in writing. A settlement deed usually sets out how much is paid and when, what each side
                  agrees to do, that the dispute is fully resolved, and what happens if someone doesn&apos;t follow
                  through. A verbal agreement is very hard to enforce.
                </p>
                <p style={{ ...prose, fontStyle: "italic" }}>
                  Example: two parties agree on a payment plan by email, but nothing is signed. Later, the paying party
                  disputes the terms, and the dispute starts all over again.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Step 4: Use Mediation and Other Dispute Resolution Options</h2>
                <p style={prose}>
                  If talking isn&apos;t working, a neutral person can help. In mediation, a mediator helps both sides work
                  toward a solution in a confidential setting. The mediator doesn&apos;t decide who is right.
                </p>

                <h3 style={h3Style}>Available Options</h3>
                <ul style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem" }}>
                  <li>
                    <strong>Dispute Settlement Centre of Victoria (DSCV):</strong> a government mediation service, free for
                    eligible disputes. The{" "}
                    <a
                      href="https://www.vic.gov.au/dispute-settlement-centre-victoria"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      DSCV website
                    </a>{" "}
                    explains who can use it and how to apply.
                  </li>
                  <li>
                    <strong>Private mediation:</strong> you pay a mediator, but you can often start sooner and pick the
                    person.
                  </li>
                  <li>
                    <strong>Court and VCAT mediation:</strong> once a case has started, the court or VCAT may send it to
                    mediation or hold a compulsory conference.
                  </li>
                </ul>

                <h3 style={h3Style}>The Legal Expectation to Try to Resolve the Dispute First</h3>
                <p style={prose}>
                  Yes. The Civil Procedure Act 2010 (Vic) puts overarching obligations on everyone in a Victorian court
                  case, including to use reasonable endeavours to resolve the dispute by agreement (see section 22). In
                  federal court matters, the Civil Dispute Resolution Act 2011 (Cth) goes a step further. Before filing,
                  you need to show you took{" "}
                  <Link href="/blog/what-is-the-civil-dispute-resolution-act-2011-australia/">
                    genuine steps to resolve the dispute
                  </Link>
                  , and you file a statement saying so. Keep a record of every attempt to settle. If costs are argued
                  about later, it helps to show you tried.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Step 5: Go to VCAT or a Court</h2>
                <p style={prose}>
                  If the dispute can&apos;t be settled, a formal claim may be the next move. Where you go depends mostly
                  on how much is at stake and what kind of dispute it is.
                </p>

                <h3 style={h3Style}>Where to Bring a Civil Claim in Victoria</h3>
                <div style={{ overflowX: "auto", margin: "0.5rem 0 1rem" }}>
                  <table style={tableStyle}>
                    <thead>
                      <tr style={{ background: "var(--navy-900)", color: "var(--white)" }}>
                        <th style={thStyle}>Forum</th>
                        <th style={thStyle}>Typical use</th>
                        <th style={thStyle}>Key points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [
                          "VCAT",
                          "Many consumer, tenancy, building and smaller civil disputes",
                          "Less formal, lower fees, limited legal representation. Check VCAT for its current limits",
                        ],
                        [
                          "Magistrates’ Court",
                          "Claims up to $100,000",
                          "Claims under $10,000 are generally referred to arbitration",
                        ],
                        [
                          "County Court",
                          "Larger or more complex claims",
                          "No general monetary limit",
                        ],
                        [
                          "Supreme Court",
                          "Complex, high-value or significant legal issues",
                          "Most formal and most expensive",
                        ],
                      ].map((row) => (
                        <tr key={row[0]}>
                          <td style={{ ...tdStyle, fontWeight: 600 }}>{row[0]}</td>
                          <td style={tdStyle}>{row[1]}</td>
                          <td style={tdStyle}>{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 style={h3Style}>Small Claims Under $10,000</h3>
                <p style={prose}>
                  In the Magistrates&apos; Court, claims under $10,000 are usually referred to arbitration. It&apos;s a
                  simpler hearing, set up to keep costs down. Rules and thresholds can change, so check them when you
                  file.
                </p>

                <h3 style={h3Style}>Do I need help with court documents?</h3>
                <p style={prose}>
                  VCAT and court forms are strict about format and content, and mistakes cause delays. It&apos;s worth
                  having your{" "}
                  <Link href="/civil-lawyers-melbourne/court-document-preparation-lawyer-melbourne/">
                    court documents prepared properly
                  </Link>{" "}
                  from the start, rather than fixing them after they&apos;ve been rejected.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>What Are the Most Common Civil Disputes in Melbourne?</h2>
                <p style={{ ...prose, marginBottom: "0.75rem" }}>Common civil disputes and where they usually go</p>
                <div style={{ overflowX: "auto", margin: "0.5rem 0 1rem" }}>
                  <table style={tableStyle}>
                    <thead>
                      <tr style={{ background: "var(--navy-900)", color: "var(--white)" }}>
                        <th style={thStyle}>Dispute type</th>
                        <th style={thStyle}>Example</th>
                        <th style={thStyle}>Usual first step</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [
                          "Unpaid debts and invoices",
                          "Customer doesn’t pay for goods or services",
                          "Letter of demand",
                        ],
                        [
                          "Contract disputes",
                          "One side doesn’t perform the agreement",
                          "Review the contract, then negotiate",
                        ],
                        [
                          "Property disputes",
                          "Disagreements over land, boundaries or neighbours",
                          "Mediation, DSCV",
                        ],
                        [
                          "Building disputes",
                          "Defective or incomplete work",
                          "Building and Plumbing Commission",
                        ],
                        [
                          "Business and partnership disputes",
                          "Disagreements between owners or suppliers",
                          "Negotiation, mediation",
                        ],
                        [
                          "Consumer disputes",
                          "Faulty goods or poor service",
                          "Complaint to the supplier, then VCAT",
                        ],
                      ].map((row) => (
                        <tr key={row[0]}>
                          <td style={{ ...tdStyle, fontWeight: 600 }}>{row[0]}</td>
                          <td style={tdStyle}>{row[1]}</td>
                          <td style={tdStyle}>{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 style={h2Style}>How Do I Choose the Right Path for My Dispute?</h2>
                <p style={{ ...prose, marginBottom: "0.5rem" }}>Ask yourself six questions:</p>
                <ol style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem", display: "grid", gap: "0.5rem" }}>
                  <li>How much is in dispute?</li>
                  <li>Do I have the documents to prove it?</li>
                  <li>Is a deadline or limitation period coming up?</li>
                  <li>Does the contract require a particular process?</li>
                  <li>Do I want to keep a relationship with the other party?</li>
                  <li>Could the other side actually pay if I win?</li>
                </ol>

                <h3 style={h3Style}>Costs to Consider</h3>
                <p style={prose}>
                  Costs add up with filing fees, lawyer fees, mediator fees, and the risk of paying part of the other
                  side&apos;s costs if you lose. And even when you win, you don&apos;t always get all your legal costs
                  back. So, ask for a cost estimate before you commit, and compare it with the amount in dispute.{" "}
                  <em>(Fees are set by courts and tribunals and change, so check the current schedule.)</em>
                </p>
                <p style={{ ...prose, fontStyle: "italic" }}>
                  Example: spending $15,000 to recover a $12,000 debt from someone with no assets may not make sense. A
                  negotiated payment plan could leave you better off.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>What Happens After a Decision? How Do I Enforce It?</h2>
                <p style={prose}>
                  Winning a judgment is not the same as getting paid. Common enforcement options include:
                </p>
                <ul style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem" }}>
                  <li>an instalment order, where the court sets a payment schedule</li>
                  <li>an oral examination of the debtor about their assets</li>
                  <li>a warrant to seize property</li>
                  <li>
                    a garnishee order, which redirects money owed to the debtor, such as wages or bank funds
                  </li>
                </ul>
                <p style={prose}>
                  It&apos;s worth getting advice on how to{" "}
                  <Link href="/civil-lawyers-melbourne/debt-dispute-lawyer-melbourne/">recover the debt</Link> before
                  spending more on enforcement.
                </p>
              </section>

              <section>
                <h2 style={h2Style}>Practical Tips for Resolving a Civil Dispute</h2>
                <ol style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem", display: "grid", gap: "0.5rem" }}>
                  <li>Act early. Waiting can cost you evidence and time limits.</li>
                  <li>Keep everything in writing.</li>
                  <li>Keep copies of every document and a simple timeline.</li>
                  <li>Stay calm and factual in all your messages.</li>
                  <li>Take settlement offers seriously, even small ones.</li>
                  <li>Get advice before you send anything that admits fault.</li>
                </ol>
              </section>

              <section>
                <h2 style={h2Style}>Related Guides</h2>
                <p style={{ ...prose, marginBottom: "0.5rem" }}>You may also find these guides useful:</p>
                <ul style={{ ...prose, marginTop: 0, paddingLeft: "1.35rem" }}>
                  <li>
                    <Link href="/civil-lawyers-melbourne/legal-notice-lawyer-melbourne/">
                      Letter of Demand in Victoria: What to Include and What Happens Next?
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/what-is-the-civil-dispute-resolution-act-2011-australia/">
                      What is the Civil Dispute Resolution Act 2011?
                    </Link>
                  </li>
                </ul>
              </section>

              <section>
                <h2 style={h2Style}>How Can Bansal Lawyers Help With a Civil Dispute?</h2>
                <p style={prose}>
                  We help clients understand their realistic options before money is spent on proceedings, prepare letters
                  of demand, negotiate settlements, and act in VCAT and court matters.
                </p>
                <p style={prose}>
                  Most clients start by talking through their{" "}
                  <Link href="/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/">
                    options in a civil dispute
                  </Link>
                  , so you know where you stand before you decide anything.
                </p>
                <p style={prose}>
                  If it looks like heading to a hearing, we also act in{" "}
                  <Link href="/civil-lawyers-melbourne/civil-litigation-lawyer-melbourne/">civil litigation</Link> in
                  Victorian courts and VCAT.
                </p>
                <p style={prose}>
                  And if your issue isn&apos;t strictly a dispute, we cover a wide range of{" "}
                  <Link href="/civil-lawyers-melbourne/">civil law matters in Melbourne</Link> too.
                </p>

                <h2 style={h2Style}>What Is the Next Step?</h2>
                <p style={prose}>
                  <Link href="/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/">Speak with a civil lawyer</Link>{" "}
                  or call{" "}
                  <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a>. We&apos;re at{" "}
                  {businessDetails.address}, and we speak English, Hindi and Punjabi.
                </p>
              </section>

              <section id="faqs">
                <h2 style={{ ...h2Style, marginTop: 0 }}>Frequently Asked Questions</h2>
                {howToResolveACivilDisputeInVictoriaFaqs.map((faq, index) => (
                  <div key={faq.question}>
                    <h3 style={faqStyle}>
                      {index + 1}. {faq.question}
                    </h3>
                    <p
                      style={{
                        margin: index === howToResolveACivilDisputeInVictoriaFaqs.length - 1 ? 0 : "0 0 1rem",
                        ...prose,
                      }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </section>

              <div
                style={{
                  background: "var(--navy-900)",
                  color: "var(--white)",
                  padding: "2.25rem 2rem",
                  borderRadius: "var(--radius-md)",
                  marginTop: "0.5rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.5rem",
                    color: "var(--white)",
                    marginTop: 0,
                    marginBottom: "0.75rem",
                  }}
                >
                  Need Advice on a Civil Dispute in Victoria?
                </h3>
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.85)",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    marginBottom: "1.5rem",
                  }}
                >
                  Bansal Lawyers advises on letters of demand, negotiation, mediation and VCAT or court steps for
                  individuals and businesses across Melbourne and Victoria.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  <ButtonLink href="/contact" variant="primary">
                    Book a Consultation
                  </ButtonLink>
                  <ButtonLink
                    href="/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/"
                    variant="secondary"
                  >
                    Civil Dispute Lawyers
                  </ButtonLink>
                </div>
              </div>
          </article>

          <div style={{ marginTop: "2.5rem" }}>
            <RecommendedArticles currentHref={HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_PATH} />
          </div>
        </Container>
      </Section>
    </>
  );
}