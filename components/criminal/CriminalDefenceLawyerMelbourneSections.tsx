import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui";
import { businessDetails } from "@/lib/site";

const wrap = { maxWidth: "52rem", margin: "0 auto" } as const;
const lead = {
  fontSize: "1.08rem",
  lineHeight: "1.75",
  color: "var(--ink)",
  marginTop: "1rem",
} as const;
const body = {
  fontSize: "1.05rem",
  lineHeight: "1.75",
  color: "var(--ink-secondary)",
  marginTop: "0.75rem",
} as const;
const h3 = { marginTop: "1.25rem", fontSize: "1.25rem", scrollMarginTop: "6rem" } as const;

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse" as const,
  minWidth: "520px",
  background: "var(--white)",
  border: "1px solid var(--line)",
};

const thCell = {
  padding: "0.85rem 1rem",
  textAlign: "left" as const,
  fontSize: "0.95rem",
};

const defenceMatters = [
  "Criminal defence advice across Victorian summary and indictable charges",
  "Urgent legal advice before police interviews and protecting your right to silence",
  "Bail applications in the Magistrates' Court, Bail and Remand Court and urgent hearings",
  "Assault, violence and reckless conduct charges under the Crimes Act 1958",
  "Theft, receiving stolen goods and property offences",
  "Fraud, dishonesty and deception allegations",
  "Drug possession, cultivation and trafficking matters",
  "Traffic offences, dangerous driving and drink or drug driving",
  "Family violence criminal charges and intervention order breaches",
  "Reviewing prosecution briefs, CCTV, forensic material and witness statements",
  "Charge negotiations and summary case conferences where appropriate",
  "Mentions, committals, contested hearings and pleas in mitigation",
];

const defenceMethodSteps = [
  "Reading your charge sheet, summons, bail papers and police narrative as soon as you have them",
  "Explaining your procedural rights, bail position and right to silence before police questioning",
  "Reviewing prosecution evidence and checking how it was obtained",
  "Identifying legal and factual defences, and whether diversion or negotiation might be open",
  "Preparing witnesses, documents and submissions for each court date",
  "Appearing in court and presenting your instructions clearly to the magistrate or judge",
];

const costFactors: [string, string][] = [
  [
    "Type of charge and court",
    "Summary Magistrates' Court matters usually need less preparation than indictable charges that may go to the County or Supreme Court.",
  ],
  [
    "Number of court dates",
    "Each mention, committal step or hearing needs briefing, documents and attendance time.",
  ],
  [
    "Police interview and bail urgency",
    "Short deadlines for interviews or bail hearings often need faster turnaround.",
  ],
  [
    "Size of the brief of evidence",
    "Longer witness statements, footage and records take more time to review properly.",
  ],
  [
    "Guilty plea vs contested hearing",
    "A negotiated guilty plea is usually less work than a full defended hearing or trial.",
  ],
  [
    "Experts and interpreters",
    "Reports, interpreters or special listings add to preparation and hearing time.",
  ],
];

export function CriminalDefenceLawyerMelbourneSections() {
  return (
    <>
      <Section tone="white" id="dedicated-advice">
        <Container>
          <div style={wrap}>
            <h2>Dedicated Criminal Defence Legal Advice Across Victoria</h2>
            <p style={lead}>
              A criminal charge in Victoria can move quickly—from a police interview request to a court date on
              your paperwork within days. What you do in that window matters.
            </p>
            <p style={body}>
              Bansal Lawyers is based in the Melbourne CBD and advises people facing police investigations,
              charges and court proceedings across Victoria. We read your charge sheet or summons, explain what
              the prosecution has to prove and set out practical next steps in plain English.
            </p>
            <p style={body}>
              For our full practice overview, visit our{" "}
              <Link href="/criminal-lawyers-melbourne/">Criminal Lawyers Melbourne</Link> hub, or read about{" "}
              <Link href="/criminal-lawyers-melbourne/assault-lawyer-melbourne/">
                Assault Lawyer Melbourne
              </Link>{" "}
              matters if that matches your charge.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="why-choose">
        <Container>
          <div style={wrap}>
            <h2>Why Choose Bansal Lawyers for Criminal Defence?</h2>
            <p style={lead}>
              Choosing who represents you is personal. Here is how we work, without a sales pitch.
            </p>

            <h3 style={h3}>The Lawyers on Our Criminal Defence Team</h3>
            <p style={body}>
              Our <strong>criminal defence legal team</strong> includes two lawyers who work on criminal matters.
              Ajay Bansal{" "}
              <Link href="/about/ajay-bansal">founded Bansal Lawyers</Link> and is its Director and Principal
              Lawyer. He has 7 years in practice, appears in the Victorian and Federal courts, and speaks English,
              Hindi and Punjabi. Michael Saleh is a <strong>criminal law solicitor Melbourne</strong> clients can
              instruct on police interviews, bail applications, traffic offences and assault charges. He is admitted
              to the Supreme Court of Victoria, has appeared in the Magistrates&apos; Court of Victoria, and speaks
              English and Arabic. Ask when you book who will handle your matter.
            </p>

            <h3 style={h3}>Plain English, in Your Language</h3>
            <p style={body}>
              Reading a charge sheet in your second language is hard. Court papers are in English, but you can talk
              them through with us in English, Hindi, Punjabi or Arabic, depending on who is available, so confirm
              when you book. We explain what the charge means, what the police have to prove and what your options
              look like, in everyday words. If a legal term is needed, we will explain it in a short phrase. Sharing
              a language does not replace legal skill. It does mean your lawyer hears the whole story.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="what-to-ask">
        <Container>
          <div style={wrap}>
            <h2>What to Ask Any Lawyer Before You Hire Them</h2>
            <p style={lead}>
              Looking for an <strong>experienced criminal defence lawyer Melbourne</strong> has to offer? Do not
              rely on adjectives. Ask these:
            </p>
            <ul className="points-list" style={{ marginTop: "1rem" }}>
              <li>Do you appear in the court my charge is listed in?</li>
              <li>What will this cost, in writing?</li>
              <li>Who will actually handle my matter?</li>
              <li>What happens if I cannot make a date?</li>
            </ul>
            <p style={body}>
              We will answer all of it. We also will not promise a result, because nobody honestly can. When you
              book, we confirm the consultation fee before any work starts, and later costs depend on the matter.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="charges-we-assist">
        <Container>
          <SectionHeader
            eyebrow="Areas of practice"
            title="Criminal Charges & Proceedings We Assist With"
            intro="We provide criminal defence advice and court representation across major areas of Victorian criminal law. When you contact us, we will confirm whether we can act in your specific charge."
          />
          <div className="matters-grid">
            {defenceMatters.map((item) => (
              <div key={item} className="matter-item">
                <svg className="matter-item__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p style={{ ...body, maxWidth: "52rem", margin: "2rem auto 0" }}>
            For urgent custody matters, our{" "}
            <Link href="/criminal-lawyers-melbourne/bail-application-lawyer-melbourne/">
              Bail Application Lawyer Melbourne
            </Link>{" "}
            team can prepare rapid court applications.
          </p>
        </Container>
      </Section>

      <Section tone="white" id="how-we-build">
        <Container>
          <div style={wrap}>
            <h2>How We Build Your Criminal Defence</h2>
            <p style={lead}>
              Every case is different, but solid preparation usually follows the same shape:
            </p>
            <ul className="points-list" style={{ marginTop: "1rem" }}>
              {defenceMethodSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={body}>
              If police want an interview, speak to our{" "}
              <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
                Police Interview Lawyer Melbourne
              </Link>{" "}
              team before you answer questions. When your matter proceeds to court, our{" "}
              <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">
                Court Representation Lawyer Melbourne
              </Link>{" "}
              advocates can appear and put your position to the court.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="representation">
        <Container>
          <div style={wrap}>
            <h2>Criminal Defence Representation Across Melbourne and Victoria</h2>
            <p style={lead}>
              Bansal Lawyers is based in the Melbourne CBD and acts for people whose matters are listed in courts
              across the city and regional Victoria. Meet in person, by phone or by video—tell us your court and
              dates when you get in touch.
            </p>

            <h3 style={h3}>Meeting a Criminal Lawyer in the Melbourne CBD</h3>
            <p style={body}>
              If you are looking for a <strong>criminal lawyer Melbourne CBD</strong> clients can see quickly, our
              office is at {businessDetails.address}, between Swanston and Elizabeth Streets. Hours are Monday to
              Friday, 9:30 am to 6 pm. Bring your charge sheet or summons, photo ID and a short timeline of what
              happened. We will confirm whether we can help and what to do before your next date.
            </p>

            <h3 style={h3}>Courts and Locations We Act In</h3>
            <p style={body}>
              Our <strong>Melbourne criminal court representation</strong> work is mainly in the Magistrates&apos;
              Court of Victoria, including metropolitan and regional courts. We assist with a{" "}
              <Link href="/criminal-lawyers-melbourne/">wider range of criminal matters</Link> and will tell you if
              a higher-court case is outside what we can take on.
            </p>

            <h3 style={h3}>Charges and Matters We Assist With</h3>
            <p style={body}>
              As a <strong>criminal defence lawyer Victoria</strong> clients can instruct for Magistrates&apos;
              Court matters, we regularly assist with assault and violence charges, theft and fraud, drug offences,
              traffic and drink driving, bail applications, police interviews and criminal appeals. That includes{" "}
              <Link href="/criminal-lawyers-melbourne/intervention-order-breach-lawyer-melbourne/">
                breaching an intervention order
              </Link>
              —see what follows an intervention order breach charge if that is your situation.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="criminal-record">
        <Container>
          <div style={wrap}>
            <h2>Consequences of a Criminal Record</h2>
            <p style={lead}>
              A conviction is not just a penalty on the day. It can follow you into job applications, travel and
              licences. Victoria&apos;s spent convictions scheme means some convictions drop off your record, but
              not all of them.
            </p>

            <h3 style={h3}>Your Court Appearances Are Kept on Your Record</h3>
            <p style={body}>
              Victoria Police keeps a record of your involvement with the justice system on its LEAP database. It
              covers the Magistrates&apos;, Children&apos;s, County and Supreme Courts. Even a not guilty finding or
              a diversion is recorded. However, police will not release that information if you were found not
              guilty, or if you completed a diversion and met its conditions. Some driving infringements, such as
              drink driving or excessive speeding, can form part of your record if they carry a conviction. Your
              driving record is separate, and VicRoads keeps it.
            </p>

            <h3 style={h3}>Spent Convictions</h3>
            <p style={body}>
              Since 1 December 2021, Victoria has had a spent convictions scheme. Once a conviction is spent, it no
              longer forms part of your criminal record and, in most cases, you do not have to tell anyone about it.
              Some are spent immediately, some automatically after a period without reoffending, and some only after
              a court order. Serious convictions are not spent automatically. They include jail or detention of more
              than 30 months, sexual offences and serious violence offences. For those, you may need to apply to the
              Magistrates&apos; Court.
            </p>

            <h3 style={h3}>Work, Travel and Visas</h3>
            <p style={body}>
              Employers generally cannot ask about a spent conviction, but they can ask about convictions that are
              not spent, and a police check needs your written consent. Some jobs involving children or vulnerable
              people are closed to people with certain violent or sexual convictions. Checks generally look back
              ten years from sentencing for adults and five if you were under 18, with exceptions. Some countries
              refuse entry to people with convictions, so check with the embassy before applying for a visa. If you
              are not an Australian citizen, a charge can also raise{" "}
              <Link href="/immigration-lawyers-melbourne/character-section-501-lawyer-melbourne/">
                visa consequences of a conviction
              </Link>
              , so get immigration advice too.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="stakes">
        <Container>
          <div style={wrap}>
            <h2>Understanding the Stakes and Court Expectations</h2>
            <p style={lead}>
              A criminal charge can affect your freedom, work, licence and travel. Every choice—from whether to do a
              police interview to how you plead—has consequences you may not see straight away.
            </p>
            <p style={body}>
              We give realistic advice based on the evidence, not false promises. We check the paperwork, explain
              what the court expects on your dates and help you prepare properly. If we cannot help with your type
              of charge, we will say so early.
            </p>
            <p style={body}>
              To talk through your matter,{" "}
              <Link href="/contact/">book a consultation with Bansal Lawyers</Link>.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="if-charged">
        <Container>
          <div style={wrap}>
            <h2>What Should You Do If Police Charge You With an Offence?</h2>
            <p style={lead}>
              Being charged is a shock, and it is normal to feel panicked. Slow down if you can. The first few days
              matter, and most of what helps is simple.
            </p>

            <h3 style={h3}>The First Steps to Take</h3>
            <p style={body}>
              Short answer: keep your paperwork, keep quiet about the case, and get advice before you decide
              anything. Searching &ldquo;charged by police Melbourne&rdquo; usually means you want a clear to-do
              list, so here it is.
            </p>
            <ol className="points-list" style={{ marginTop: "1rem" }}>
              <li>Keep every document the police gave you, such as the charge sheet, summons or bail papers.</li>
              <li>Write down your court date, time and which court it is in.</li>
              <li>Do not discuss the case online or with witnesses. There is no such thing as speaking off the record.</li>
              <li>Do not delete messages, photos or other records.</li>
              <li>
                Get <strong>criminal charge legal advice</strong> before you agree to an interview or decide on a plea.
              </li>
            </ol>

            <h3 style={h3}>Reading Your Charge Sheet or Summons</h3>
            <p style={body}>
              A charge sheet lists the offence you are accused of. A summons is a notice telling you when and where
              to go to court. Check three things straight away: the offence, the date and the court. Missing your date
              can lead to a warrant for your arrest, so do not miss it.
            </p>
            <p style={body}>
              Charges are either summary or indictable. Summary offences are the less serious ones, and a magistrate
              deals with them. Indictable offences are more serious and can go to a higher court. A lawyer can tell you
              which one you are facing and what that means for the next steps.
            </p>

            <h3 style={h3}>Early Legal Advice Gives You More Options</h3>
            <p style={body}>
              Getting advice early gives you more choices. A lawyer can read the police material, check whether the
              evidence really fits the charge, explain bail and interviews, and help you plan before your first court
              date. No lawyer can promise how a case ends. If you would like to go through your paperwork together,
              you can <Link href="/contact/">book a time to talk it through</Link>.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="police-interviews">
        <Container>
          <div style={wrap}>
            <h2>Police Interviews and Your Legal Rights</h2>
            <p style={lead}>
              Police sometimes ask you to come in for an interview before anything is decided. It can sound like a
              quick chat. It is not. What you say can become evidence.
            </p>

            <h3 style={h3}>Your Right to Stay Silent When Police Ask Questions</h3>
            <p style={body}>
              Generally, no. You have the right to silence, which means you do not have to answer police questions
              about an alleged offence. If you have searched &ldquo;right to silence Victoria&rdquo;, that is the
              short version. You may need to confirm your name and address when lawfully asked. Police should caution
              you that anything you say may be used in evidence. Silence in a formal interview cannot be used against
              you as proof of guilt in the way people often fear—but get advice on your situation before you decide.
            </p>

            <h3 style={h3}>Speaking to a Lawyer Before the Interview</h3>
            <p style={body}>
              Under the Crimes Act 1958 (Vic), you generally have the right to communicate with a lawyer before
              questioning. A <strong>police interview lawyer Melbourne</strong> clients can call at short notice can
              explain what police can and cannot ask, and what a <strong>police questioning lawyer</strong> would need
              from you to advise properly. You can{" "}
              <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
                talk through your options before agreeing to an interview
              </Link>
              .
            </p>

            <h3 style={h3}>You Keep Your Rights During the Police Interview</h3>
            <p style={body}>
              Police should give a formal caution. Serious offences are usually recorded on audio-visual equipment.
              You can ask for an interpreter if you need one, and for medical attention if you are unwell. You can
              stop the interview to get more legal advice. Casual comments before or after the recorded interview can
              still be written down and used—so treat every contact with police as on the record.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="bail">
        <Container>
          <div style={wrap}>
            <h2>Bail Applications and Bail Conditions in Victoria</h2>
            <p style={lead}>
              Bail laws in Victoria have tightened since 2025. Whether you can wait for your case at home depends on
              the charge, your history and the risk the court sees if you are released.
            </p>

            <h3 style={h3}>Courts Decide Bail by Assessing the Risk</h3>
            <p style={body}>
              The court asks whether you would be an unacceptable risk if released. It looks at whether you might miss
              court, commit a serious offence, interfere with witnesses or put someone&apos;s safety at risk. For some
              serious or repeat charges, you must clear a harder test first.
            </p>
            <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ background: "var(--navy-900)", color: "var(--white)" }}>
                    <th style={thCell}>Test</th>
                    <th style={thCell}>When it applies (examples)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Unacceptable risk", "Almost everyone who applies for bail"],
                    [
                      "Show compelling reason",
                      "Some serious charges, such as serious gun or arson offences, and some repeat alleged offending",
                    ],
                    [
                      "Exceptional circumstances",
                      "The most serious charges, such as armed robbery, aggravated burglary, home invasion and carjacking",
                    ],
                  ].map(([test, when], index) => (
                    <tr
                      key={test}
                      style={{
                        borderBottom: "1px solid var(--line)",
                        background: index % 2 === 1 ? "var(--sand-50)" : undefined,
                      }}
                    >
                      <td style={{ ...thCell, fontWeight: 600, color: "var(--navy-900)" }}>{test}</td>
                      <td style={{ ...thCell, color: "var(--ink-secondary)" }}>{when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={body}>The lists change, so check which test applies to your charge.</p>

            <h3 style={h3}>Bail Conditions and What Happens If You Break Them</h3>
            <p style={body}>
              Bail conditions are the rules you follow while you wait for your case. Common ones include reporting to
              police and staying home during curfew hours. Break them and you can be arrested, and your bail can be
              changed or revoked. Breaching bail conditions is also now a separate offence, with a maximum penalty of
              three months&apos; imprisonment. Read every condition when you are released, and ask if anything is
              unclear. If a condition clashes with work or caring responsibilities, a lawyer can ask the court to vary
              it.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="warm" id="court-process">
        <Container>
          <div style={wrap}>
            <h2>How the Criminal Court Process Works in Victoria</h2>
            <p style={lead}>
              Most criminal cases start in the Magistrates&apos; Court. The path from there depends on whether your
              charge is summary or indictable.
            </p>

            <h3 style={h3}>Summary Offences in the Magistrates&apos; Court</h3>
            <p style={body}>
              Summary cases start and finish in the Magistrates&apos; Court. You will usually have a mention hearing
              first, where you plead guilty or not guilty. The case may be adjourned for legal advice, negotiation or
              a hearing date. Some guilty pleas can be finalised on an early date. Traffic charges can carry licence
              consequences—see{" "}
              <Link href="/criminal-lawyers-melbourne/traffic-offence-lawyer-melbourne/">
                traffic offences that risk your licence
              </Link>
              .
            </p>

            <h3 style={h3}>Indictable Offences and Committal</h3>
            <p style={body}>
              Indictable offences are the more serious charges. The Magistrates&apos; Court handles the early stage,
              called a committal, before a case goes to the County Court or Supreme Court. From 28 December 2025, a{" "}
              <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">new committal process</Link>{" "}
              applies. It involves a filing hearing, a mandatory committal case conference, a committal mention and, in
              some cases, a committal hearing. Some matters, including family violence, sex offences and stalking, are
              committed straight to the higher court at the mention. The magistrate can also decide whether some
              charges stay in the Magistrates&apos; Court.
            </p>

            <h3 style={h3}>Plea, Diversion and Sentencing</h3>
            <p style={body}>
              Your plea is your decision, made after advice. Some people are offered diversion in the
              Magistrates&apos; Court, which can let a charge be dealt with without a conviction if you meet agreed
              conditions. Whether it is open to you depends on the charge and the prosecutor&apos;s position. If you
              are found guilty, outcomes range from a fine to a community corrections order to jail in serious cases. A
              lawyer can{" "}
              <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">
                appear for you at each hearing
              </Link>{" "}
              and present your plea and background to the magistrate. That is what{" "}
              <strong>criminal court representation Melbourne</strong> usually means in practice.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="costs">
        <Container>
          <div style={wrap}>
            <h2>Criminal Defence Costs in Melbourne</h2>
            <p style={lead}>
              There is no single price for criminal defence work. It depends on the charge, the court and how much
              preparation your case needs. Here is what affects cost, what you are entitled to ask for, and where
              free help may be available.
            </p>

            <h3 style={h3}>What Affects the Cost</h3>
            <p style={body}>
              Costs vary with the case, so there is not one number we can honestly give you. These are the main things
              that move it.
            </p>
            <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={{ background: "var(--navy-900)", color: "var(--white)" }}>
                    <th style={thCell}>Factor</th>
                    <th style={thCell}>Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {costFactors.map(([factor, why], index) => (
                    <tr
                      key={factor}
                      style={{
                        borderBottom: "1px solid var(--line)",
                        background: index % 2 === 1 ? "var(--sand-50)" : undefined,
                      }}
                    >
                      <td style={{ ...thCell, fontWeight: 600, color: "var(--navy-900)", width: "32%" }}>
                        {factor}
                      </td>
                      <td style={{ ...thCell, color: "var(--ink-secondary)" }}>{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={h3}>Getting a Written Estimate</h3>
            <p style={body}>
              Under the Legal Profession Uniform Law, your lawyer must give you a written costs estimate if your total
              costs are likely to go over $750. At Bansal Lawyers, we confirm the consultation fee before any work
              starts, and later costs depend on the matter. If you would like to know the likely cost before you commit,
              you can <Link href="/contact/">ask for a fee estimate</Link> when you get in touch. Victoria Legal Aid may
              also assist in some matters, depending on your situation and the charge.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}