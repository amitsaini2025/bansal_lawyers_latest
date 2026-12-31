import type { ReactNode } from "react";
import Link from "next/link";

function ProseWrap({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`assault-doc-prose${className ? ` ${className}` : ""}`}>{children}</div>;
}

export function AssaultLawyerMelbourneIntroParagraphs() {
  return (
    <>
      <p className="assault-doc-lead">
        An assault allegation hits fast. Maybe police have called you, or a charge sheet has arrived, or someone
        has said they&apos;ll report you. Either way, your head is probably full of questions about work, family and
        what happens next.
      </p>
      <p>
        Bansal Lawyers assists people facing assault charges, police matters and court proceedings in Melbourne and
        across Victoria. If you need an{" "}
        <strong>assault lawyer in Melbourne</strong> for a confidential first conversation, you can call 1300 226 725
        or use the contact details at the end of this page.
      </p>
      <p>
        You don&apos;t need to have everything worked out before you reach out. Many people call after a police phone
        call, a charge sheet in the mail, or an intervention order they don&apos;t fully understand. Others call because
        a situation is escalating and they want to know where they stand. Either way, the first step is the same:
        find out exactly what you&apos;re accused of and what the police can actually prove.
      </p>
      <p>
        We assist with the full range of assault matters, from common assault to charges involving injury, as well as
        police interviews, bail, intervention order overlaps and hearings in the Magistrates&apos; Court. Every case turns
        on its own facts, so we listen first, explain the process in plain English and talk through your options before
        you decide anything.
      </p>
    </>
  );
}

export function AssaultLawyerMelbourneIntroSection() {
  return (
    <ProseWrap>
      <AssaultLawyerMelbourneIntroParagraphs />
    </ProseWrap>
  );
}

export function CriminalDefenceAdviceForAssaultSection() {
  return (
    <ProseWrap>
      <h2>Criminal Defence Advice for Assault Charges in Melbourne</h2>
      <p className="assault-doc-lead">
        Assault charges are not all the same. A push during an argument and a punch that breaks a jaw are treated very
        differently. What you&apos;re charged with depends on what police say you did, what evidence they have and whether
        anyone was injured.
      </p>
      <p>
        Early advice helps because you can find out exactly what you&apos;re accused of before you make decisions you
        can&apos;t undo. That includes whether to speak to police, how the court process works and what your options are,
        such as contesting the charge, negotiating or pleading guilty with a strong case on sentence. Assault is one
        part of criminal law, and a{" "}
        <Link href="/criminal-lawyers-melbourne/">Melbourne criminal lawyer</Link> should tailor the advice to your
        facts, not a template.
      </p>
    </ProseWrap>
  );
}

export function TypesOfAssaultChargesSection() {
  return (
    <ProseWrap>
      <h2>Types of Assault Charges in Victoria at a Glance</h2>
      <p className="assault-doc-lead">
        In Victoria, &quot;assault&quot; covers several different charges. The main differences are how serious the conduct was,
        whether there was an injury, and which court deals with it. The figures below are maximum penalties, not what most
        people receive.
      </p>
      <div className="assault-charges-table-wrap">
        <table className="assault-charges-table">
          <thead>
            <tr>
              <th scope="col">Charge</th>
              <th scope="col">Law</th>
              <th scope="col">Maximum penalty</th>
              <th scope="col">Where it is usually heard</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Common assault (also called unlawful assault)</th>
              <td>Summary Offences Act 1966 s 23</td>
              <td>3 months&apos; imprisonment or 15 penalty units</td>
              <td>Magistrates&apos; Court</td>
            </tr>
            <tr>
              <th scope="row">Common law assault</th>
              <td>Crimes Act 1958 s 320</td>
              <td>Up to 5 years&apos; imprisonment</td>
              <td>Magistrates&apos; Court or a higher court, depending on seriousness</td>
            </tr>
            <tr>
              <th scope="row">Recklessly causing injury</th>
              <td>Crimes Act 1958 s 18</td>
              <td>5 years&apos; imprisonment</td>
              <td>Often finalised in the Magistrates&apos; Court</td>
            </tr>
            <tr>
              <th scope="row">Intentionally causing injury</th>
              <td>Crimes Act 1958 s 18</td>
              <td>10 years&apos; imprisonment</td>
              <td>Magistrates&apos; Court or a higher court</td>
            </tr>
            <tr>
              <th scope="row">Intentionally causing serious injury</th>
              <td>Crimes Act 1958 s 16</td>
              <td>20 years&apos; imprisonment</td>
              <td>Higher courts</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        A penalty unit is a set dollar amount that the government updates each year, so check the current value before
        relying on any fine figure.
      </p>
    </ProseWrap>
  );
}

export function WhatToDoIfAccusedSection() {
  return (
    <ProseWrap>
      <h2>What to Do If You Are Accused of Assault in Victoria</h2>
      <p className="assault-doc-lead">
        If you&apos;re accused of assault, don&apos;t discuss it with anyone involved, get legal advice before any police
        interview, and keep every document and message. Here&apos;s the order we&apos;d suggest.
      </p>
      <ol className="assault-doc-ordered-list">
        <li>
          <strong>Stay calm and keep your distance.</strong> Don&apos;t contact the other person, even to apologise, if bail
          or an intervention order says not to.
        </li>
        <li>
          <strong>Be careful with police.</strong> You must give your name and address if police lawfully ask. Beyond that,
          you have the right to stay silent, and agreeing to an interview is your choice. Speak to a lawyer first, ideally
          a{" "}
          <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
            police interview lawyer
          </Link>{" "}
          who can advise you before you agree to an interview.
        </li>
        <li>
          <strong>Read every document.</strong> Check the charge sheet, summons or bail papers for the offence, the court and
          the date.
        </li>
        <li>
          <strong>Write your account down now.</strong> Note times, places and who was there while it&apos;s fresh. Keep
          messages, photos and videos. Don&apos;t delete anything or post about it online.
        </li>
        <li>
          <strong>Ask for the evidence.</strong> The police informant named on your charge sheet can be asked in writing for
          the brief of evidence.
        </li>
        <li>
          <strong>Get advice before your first court date.</strong> Showing up prepared is very different from showing up
          cold.
        </li>
      </ol>
    </ProseWrap>
  );
}

const assaultCourtProcessSteps = [
  {
    title: "Police Investigation and Charges",
    body: (
      <>
        Police usually gather statements, photos, CCTV and any medical records. They may ask to interview you. After that,
        they decide whether to charge you. If you&apos;re arrested, you may be charged and released on bail. If you aren&apos;t,
        you may get a summons and charge sheet in the mail. Either way, the document sets out the offence and your first
        court date, so read it closely.
      </>
    ),
  },
  {
    title: "First Court Mention",
    body: (
      <>
        Your first court date is called a mention. It&apos;s usually short, and you don&apos;t give evidence. The charge is read
        out, and you say whether you&apos;re pleading guilty or not guilty. If you plead guilty, the court can deal with it
        that day or set a later date for sentencing. If you plead not guilty, the case is adjourned. Having a{" "}
        <Link href="/criminal-lawyers-melbourne/court-representation-lawyer-melbourne/">
          court representation lawyer
        </Link>{" "}
        speak for you takes a lot of pressure off.
      </>
    ),
  },
  {
    title: "Reviewing the Prosecution Brief",
    body: (
      <>
        The brief of evidence is the police case against you. It can be a shorter preliminary brief or a full brief, and it
        typically holds witness statements, photos, recordings and any medical material. We read it for gaps, inconsistencies
        and anything that helps your account. This is also where we look at defences such as self-defence or accident. It
        shapes the whole approach your{" "}
        <Link href="/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne/">
          criminal defence lawyer
        </Link>{" "}
        takes.
      </>
    ),
  },
  {
    title: "Case Conference and Possible Resolution",
    body: (
      <>
        Before a contested hearing, the defence and prosecution usually hold a summary case conference to work out what&apos;s
        really in dispute. Sometimes that leads to a charge being withdrawn, changed to something less serious, or agreed
        facts for a plea. For some first-time or lower-level matters, the court may offer{" "}
        <Link href="/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne/">
          diversion with no finding of guilt
        </Link>{" "}
        if you complete set conditions. None of this is guaranteed.
      </>
    ),
  },
  {
    title: "Contest Mention and Contested Hearing",
    body: (
      <>
        If the case doesn&apos;t resolve, a contest mention comes next. It narrows the issues, identifies which witnesses must
        attend, and prepares the case for hearing. At the contested hearing, the magistrate hears the evidence, your lawyer
        can question the prosecution&apos;s witnesses, and the prosecution has to prove the charge beyond a reasonable doubt.
        The magistrate then decides whether you&apos;re guilty.
      </>
    ),
  },
  {
    title: "Plea Hearing and Sentencing",
    body: (
      <>
        If you plead guilty or are found guilty, the court holds a plea hearing. Your lawyer presents your background, the
        circumstances, any steps you&apos;ve taken since, and supporting material such as references or counselling reports.
        Outcomes range from an adjourned undertaking or a fine, through a community correction order, to imprisonment. In
        some cases the court can decide not to record a conviction. The result depends on the charge and the facts.
      </>
    ),
  },
] as const;

export function CourtProcessForAssaultSection() {
  return (
    <ProseWrap className="assault-court-process">
      <h2>The Court Process for Assault Charges in Victoria</h2>
      <p className="assault-doc-lead">
        Most assault charges start in the Magistrates&apos; Court of Victoria, and many finish there. More serious charges can
        end up in the County Court. What follows is the usual path in the Magistrates&apos; Court, though timing and steps
        vary from case to case.
      </p>

      <ol className="assault-court-process__timeline">
        {assaultCourtProcessSteps.map((step, index) => (
          <li key={step.title} className="assault-court-process__step">
            <div className="assault-court-process__marker" aria-hidden="true">
              {index + 1}
            </div>
            <article className="assault-court-process__card">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          </li>
        ))}
      </ol>
    </ProseWrap>
  );
}

export function BailConditionsAndInterventionOrdersSection() {
  return (
    <ProseWrap>
      <h2>Bail Conditions and Intervention Orders</h2>
      <p className="assault-doc-lead">
        If you&apos;ve been arrested, police or a court may release you on bail with conditions. If the allegation involves a
        partner or family member, an intervention order often runs alongside the criminal charge. Breaking either one can
        create a new charge, so it&apos;s worth understanding them early.
      </p>
      <p>
        Bail conditions are rules you must follow until your case is finished. In family violence matters, they&apos;re usually
        the same as the conditions in the intervention order application. Common conditions include:
      </p>
      <ul className="points-list assault-doc-list-tight">
        <li>Reporting to police</li>
        <li>Staying away from certain places</li>
        <li>Not contacting the complainant</li>
      </ul>
      <p>
        Missing a court date while on bail is a serious offence on its own. If you need help getting or changing conditions,
        a{" "}
        <Link href="/criminal-lawyers-melbourne/bail-application-lawyer-melbourne/">
          bail application lawyer
        </Link>{" "}
        can make the application.
      </p>
      <p>
        Police can issue a family violence safety notice or apply for an interim intervention order. An interim order starts
        when police hand you a copy and lasts until a magistrate decides on a final order. Keep these points in mind:
      </p>
      <ul className="points-list assault-doc-list-tight">
        <li>Follow every condition from the moment you&apos;re given the order, even if you plan to fight it.</li>
        <li>Don&apos;t contact the protected person in any way, including by social media or messages.</li>
        <li>Not meaning to breach it is no excuse, and a breach can lead to a separate criminal charge.</li>
        <li>Go to the hearing date, especially if you&apos;re on bail.</li>
      </ul>
      <p>
        The overlap between charges and orders is why a{" "}
        <Link href="/criminal-lawyers-melbourne/family-violence-criminal-lawyer-melbourne/">
          family violence criminal lawyer
        </Link>{" "}
        should advise on both together. Where the other person isn&apos;t a family member, a personal safety intervention order
        may be sought instead.
      </p>
    </ProseWrap>
  );
}

const assaultConsequenceAreas = [
  {
    title: "Court Penalties and Sentencing Considerations",
    body: (
      <>
        The maximums in the table above are ceilings. Where a case lands depends on how serious the conduct was, whether
        there was an injury or a weapon, your history, whether you plead guilty and your personal circumstances. If the
        alleged victim was an emergency worker or custodial officer on duty, the law requires at least six months&apos;
        imprisonment for causing injury unless the court finds a special reason. That is why the exact charge and the exact
        facts matter so much.
      </>
    ),
  },
  {
    title: "Criminal Record and Employment Considerations",
    body: (
      <>
        A conviction can appear on a police check, and many employers ask for one. Victoria&apos;s{" "}
        <a href="https://www.justice.vic.gov.au/spent-convictions" rel="noopener noreferrer">
          spent convictions scheme
        </a>{" "}
        can clear some convictions later. For adults, it&apos;s generally a 10-year wait without reoffending, or 5 years if you
        were under 21 when sentenced. Most sentences of 30 months or less can be spent automatically, but serious violence
        offences are treated differently and reoffending restarts the clock. Some checks, including some licensing and
        immigration ones, can still see spent convictions.
      </>
    ),
  },
  {
    title: "Travel, Licensing and Professional Checks",
    body: (
      <>
        Some countries ask about criminal history on visa applications, and the rules differ by country and visa type, so
        check the destination&apos;s requirements. If you hold a visa, get advice from an{" "}
        <Link href="/immigration-lawyers-melbourne/">immigration lawyer</Link> about visa and migration consequences before
        you plead. Professional bodies in fields like health, law, teaching and security may require you to disclose charges.
        A Working with Children Check can consider pending charges for serious violent offences, even without a conviction.
      </>
    ),
  },
] as const;

export function PotentialConsequencesSection() {
  return (
    <ProseWrap className="assault-consequences">
      <h2>Potential Consequences of an Assault Charge</h2>
      <p className="assault-doc-lead">
        The consequences of an assault charge go beyond the penalty itself. A finding of guilt can follow you into your job,
        your travel plans and your reputation. Here&apos;s how the main areas work.
      </p>

      <div className="assault-consequences__grid">
        {assaultConsequenceAreas.map((area) => (
          <article key={area.title} className="assault-consequences__card">
            <h3>{area.title}</h3>
            <p>{area.body}</p>
          </article>
        ))}
      </div>
    </ProseWrap>
  );
}

export function WhatToBringSection() {
  return (
    <ProseWrap>
      <h2>What to Bring to Your First Consultation</h2>
      <p className="assault-doc-lead">Bring what you have, even if it&apos;s messy. We can sort it out together.</p>
      <p>Start with the paperwork, since it tells us what you&apos;re facing:</p>
      <ul className="points-list assault-doc-list-compact">
        <li>Your charge sheet, summons, bail papers or notice to appear</li>
        <li>Any intervention order, safety notice or related court papers</li>
        <li>Details of any police contact, such as officer names, cards or messages</li>
      </ul>
      <p>
        Next, bring anything that records what happened. Your own account matters most, so write it down while you remember
        it clearly, then add whatever backs it up:
      </p>
      <ul className="points-list assault-doc-list-compact">
        <li>Your own written account, with a rough timeline</li>
        <li>Messages, photos, videos and names of witnesses</li>
        <li>Medical records if you or the other person was hurt</li>
      </ul>
      <p>
        Finally, bring details about you, because they affect advice on penalties and consequences:
      </p>
      <ul className="points-list assault-doc-list-compact">
        <li>Your ID, and details of any prior criminal history</li>
        <li>Work, licence or visa details that could be affected</li>
        <li>Character references or counselling letters, if you have them</li>
      </ul>
      <p>
        Once you&apos;ve gathered what you can, you can{" "}
        <Link href="/contact/">book a consultation</Link> to talk it through.
      </p>
    </ProseWrap>
  );
}

export function LegalFeesAndConsultationSection() {
  return (
    <ProseWrap>
      <h2>Legal Fees and Consultation Information</h2>
      <p className="assault-doc-lead">
        When you book, we confirm the consultation fee before any work starts. After that, costs depend on the charge, the
        court, whether the matter is contested and how many hearings it needs. We&apos;d rather explain this upfront than
        surprise you later.
      </p>
      <p>
        Some people may also be able to get help from Victoria Legal Aid, depending on eligibility. Our office is at Level
        8, 278 Collins Street, Melbourne VIC 3000, open Monday to Friday, 9:30 am to 6 pm. You can reach us on 1300 226
        725 or <Link href="/contact/">contact our Melbourne office</Link> through the website.
      </p>
    </ProseWrap>
  );
}

export function WhyContactBansalLawyersAssaultSection() {
  return (
    <ProseWrap>
      <h2>Why Contact Bansal Lawyers About an Assault Matter?</h2>
      <p className="assault-doc-lead">
        We start by reading the charge sheet and brief properly, then explain what the police have, what they may struggle
        to prove, and what your realistic options are. We advise on your right to silence before police interviews, look at
        defences such as self-defence or accident, and take part in case conferences with prosecutors. We can also help
        gather references, medical material and other evidence for a plea. We explain each step in plain English, and we
        can&apos;t promise an outcome. We can promise to be straight with you.
      </p>
    </ProseWrap>
  );
}