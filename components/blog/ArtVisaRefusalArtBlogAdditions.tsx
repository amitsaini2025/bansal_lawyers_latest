import Link from "next/link";
import { howToAppealVisaRefusalArtFaqs } from "@/lib/how-to-appeal-visa-refusal-art-faqs";

const sectionWrap = { marginBottom: "2.75rem" } as const;

const h2Style = {
  fontSize: "1.65rem",
  fontWeight: 700,
  color: "#0f172a",
  marginBottom: "1rem",
  borderBottom: "2px solid #e2e8f0",
  paddingBottom: "0.5rem",
} as const;

const h3Style = {
  fontSize: "1.2rem",
  fontWeight: 700,
  color: "#0f172a",
  marginTop: "1.25rem",
  marginBottom: "0.5rem",
} as const;

const faqH3Style = {
  fontSize: "1.15rem",
  fontWeight: 700,
  color: "#0f172a",
  marginTop: "1.5rem",
  marginBottom: "0.5rem",
} as const;

const prose = {
  fontSize: "1.05rem",
  lineHeight: 1.75,
  color: "#334155",
  marginBottom: "1rem",
} as const;

const linkStyle = { color: "#0284c7", textDecoration: "underline" } as const;

/** Extra ART blog sections from the content brief — inserted without replacing existing sections. */
export function ArtVisaRefusalArtBlogAdditions() {
  return (
    <>
      <div style={sectionWrap}>
        <h2 style={h2Style}>Can You Appeal an Australian Visa Refusal to the ART?</h2>
        <p style={prose}>
          Sometimes. Not every refusal can be reviewed, and the person who must apply is not always the visa applicant.
          Your Department of Home Affairs refusal letter is the starting point: it should say whether you have review
          rights, which tribunal applies and the deadline. The ART cannot review a visa cancellation made personally by
          the Minister.
        </p>
        <p style={{ ...prose, marginBottom: 0 }}>
          If review is available, missing the deadline or lodging an incomplete application can end your chance at merits
          review, so treat the dates in the letter as fixed unless your letter says otherwise.
        </p>
      </div>

      <div style={sectionWrap}>
        <h2 style={h2Style}>Which Visa Refusal Decisions Can Be Reviewed by the ART?</h2>
        <p style={prose}>
          The ART can look at plenty of decisions made under the Migration Act 1958, but not all of them. Whether you
          can apply depends on the visa, where you were when the decision was made, and who made it. Here are the groups
          we see most often.
        </p>

        <h3 style={h3Style}>Student visa refusals</h3>
        <p style={prose}>
          If your student visa was refused, you might be able to ask the ART to look at it again. It depends on what your
          letter says. Refusals often come down to whether the Department believed you really intend to study, or whether
          it accepted your financial evidence. Fresh documents can sometimes answer both. Half of the student refusal
          reviews the ART finished between April and September 2026 took about 1 year 5 months. Check your own letter
          before you plan around any date.
        </p>

        <h3 style={h3Style}>Partner visa refusals</h3>
        <p style={prose}>
          With partner visas, the refusal is often about whether the Department accepted that your relationship is genuine
          and ongoing. If your letter gives you review rights, the ART looks at the decision fresh, and you can give it
          new evidence. These reviews have been some of the slowest. In the ART&apos;s latest figures (1 May to 31
          October 2026), half took 3 years 1 month. It&apos;s a long wait, so it&apos;s better to plan for it than get
          caught off guard.
        </p>

        <h3 style={h3Style}>Visitor visa refusals</h3>
        <p style={prose}>
          Some visitor visa refusals can be reviewed, but it turns on the visa and on whether you were in Australia or
          overseas when the Department decided. Sometimes the person who can apply isn&apos;t the visa applicant, and your
          letter will say who. Half of the visitor reviews the ART finished between April and September 2026 took about 1
          year 1 month. If you have a trip coming up,{" "}
          <Link href="/immigration-lawyers-melbourne/" style={linkStyle}>
            get advice on your visa options
          </Link>{" "}
          before you decide whether review is the right move.
        </p>

        <h3 style={h3Style}>Skilled and work visa refusals</h3>
        <p style={prose}>
          If a skilled or work visa was refused, the ART may be able to review it. It can also look at some nomination and
          sponsorship decisions, which matters when the problem sits with the employer rather than you. In that case the
          employer might be the one who applies. Half of the temporary work reviews finished between April and September
          2026 took about 1 year 6 months. Your letter will tell you who can apply and by when.
        </p>

        <h3 style={h3Style}>Other eligible migration decisions</h3>
        <p style={prose}>
          The ART also reviews visa cancellations, bridging visa decisions, nomination and sponsorship decisions, some
          citizenship decisions, and{" "}
          <Link href="/immigration-lawyers-melbourne/character-section-501-lawyer-melbourne/" style={linkStyle}>
            decisions made on character grounds
          </Link>
          . Character cases can have much shorter time limits. For some onshore decisions it&apos;s just 9 days. The ART
          can&apos;t review a visa cancellation made personally by the Minister. If your decision isn&apos;t on this
          list, ask anyway. Review rights come from the Act and the Regulations, not from a simple list.
        </p>
        <p style={{ ...prose, marginBottom: 0 }}>
          <strong>A note on review rights:</strong> Not every refusal can be reviewed. Your decision letter says whether
          you have review rights and who&apos;s allowed to apply. If the letter doesn&apos;t mention the ART, get it
          checked before you assume there&apos;s nothing to do.
        </p>
      </div>

      <div style={sectionWrap}>
        <h2 style={h2Style}>What Should You Do Immediately After Receiving a Visa Refusal?</h2>
        <p style={prose}>
          The first few days matter more than most people expect. The clock can start when you&apos;re taken to have
          received the decision, not when you finish reading it. Here&apos;s how to work through it.
        </p>

        <h3 style={h3Style}>Read the Department of Home Affairs Refusal Letter</h3>
        <p style={prose}>
          Read the whole letter, not just the first paragraph. It tells you why the Department refused, whether you can
          ask the ART to review the decision, and the deadline. Keep the email or envelope too, because the date you were
          notified can matter. If you&apos;ve lost the letter, you can still apply, but the ART needs enough details about
          you and the decision to treat your application as valid.
        </p>

        <h3 style={h3Style}>Check Your ART Review Rights and Deadline</h3>
        <p style={prose}>
          Find the part of the letter about review rights. The time limit depends on the type of decision and on whether
          you&apos;re in immigration detention, and the ART can&apos;t extend it for migration reviews. You also have to
          pay the fee within the deadline, not after it. If you&apos;re not sure which date applies,{" "}
          <Link
            href="https://www.art.gov.au/applying-review/migration-and-refugee"
            style={linkStyle}
            rel="noopener noreferrer"
            target="_blank"
          >
            check which deadline applies
          </Link>{" "}
          before you do anything else.
        </p>

        <h3 style={h3Style}>Identify the Reasons for Refusal</h3>
        <p style={prose}>
          Write down each reason the Department gave, in your own words, then sort them. Some say you didn&apos;t meet a
          requirement, like missing evidence. Others say the Department didn&apos;t believe something you told it. A new
          bank statement won&apos;t fix a credibility finding on its own, so those reasons need a different kind of
          answer. Each reason becomes a heading for the evidence you gather next.
        </p>

        <h3 style={h3Style}>Collect Supporting Documents</h3>
        <p style={prose}>
          Start with what you&apos;ve already got: your application, anything you sent when the Department asked for more,
          and the decision letter. Then add what&apos;s changed since you applied. If you apply online, the ART lets you
          give documents at any time during the review, so you don&apos;t need everything on day one. Put things in date
          order and note which refusal reason each document answers.
        </p>

        <h3 style={h3Style}>Seek Legal Advice Before Lodging Your Application</h3>
        <p style={{ ...prose, marginBottom: 0 }}>
          You don&apos;t need a lawyer to apply. You can represent yourself, or use a registered migration agent or an
          Australian lawyer with a practising certificate. But a rushed application can waste your one shot at merits
          review, so early advice is worth it. A lawyer can{" "}
          <Link href="/immigration-lawyers-melbourne/visa-refusal-lawyer-melbourne/" style={linkStyle}>
            explain the refusal reasons
          </Link>
          , tell you whether review is realistic, and help you decide what to file before the deadline.
        </p>
      </div>

      <div style={sectionWrap}>
        <h2 style={h2Style}>Can You Stay in Australia While Your ART Appeal Is Pending?</h2>
        <p style={prose}>
          Often yes, but it depends on the visa you hold. Many people who are in Australia when their visa is refused have
          a bridging visa that stays in effect while a valid, on-time review is pending. Not everyone does, and the
          details differ between bridging visa types.
        </p>
        <p style={prose}>
          Check your visa grant notice and your VEVO record to see what you hold and what conditions apply. If you lodge
          late, you can become unlawful, and that changes your options.
        </p>
        <p style={prose}>
          Work rights depend on the conditions on your bridging visa, so don&apos;t assume you can keep working. Travel is a
          separate issue. Leaving Australia can end some bridging visas, so check before you book flights.
        </p>
        <p style={{ ...prose, marginBottom: 0 }}>
          If you&apos;re facing{" "}
          <Link href="/immigration-lawyers-melbourne/visa-cancellation-lawyer-melbourne/" style={linkStyle}>
            immigration detention or removal
          </Link>
          , get advice the same day.
        </p>
      </div>
    </>
  );
}

export function ArtVisaRefusalArtBlogFaqSection() {
  return (
    <div style={sectionWrap}>
      <h2 style={h2Style}>Frequently Asked Questions About ART Visa Appeals</h2>
      {howToAppealVisaRefusalArtFaqs.map((faq, index) => (
        <div key={faq.question}>
          <h3 style={faqH3Style}>{faq.question}</h3>
          <p
            style={{
              ...prose,
              marginBottom: index === howToAppealVisaRefusalArtFaqs.length - 1 ? 0 : "1rem",
            }}
          >
            {faq.answer}
          </p>
        </div>
      ))}
    </div>
  );
}