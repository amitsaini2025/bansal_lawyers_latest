import type { ReactNode } from "react";
import Link from "next/link";

const SCHEDULE_11_URL =
  "https://www.legislation.vic.gov.au/in-force/acts/drugs-poisons-and-controlled-substances-act-1981/016/schedules/schedule-11";

function ProseWrap({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`drug-doc-prose${className ? ` ${className}` : ""}`}>{children}</div>;
}

export function DrugOffenceLawyerMelbourneIntroParagraphs() {
  return (
    <>
      <p className="drug-doc-lead">
        If you&apos;ve been charged with a drug offence, or police want to question you about one, it&apos;s normal to
        feel anxious about what comes next. A{" "}
        <strong>drug offence lawyer in Melbourne</strong> clients can talk to early can explain the charge, check the
        police evidence and go through your options with you before you decide anything.
      </p>
      <p>
        Drug charges cover a lot of ground. They can mean having a small amount for yourself, growing plants, selling,
        or bringing drugs into the country, and the penalties vary just as much. This page explains how Victorian law
        treats each one, in plain English, so you know what to ask when you speak to an{" "}
        <Link href="/indian-lawyers-melbourne/">Indian Criminal lawyer</Link>. Drug allegations can also sit alongside
        other criminal charges, and those need to be looked at together.
      </p>
    </>
  );
}

export function DrugOffenceLawyerMelbourneIntroSection() {
  return (
    <ProseWrap>
      <DrugOffenceLawyerMelbourneIntroParagraphs />
    </ProseWrap>
  );
}

const penaltyRows = [
  {
    charge: "Possession of up to 50 g of cannabis (not for trafficking)",
    section: "s 73",
    penalty: "Fine of up to 5 penalty units",
  },
  {
    charge: "Possession of another drug of dependence, or more than 50 g of cannabis (not for trafficking)",
    section: "s 73",
    penalty: "Up to 30 penalty units or 1 year in jail",
  },
  {
    charge: "Trafficking a drug of dependence",
    section: "s 71AC",
    penalty: "Up to 15 years in jail",
  },
  {
    charge: "Trafficking at a school, or within 500 metres of one",
    section: "s 71AC(2)",
    penalty: "Up to 20 years in jail",
  },
  {
    charge: "Trafficking a commercial quantity",
    section: "s 71AA(1)",
    penalty: "Up to 25 years in jail",
  },
  {
    charge: "Trafficking a large commercial quantity",
    section: "s 71",
    penalty: "Life imprisonment and a fine of up to 5,000 penalty units",
  },
  {
    charge: "Cultivation not linked to trafficking",
    section: "s 72B",
    penalty: "Up to 20 penalty units, 1 year in jail, or both",
  },
  {
    charge: "Cultivation linked to trafficking",
    section: "s 72B",
    penalty: "Up to 15 years in jail",
  },
  {
    charge: "Cultivating a commercial quantity",
    section: "s 72A",
    penalty: "Up to 25 years in jail",
  },
  {
    charge: "Cultivating a large commercial quantity",
    section: "s 72",
    penalty: "Life imprisonment and a fine of up to 5,000 penalty units",
  },
  {
    charge: "Importing a commercial quantity of a border controlled drug (federal)",
    section: "Criminal Code Act 1995 (Cth) s 307.1",
    penalty: "Life imprisonment, a fine, or both",
  },
] as const;

export function UnderstandingDrugOffencePenaltiesSection() {
  return (
    <ProseWrap>
      <h2>Understanding Drug Offence Penalties in Victoria</h2>
      <p className="drug-doc-lead">
        The maximum penalty for a drug offence in Victoria depends on the drug, the amount and what you&apos;re said to
        have done with it. A small amount for personal use sits at the bottom of the scale. Trafficking a large
        commercial quantity sits at the top, with a maximum of life imprisonment. This table shows the maximums for the
        most common charges.
      </p>
      <div className="drug-charges-table-wrap">
        <table className="drug-charges-table">
          <thead>
            <tr>
              <th scope="col">Charge</th>
              <th scope="col">Section</th>
              <th scope="col">Maximum penalty</th>
            </tr>
          </thead>
          <tbody>
            {penaltyRows.map((row) => (
              <tr key={`${row.section}-${row.charge}`}>
                <th scope="row">{row.charge}</th>
                <td>{row.section}</td>
                <td>{row.penalty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Sections are from the Drugs, Poisons and Controlled Substances Act 1981 unless shown otherwise.
      </p>
      <p>
        These figures are maximums. Courts look at the quantity involved, your history and whether you plead guilty or
        go to hearing. Penalty units are set by the government; for 2026–27 each unit is $209.10.
      </p>
      <p>
        For serious trafficking, jail is often mandatory. For lower-level charges, outcomes can include a caution,
        diversion, fine, bond or community correction order, depending on the charge and your circumstances.
      </p>
    </ProseWrap>
  );
}

const cannabisQuantityLevels = [
  { level: "Small quantity", cannabis: "50 g or less" },
  { level: "Trafficable quantity", cannabis: "250 g or more, or 10 plants" },
  { level: "Commercial quantity", cannabis: "25 kg or more, or 100 plants" },
  { level: "Large commercial quantity", cannabis: "250 kg or more, or 1,000 plants" },
] as const;

export function TrafficableDrugQuantitiesSection() {
  return (
    <ProseWrap>
      <h2>Trafficable Drug Quantities Under Victorian Law</h2>
      <p className="drug-doc-lead">
        A trafficable quantity is the amount of a drug that Victorian law treats as a sign you may have been dealing.
        For cannabis it&apos;s 250 grams or 10 plants. For several other common drugs, including heroin, cocaine, MDMA and
        amphetamine, it&apos;s 3 grams, counted by the weight of the whole mix and not just the pure drug. The figure
        differs from drug to drug, and the full list is in{" "}
        <a href={SCHEDULE_11_URL} rel="noopener noreferrer">
          Schedule 11 of the Act
        </a>
        .
      </p>
      <p>The law uses four levels, and each one raises the stakes. For cannabis, they look like this:</p>
      <div className="drug-charges-table-wrap drug-charges-table-wrap--compact">
        <table className="drug-charges-table drug-charges-table--two-col">
          <thead>
            <tr>
              <th scope="col">Level</th>
              <th scope="col">Cannabis</th>
            </tr>
          </thead>
          <tbody>
            {cannabisQuantityLevels.map((row) => (
              <tr key={row.level}>
                <th scope="row">{row.level}</th>
                <td>{row.cannabis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Other drugs have their own commercial and large commercial amounts, so check the figure for the drug in your
        charge.
      </p>
      <p>
        A few points catch people out. The weight counts everything mixed in with the drug. Amounts of different drugs
        can be added together, so two amounts that are each under a threshold can still add up to a commercial or
        large commercial quantity. And you can be charged with trafficking at any weight if police say you were selling
        drugs, or preparing them for sale.
      </p>
      <p>
        Going over the trafficable line doesn&apos;t make you guilty of trafficking. But it can mean you have to give
        the court a real explanation for why you had that much, such as personal use.
      </p>
    </ProseWrap>
  );
}

const drugDefencePoints = [
  "It wasn't a drug of dependence. Police have to prove the substance is a listed drug.",
  "You didn't possess it, or didn't know it was there. Possession needs knowledge and intent. If the drug was found somewhere you occupy, though, the law can treat you as having it unless you show otherwise, so evidence about who else had access matters.",
  "You were authorised. A valid prescription in your name, or an authorisation under the medicinal cannabis laws, can answer a possession charge.",
  "It was for your own use. This is the most common explanation to a trafficking charge. The court looks at the amount, how it was packed and any other sign of selling.",
  "You didn't know the plant was a narcotic plant. This is a defence to cultivation if you couldn't reasonably have known.",
  "General defences. Duress, an honest and reasonable mistake, or a case of mistaken identity can apply on the right facts.",
  "The evidence doesn't hold up. An unlawful search, or a weighing or testing result that can't be relied on, can weaken the prosecution's case.",
] as const;

export function DefencesAvailableForDrugOffenceSection() {
  return (
    <ProseWrap>
      <h2>Defences Available for Drug Offence Charges</h2>
      <p className="drug-doc-lead">
        Whether you have a defence depends on the facts, and sometimes none fits. These are the ones that come up most
        in drug cases. None of them is a guarantee, and a lawyer needs to see the police brief before saying which
        might apply to you.
      </p>
      <ul className="points-list drug-doc-list-tight">
        {drugDefencePoints.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>
        Some things aren&apos;t defences. Saying you didn&apos;t know the drug was illegal won&apos;t help you, and
        entrapment by undercover police isn&apos;t recognised in Victoria.
      </p>
      <p>
        If you plead not guilty, the case goes through a summary case conference with the prosecutor and then to a
        contested hearing. A{" "}
        <Link href="/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne/">
          criminal defence lawyer
        </Link>{" "}
        can help you contest the charge at a hearing properly. If the evidence is strong, the focus often shifts to
        getting the best outcome at sentencing instead.
      </p>
    </ProseWrap>
  );
}

const chargedSteps = [
  {
    title: "Ask why",
    body: "Police must tell you why they want to search you. If they have no legal power to search, you can say no. If they do have the power, let them get on with it and raise any complaint afterwards, because you can be charged with hindering police.",
  },
  {
    title: "Don't agree to an interview yet",
    body: (
      <>
        Speak to a{" "}
        <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
          police interview lawyer
        </Link>{" "}
        first, ideally for advice before any police interview. What you say can be used in court.
      </>
    ),
  },
  {
    title: "Keep every document",
    body: "That includes the charge sheet, the summons, bail papers and the receipt police must give you for anything they take.",
  },
  {
    title: "Write down what happened while you still remember it",
    body: "Don't delete messages, photos or anything else.",
  },
  {
    title: "Note your court date and any bail conditions",
    body: "Missing court can lead to an arrest warrant.",
  },
  {
    title: "Keep the matter off social media",
    body: "And don't discuss it with friends or witnesses.",
  },
] as const;

export function WhatToDoIfChargedDrugOffenceSection() {
  return (
    <ProseWrap>
      <h2>What to Do If You&apos;re Charged or Police Want to Speak to You</h2>
      <p className="drug-doc-lead">
        Stay calm, be polite, and get legal advice before you make a statement or agree to a police interview. These
        steps help whatever the charge is.
      </p>
      <ol className="drug-doc-ordered-list">
        {chargedSteps.map((step, index) => (
          <li key={step.title}>
            <strong>
              {index + 1}. {step.title}.
            </strong>{" "}
            {step.body}
          </li>
        ))}
      </ol>
    </ProseWrap>
  );
}

export function WhySeekLegalAdviceDrugOffenceSection() {
  return (
    <ProseWrap>
      <h2>Why Seek Legal Advice from Bansal Lawyers?</h2>
      <p className="drug-doc-lead">
        The sooner you speak to a lawyer after a drug charge or police contact, the more room you often have to shape
        the outcome. That might mean checking diversion for a minor possession matter, questioning how evidence was
        obtained, or putting together a bail application if you&apos;re in custody.
      </p>
      <p>
        We&apos;re a <strong>drug offence lawyer Melbourne</strong> clients can meet at our Collins Street office. We
        explain the charge, the evidence and your options in plain English, and we offer consultations in English,
        Hindi, Punjabi and Arabic. To talk through your situation confidentially,{" "}
        <Link href="/contact/">contact Bansal Lawyers</Link>.
      </p>
    </ProseWrap>
  );
}