import Image from "next/image";
import Link from "next/link";
import { DynamicArticleMeta } from "@/components/blog/DynamicArticleMeta";
import { RecommendedArticles } from "@/components/blog/RecommendedArticles";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  Hero,
  HeroBookingPlaceholder,
  Section,
  TrustBar,
} from "@/components/ui";
import { howToAppealVisaRefusalArtFaqs } from "@/lib/how-to-appeal-visa-refusal-art-faqs";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import {
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
} from "@/lib/schema";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "How to Appeal a Visa Refusal at the ART in Australia" },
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
  background: "var(--navy-50, #f8fafc)",
  fontWeight: 700,
  color: "var(--navy-900)",
};

const tdStyle = {
  padding: "0.85rem 1rem",
  fontSize: "0.95rem",
  lineHeight: 1.55,
  verticalAlign: "top" as const,
  borderTop: "1px solid var(--line)",
};

const linkStyle = {
  color: "var(--brand, #0284c7)",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
};

export default function HowToAppealVisaRefusalArtPage() {
  const turnstileSiteKey = getTurnstileSiteKey();

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <Hero
        title={HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE}
        intro={
          <>
            <p>{HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION}</p>
            <DynamicArticleMeta
              publishedDate="Dec 08, 2026"
              category="Immigration Law"
              initialWords={4200}
              initialReadTime="17 min read"
            />
          </>
        }
        aside={
          <HeroBookingPlaceholder
            defaultPracticeArea="immigration"
            turnstileSiteKey={turnstileSiteKey}
          />
        }
      />

      <TrustBar
        items={[
          "ART Migration & Refugee Reviews",
          "Deadline & Evidence Strategy",
          "Bridging Visa & Work Conditions",
          "Melbourne CBD & Virtual Consultations",
        ]}
      />

      <Section tone="white">
        <Container>
          <div
            style={{
              maxWidth: "56rem",
              margin: "0 auto 2.5rem",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--line)",
              boxShadow: "var(--shadow)",
            }}
          >
            <Image
              src="/images/cases/court-case-review.webp"
              alt="How to appeal a visa refusal at the Administrative Review Tribunal in Australia — Bansal Lawyers"
              width={1200}
              height={675}
              sizes="(max-width: 900px) 100vw, 860px"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              priority
            />
          </div>

          <article data-blog-content style={{ width: "100%", display: "grid", gap: "0.25rem" }}>
            <section>
              <h2 style={{ ...h2Style, marginTop: 0 }}>
                What Is the Administrative Review Tribunal (ART)?
              </h2>
              <p style={prose}>
                The{" "}
                <Link href="/blog/difference-between-courts-and-administrative-review-tribunal" style={linkStyle}>
                  Administrative Review Tribunal (ART)
                </Link>{" "}
                is an independent body that reviews certain decisions made by the Australian Government, including many
                made by the Department of Home Affairs about visas. For migration matters the ART conducts a merits
                review: it looks at your case afresh, not just whether the Department made a legal mistake.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                From October 2024 the ART replaced the former Administrative Appeals Tribunal (AAT) for new reviews.
                If your letter refers to review rights, it will usually name the ART and explain who can apply and by
                when.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>Can You Appeal an Australian Visa Refusal to the ART?</h2>
              <p style={prose}>
                Sometimes. Not every refusal can be reviewed, and the person who must apply is not always the visa
                applicant. Your Department of Home Affairs refusal letter is the starting point: it should say whether
                you have review rights, which tribunal applies and the deadline. The ART cannot review a visa
                cancellation made personally by the Minister.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                If review is available, missing the deadline or lodging an incomplete application can end your chance at
                merits review, so treat the dates in the letter as fixed unless your letter says otherwise.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>Which Visa Refusal Decisions Can Be Reviewed by the ART?</h2>
              <p style={prose}>
                The ART can look at plenty of decisions made under the Migration Act 1958, but not all of them. Whether
                you can apply depends on the visa, where you were when the decision was made, and who made it. Here are
                the groups we see most often.
              </p>

              <h3 style={h3Style}>Student visa refusals</h3>
              <p style={prose}>
                If your student visa was refused, you might be able to ask the ART to look at it again. It depends on
                what your letter says. Refusals often come down to whether the Department believed you really intend to
                study, or whether it accepted your financial evidence. Fresh documents can sometimes answer both. Half of
                the student refusal reviews the ART finished between April and September 2026 took about 1 year 5
                months. Check your own letter before you plan around any date.
              </p>

              <h3 style={h3Style}>Partner visa refusals</h3>
              <p style={prose}>
                With partner visas, the refusal is often about whether the Department accepted that your relationship is
                genuine and ongoing. If your letter gives you review rights, the ART looks at the decision fresh, and
                you can give it new evidence. These reviews have been some of the slowest. In the ART&apos;s latest
                figures (1 May to 31 October 2026), half took 3 years 1 month. It&apos;s a long wait, so it&apos;s
                better to plan for it than get caught off guard.
              </p>

              <h3 style={h3Style}>Visitor visa refusals</h3>
              <p style={prose}>
                Some visitor visa refusals can be reviewed, but it turns on the visa and on whether you were in Australia
                or overseas when the Department decided. Sometimes the person who can apply isn&apos;t the visa
                applicant, and your letter will say who. Half of the visitor reviews the ART finished between April and
                September 2026 took about 1 year 1 month. If you have a trip coming up,{" "}
                <Link href="/immigration-lawyers-melbourne/" style={linkStyle}>
                  get advice on your visa options
                </Link>{" "}
                before you decide whether review is the right move.
              </p>

              <h3 style={h3Style}>Skilled and work visa refusals</h3>
              <p style={prose}>
                If a skilled or work visa was refused, the ART may be able to review it. It can also look at some
                nomination and sponsorship decisions, which matters when the problem sits with the employer rather than
                you. In that case the employer might be the one who applies. Half of the temporary work reviews
                finished between April and September 2026 took about 1 year 6 months. Your letter will tell you who can
                apply and by when.
              </p>

              <h3 style={h3Style}>Other eligible migration decisions</h3>
              <p style={prose}>
                The ART also reviews visa cancellations, bridging visa decisions, nomination and sponsorship decisions,
                some citizenship decisions, and{" "}
                <Link
                  href="/immigration-lawyers-melbourne/character-section-501-lawyer-melbourne/"
                  style={linkStyle}
                >
                  decisions made on character grounds
                </Link>
                . Character cases can have much shorter time limits. For some onshore decisions it&apos;s just 9 days.
                The ART can&apos;t review a visa cancellation made personally by the Minister. If your decision
                isn&apos;t on this list, ask anyway. Review rights come from the Act and the Regulations, not from a
                simple list.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                <strong>A note on review rights:</strong> Not every refusal can be reviewed. Your decision letter says
                whether you have review rights and who&apos;s allowed to apply. If the letter doesn&apos;t mention the
                ART, get it checked before you assume there&apos;s nothing to do.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>What Should You Do Immediately After Receiving a Visa Refusal?</h2>
              <p style={prose}>
                The first few days matter more than most people expect. The clock can start when you&apos;re taken to
                have received the decision, not when you finish reading it. Here&apos;s how to work through it.
              </p>

              <h3 style={h3Style}>Read the Department of Home Affairs Refusal Letter</h3>
              <p style={prose}>
                Read the whole letter, not just the first paragraph. It tells you why the Department refused, whether you
                can ask the ART to review the decision, and the deadline. Keep the email or envelope too, because the
                date you were notified can matter. If you&apos;ve lost the letter, you can still apply, but the ART needs
                enough details about you and the decision to treat your application as valid.
              </p>

              <h3 style={h3Style}>Check Your ART Review Rights and Deadline</h3>
              <p style={prose}>
                Find the part of the letter about review rights. The time limit depends on the type of decision and on
                whether you&apos;re in immigration detention, and the ART can&apos;t extend it for migration reviews. You
                also have to pay the fee within the deadline, not after it. If you&apos;re not sure which date applies,{" "}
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
                Write down each reason the Department gave, in your own words, then sort them. Some say you didn&apos;t
                meet a requirement, like missing evidence. Others say the Department didn&apos;t believe something you
                told it. A new bank statement won&apos;t fix a credibility finding on its own, so those reasons need a
                different kind of answer. Each reason becomes a heading for the evidence you gather next.
              </p>

              <h3 style={h3Style}>Collect Supporting Documents</h3>
              <p style={prose}>
                Start with what you&apos;ve already got: your application, anything you sent when the Department asked
                for more, and the decision letter. Then add what&apos;s changed since you applied. If you apply online,
                the ART lets you give documents at any time during the review, so you don&apos;t need everything on day
                one. Put things in date order and note which refusal reason each document answers.
              </p>

              <h3 style={h3Style}>Seek Legal Advice Before Lodging Your Application</h3>
              <p style={{ ...prose, marginBottom: 0 }}>
                You don&apos;t need a lawyer to apply. You can represent yourself, or use a registered migration agent or
                an Australian lawyer with a practising certificate. But a rushed application can waste your one shot at
                merits review, so early advice is worth it. A lawyer can{" "}
                <Link href="/immigration-lawyers-melbourne/visa-refusal-lawyer-melbourne/" style={linkStyle}>
                  explain the refusal reasons
                </Link>
                , tell you whether review is realistic, and help you decide what to file before the deadline.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>How to Apply for ART Review of a Visa Refusal</h2>
              <p style={prose}>
                Most people apply online through the ART portal. You will generally need a copy of the refusal decision
                and notification letter, the application fee (or a hardship reduction request where eligible), and the
                details shown in your letter. Pay and lodge before the deadline — for most migration reviews the ART
                cannot extend the time limit.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                After lodgement, you can usually upload more documents during the review if you apply online. Keep your
                contact details current and respond promptly if the ART asks for information.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>What Documents Do You Need for an ART Visa Refusal Appeal?</h2>
              <p style={prose}>
                The ART weighs your evidence, so it&apos;s worth getting right. The goal is to answer each reason in the
                refusal letter with a document, a short statement, or both. Most{" "}
                <strong>visa refusal appeal</strong> files include the following:
              </p>
              <ul style={{ ...prose, paddingLeft: "1.25rem", marginTop: 0 }}>
                <li>
                  <strong>Department refusal decision and notification letter.</strong> The ART asks for a copy when you
                  apply. It also shows your deadline and review rights.
                </li>
                <li>
                  <strong>Original visa application and supporting documents.</strong> Include what you gave the
                  Department and anything it asked for later. The ART looks at the decision again, so it needs to see what
                  the Department saw.
                </li>
                <li>
                  <strong>Evidence addressing each refusal reason.</strong> Match documents to reasons one by one. Where
                  paperwork can&apos;t explain something, a signed statement in your own words can fill the gap.
                </li>
                <li>
                  <strong>Updated employment, financial or relationship documents, where relevant.</strong> Think recent
                  payslips, current bank statements, proof you still live together. Anything that&apos;s changed since you
                  applied can matter.
                </li>
                <li>
                  <strong>Certified English translations of documents where required.</strong> If a document isn&apos;t in
                  English, expect to need a certified translation. Check with your adviser before you pay for
                  translations.
                </li>
              </ul>
              <p style={{ ...prose, marginBottom: 0 }}>
                If you apply online, you can add documents at any time during the review. Even so, send your main set
                early and label it clearly, so the ART can see how each document answers a refusal reason.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>How Much Does It Cost to Appeal a Visa Refusal at the ART?</h2>
              <p style={prose}>
                The ART charges an application fee for most migration reviews, and you need to pay it before your
                deadline. Here&apos;s how it works for most visa refusals, based on the{" "}
                <Link
                  href="https://www.art.gov.au/applying-review/fees"
                  style={linkStyle}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  ART fees page
                </Link>
                .
              </p>
              <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>Item</th>
                      <th style={thStyle}>What applies</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>Application fee (most migration decisions)</td>
                      <td style={tdStyle}>$3,727</td>
                    </tr>
                    <tr>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>Financial hardship</td>
                      <td style={tdStyle}>
                        You can ask for a 50% reduction. Pay the full fee, or 50% of it, by the deadline, then send the
                        reduction form with supporting documents.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>Refund</td>
                      <td style={tdStyle}>
                        50% if the ART sets aside the decision, varies it or sends it back to the Department. No refund
                        if the decision is affirmed.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>When to pay</td>
                      <td style={tdStyle}>Before the deadline for applying</td>
                    </tr>
                    <tr>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>Legal or agent fees</td>
                      <td style={tdStyle}>
                        Separate from the ART fee and set by the adviser. Only a registered migration agent or an
                        Australian lawyer with a practising certificate can charge you for representing you.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ ...prose, marginBottom: 0 }}>
                The fee goes up each 1 July, and the amount in force on the day you pay is the one that applies. Check
                the ART page on the day you lodge.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>How Long Does an ART Visa Appeal Take?</h2>
              <p style={prose}>
                It doesn&apos;t give you a single answer for any one case — the numbers swing a lot by visa type. The
                ART publishes timeframes for finished reviews, and the ART does not guarantee a timeframe for your
                individual case.
              </p>
              <p style={prose}>
                For migration reviews the ART finished between 1 May and 31 October 2026, half took 1 year 5 months or
                less and 95% were done within 2 years 10 months.
              </p>
              <p style={prose}>
                The category figures below are from that April to September 2026 release:
              </p>
              <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>Case category</th>
                      <th style={thStyle}>Half finished within</th>
                      <th style={thStyle}>95% finished within</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Bridging", "11 days", "1 year 2 months"],
                      ["Visitor", "1 year 1 month", "2 years 4 months"],
                      ["Student refusal", "1 year 5 months", "2 years 2 months"],
                      ["Temporary work", "1 year 6 months", "2 years 10 months"],
                      ["Family", "1 year 8 months", "3 years"],
                      ["All migration categories", "1 year 5 months", "2 years 10 months"],
                    ].map(([cat, half, pct95]) => (
                      <tr key={cat}>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>{cat}</td>
                        <td style={tdStyle}>{half}</td>
                        <td style={tdStyle}>{pct95}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={prose}>
                Partner reviews are slower. In the ART&apos;s latest figures (1 May to 31 October 2026), half took 3
                years 1 month and 95% were done within 3 years 11 months.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                If waiting would cause real harm, you can ask the ART to speed things up. Examples include a child under
                18, reuniting a child with a parent, or a child you have rights to under Family Law in a Hague
                Convention country. People in immigration detention have their cases sped up automatically.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>What Happens During the ART Visa Review Process?</h2>
              <p style={prose}>
                After a valid, on-time application is lodged and the fee is paid, the ART acknowledges the review and
                notifies the Department. The member looks at the decision again on the merits — the facts, evidence and
                law as they stand at review — not only whether the Department made a legal mistake.
              </p>
              <p style={prose}>
                You can usually file further documents if you applied online. The ART may send directions or invite
                comments on Department material. Some cases are decided on the papers; in others the ART lists a
                hearing. Hearings are less formal than court, but what you file and say still counts.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                When the review is finished, the ART may affirm the refusal, set aside the decision and substitute a new
                decision, vary the decision, or remit the case to the Department with instructions to reconsider.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>Can You Stay in Australia While Your ART Appeal Is Pending?</h2>
              <p style={prose}>
                Often yes, but it depends on the visa you hold. Many people who are in Australia when their visa is
                refused have a <strong>bridging visa</strong> that stays in effect while a valid, on-time review is
                pending. Not everyone does, and the details differ between bridging visa types.
              </p>
              <p style={prose}>
                Check your visa grant notice and your VEVO record to see what you hold and what conditions apply. If you
                lodge late, you can become unlawful, and that changes your options.
              </p>
              <p style={prose}>
                If the ART sends your case back to the Department, a linked bridging visa stays in effect while the
                Department looks at it again. If the ART affirms the refusal, the bridging visa can end soon after, and
                you may need a new one to stay lawful during court proceedings. Apply for that before your current one
                ends.
              </p>
              <p style={prose}>
                Work rights depend on the conditions on your bridging visa, so don&apos;t assume you can keep working.
                Travel is a separate issue. Leaving Australia can end some bridging visas, so check before you book
                flights.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                If you&apos;re facing{" "}
                <Link href="/immigration-lawyers-melbourne/visa-cancellation-lawyer-melbourne/" style={linkStyle}>
                  immigration detention or removal
                </Link>
                , get advice the same day.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>What Happens If the ART Rejects Your Visa Appeal?</h2>

              <h3 style={h3Style}>Understanding an Unfavourable ART Decision</h3>
              <p style={prose}>
                A rejected review is hard to hear after all that waiting, but it isn&apos;t always the end of the road.
                What you can do next depends on what the ART decided and how quickly you move. The deadlines here are
                short.
              </p>

              <h3 style={h3Style}>Judicial Review in the Federal Circuit and Family Court</h3>
              <p style={prose}>
                If the ART affirms the refusal, it has decided the Department&apos;s decision should stay as it is. Your
                visa remains refused, and the application fee isn&apos;t refunded. If you hold a bridging visa linked to
                the application, it can end 35 days after the ART&apos;s decision for visas granted on or after 19
                November 2016, according to the ART&apos;s 2024 fact sheet. Check your own notice, because the rules differ
                between visas.
              </p>
              <p style={prose}>
                If you think the ART got the law wrong, you can apply to the Federal Circuit and Family Court of
                Australia (Division 2) for <strong>judicial review</strong>. You generally have 35 days from the date of
                the ART&apos;s decision, which can be different from the date on your letter. You can ask for more time
                in the application, but the Court decides. The Court explains the forms on its{" "}
                <Link href="/immigration-lawyers-melbourne/judicial-review-lawyer-melbourne/" style={linkStyle}>
                  migration review page
                </Link>
                , and our note on{" "}
                <Link
                  href="/blog/understanding-judicial-review-of-migration-decisions-in-australia/"
                  style={linkStyle}
                >
                  how judicial review of migration decisions works
                </Link>{" "}
                walks through the steps.
              </p>

              <h3 style={h3Style}>What Is a Jurisdictional Error?</h3>
              <p style={prose}>
                A <strong>jurisdictional error</strong> is a legal mistake big enough that the decision wasn&apos;t
                validly made. Think of a decision-maker asking the wrong question, looking at the wrong issue, or getting
                a legal test wrong. It&apos;s not the same as the ART weighing your evidence differently from how you&apos;d
                hoped. If the Court finds one, it can send your case back to be decided again. It can&apos;t decide that
                you should get the visa.
              </p>

              <h3 style={h3Style}>Why Judicial Review Is Different from an ART Appeal</h3>
              <p style={prose}>
                The ART looks at your application afresh. A court only checks whether the decision was lawful.
                That&apos;s why the two need different preparation, and why{" "}
                <Link
                  href="/blog/difference-between-courts-and-administrative-review-tribunal/"
                  style={linkStyle}
                >
                  how the ART differs from a court
                </Link>{" "}
                is worth understanding before you choose.
              </p>
              <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle} />
                      <th style={thStyle}>ART review</th>
                      <th style={thStyle}>Judicial review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["What is checked", "The merits: facts, evidence and the law", "Whether the decision was lawful"],
                      [
                        "New evidence",
                        "Generally welcome",
                        "Generally not considered, unless it goes to the legal error",
                      ],
                      [
                        "Possible results",
                        "Affirm, set aside, vary or remit",
                        "Case sent back to decision-maker, or application dismissed",
                      ],
                      ["Time limit", "Set by your decision letter", "35 days from the decision"],
                    ].map(([row, art, court]) => (
                      <tr key={row}>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>{row}</td>
                        <td style={tdStyle}>{art}</td>
                        <td style={tdStyle}>{court}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 style={h2Style}>How Can an Immigration Lawyer Help With an ART Appeal?</h2>
              <p style={prose}>
                No lawyer can promise you an outcome, and if someone does, be wary. What a lawyer can do is make sure your
                application is valid, on time and aimed at the right target. That usually starts with reading the decision
                letter and confirming your review rights and deadline.
              </p>
              <p style={prose}>
                From there, we work out what the Department got wrong or didn&apos;t see, and which documents answer each
                reason. We draft written submissions where they&apos;ll help, and get you ready for the questions you might
                face at the hearing. If the ART affirms the refusal, we can talk through{" "}
                <Link href="/immigration-lawyers-melbourne/judicial-review-lawyer-melbourne/" style={linkStyle}>
                  whether a court challenge is realistic
                </Link>{" "}
                before your 35 days run out.
              </p>
              <p style={{ ...prose, marginBottom: 0 }}>
                If you&apos;ve got a refusal letter in your hand, you can{" "}
                <Link href="/contact/" style={linkStyle}>
                  book a time to talk
                </Link>{" "}
                through your options. New clients can start with a free 10-minute introduction. Bring the letter, your
                original application and any evidence you already have.
              </p>
            </section>

            <section>
              <h2 style={h2Style}>Frequently Asked Questions About ART Visa Appeals</h2>
              {howToAppealVisaRefusalArtFaqs.map((faq, index) => (
                <div key={faq.question}>
                  <h3 style={faqStyle}>{faq.question}</h3>
                  <p
                    style={{
                      ...prose,
                      marginBottom:
                        index === howToAppealVisaRefusalArtFaqs.length - 1 ? "1.5rem" : "1rem",
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              ))}
            </section>

            <section>
              <h2 style={h2Style}>Get Legal Assistance With Your ART Visa Appeal</h2>
              <p style={{ ...prose, marginBottom: "1.25rem" }}>
                Visa refusals are time-sensitive. If your letter gives you ART review rights, the deadline and evidence
                strategy need attention straight away. Bansal Lawyers advises on student, partner, skilled, visitor and
                character-related ART reviews from Melbourne for clients across Australia.
              </p>
              <div
                style={{
                  background: "var(--navy-900)",
                  color: "var(--white)",
                  padding: "2.25rem 2rem",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  <ButtonLink href="/contact/" variant="primary">
                    Book a Consultation
                  </ButtonLink>
                  <ButtonLink href="/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne/" variant="secondary">
                    ART Appeal Lawyers
                  </ButtonLink>
                </div>
              </div>
            </section>

            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--ink-muted, #64748b)",
                lineHeight: 1.6,
                marginTop: "1.5rem",
                marginBottom: 0,
              }}
            >
              <strong>Disclaimer:</strong> This article is general information only and is not legal advice. Speak with
              a qualified lawyer about your own refusal letter and deadlines.
            </p>
          </article>

          <div style={{ marginTop: "2.5rem" }}>
            <RecommendedArticles currentHref={HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH} />
          </div>
        </Container>
      </Section>
    </>
  );
}
