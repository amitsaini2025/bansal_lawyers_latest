import Link from "next/link";
import type { FaqItem } from "@/types/content";
import { businessDetails } from "@/lib/site";

/** FAQ copy for Indian Lawyers Ballarat hub (UI + FAQPage schema). */
export const indianLawyersBallaratFaqs: FaqItem[] = [
  {
    question: "Can I consult Indian lawyers in Ballarat through Bansal Lawyers?",
    answer: (
      <>
        Yes, you can consult us from Ballarat, although our office is in the Melbourne CBD. Phone and secure video
        appointments are available, so you don&apos;t need to travel for the first conversation. If you prefer to meet
        in person, we can arrange that at our Collins Street office. You can also share documents by email before the
        call. Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> to arrange a suitable
        time.
      </>
    ),
    answerText:
      "Yes, you can consult us from Ballarat, although our office is in the Melbourne CBD. Phone and secure video appointments are available, so you don't need to travel for the first conversation. If you prefer to meet in person, we can arrange that at our Collins Street office. You can also share documents by email before the call. Call 1300 226 725 to arrange a suitable time.",
  },
  {
    question: "Can I get legal assistance in Hindi or Punjabi?",
    answer:
      "Yes, Ajay Bansal speaks Hindi, Punjabi and English. Mention your preference when you book. Court documents are generally prepared in English, even when we talk in another language. We can go through them with you before you sign anything.",
    answerText:
      "Yes, Ajay Bansal speaks Hindi, Punjabi and English. Mention your preference when you book. Court documents are generally prepared in English, even when we talk in another language. We can go through them with you before you sign anything.",
  },
  {
    question: "Does Bansal Lawyers have an office in Ballarat?",
    answer:
      "No, we don't have a Ballarat office. We're at Level 8, 278 Collins Street in Melbourne. You can speak with us by phone or video from Ballarat, or visit us in the city when you need to.",
    answerText:
      "No, we don't have a Ballarat office. We're at Level 8, 278 Collins Street in Melbourne. You can speak with us by phone or video from Ballarat, or visit us in the city when you need to.",
  },
  {
    question: "Can I get divorced in Australia if I was married in India?",
    answer:
      "Often, yes, if your marriage is recognised here and you meet the Australian requirements. You or your spouse generally need to be a citizen, treat Australia as your permanent home, or have ordinarily lived here for the past 12 months. At least 12 months of separation is also required. Bring your marriage certificate and we can check your position.",
    answerText:
      "Often, yes, if your marriage is recognised here and you meet the Australian requirements. You or your spouse generally need to be a citizen, treat Australia as your permanent home, or have ordinarily lived here for the past 12 months. At least 12 months of separation is also required. Bring your marriage certificate and we can check your position.",
  },
  {
    question: "Is an Indian divorce recognised in Australia?",
    answer:
      "It often can be, but it depends on tests in section 104 of the Family Law Act 1975. These include residence, domicile (your legal home) or nationality. Recognition can also be refused if the process was unfair, for example where someone had no real chance to respond. Have the decree checked before you remarry or rely on it.",
    answerText:
      "It often can be, but it depends on tests in section 104 of the Family Law Act 1975. These include residence, domicile (your legal home) or nationality. Recognition can also be refused if the process was unfair, for example where someone had no real chance to respond. Have the decree checked before you remarry or rely on it.",
  },
  {
    question: "Can Indian property be considered during an Australian property settlement?",
    answer:
      "Generally, yes, property in India can be taken into account. You'll need to disclose it honestly, along with any documents about ownership and value. An Australian order doesn't by itself change Indian title records. You may need advice in India about carrying it out.",
    answerText:
      "Generally, yes, property in India can be taken into account. You'll need to disclose it honestly, along with any documents about ownership and value. An Australian order doesn't by itself change Indian title records. You may need advice in India about carrying it out.",
  },
  {
    question: "Can an Indian family lawyer help with separation and parenting disputes?",
    answer:
      "Yes, a family lawyer can advise on separation, parenting arrangements and the steps before court. Parents generally need to try family dispute resolution before applying for parenting orders. There are exceptions, including some urgent or family violence situations. Early advice helps you avoid agreeing to something you don't understand.",
    answerText:
      "Yes, a family lawyer can advise on separation, parenting arrangements and the steps before court. Parents generally need to try family dispute resolution before applying for parenting orders. There are exceptions, including some urgent or family violence situations. Early advice helps you avoid agreeing to something you don't understand.",
  },
  {
    question: "Can I get legal assistance if I am facing criminal charges in Ballarat?",
    answer: (
      <>
        Yes, you can speak with us about criminal charges listed in Ballarat. Get advice before a police interview or
        your court date if you can. Keep the charge sheet, summons and any bail papers together. You can{" "}
        <Link href="/contact/">send us your court date</Link> so we can confirm whether we can act.
      </>
    ),
    answerText:
      "Yes, you can speak with us about criminal charges listed in Ballarat. Get advice before a police interview or your court date if you can. Keep the charge sheet, summons and any bail papers together. You can send us your court date so we can confirm whether we can act.",
  },
  {
    question: "Can a commercial lawyer help with business partnership disputes?",
    answer:
      "Yes, a commercial lawyer can review the agreement, accounts and messages, then explain your options. These may include negotiation, a buy-out, mediation or court. The right path depends on how the business is set up and what was agreed. Get advice before moving money or walking away from the business.",
    answerText:
      "Yes, a commercial lawyer can review the agreement, accounts and messages, then explain your options. These may include negotiation, a buy-out, mediation or court. The right path depends on how the business is set up and what was agreed. Get advice before moving money or walking away from the business.",
  },
  {
    question: "Can I get legal advice about property disputes in Ballarat?",
    answer:
      "Yes, we advise on property disputes involving contracts, co-owners, leases and settlements. Where it goes depends on the type of dispute and the amount involved. Bring the contract, title details, notices and emails. We'll talk through what can be done and any time limits to watch.",
    answerText:
      "Yes, we advise on property disputes involving contracts, co-owners, leases and settlements. Where it goes depends on the type of dispute and the amount involved. Bring the contract, title details, notices and emails. We'll talk through what can be done and any time limits to watch.",
  },
  {
    question: "How long do I have to apply for property settlement after a divorce?",
    answer:
      "Married couples generally have 12 months from the date the divorce takes effect. De facto couples generally have two years from the end of the relationship. Applying late usually needs the court's permission, which isn't automatic. Don't wait until the last few weeks to get advice.",
    answerText:
      "Married couples generally have 12 months from the date the divorce takes effect. De facto couples generally have two years from the end of the relationship. Applying late usually needs the court's permission, which isn't automatic. Don't wait until the last few weeks to get advice.",
  },
  {
    question: "Do I have to answer police questions in Victoria?",
    answer: (
      <>
        Generally, you only have to give your name and address when police have a lawful reason to ask. You can usually
        say &quot;no comment&quot; to other interview questions. Some situations carry extra duties, such as naming who
        was using your car. Speak to a lawyer before any interview if you can. You can also read our guide on{" "}
        <Link href="/criminal-lawyers-melbourne/police-interview-lawyer-melbourne/">
          police interviews in Victoria
        </Link>
        .
      </>
    ),
    answerText:
      "Generally, you only have to give your name and address when police have a lawful reason to ask. You can usually say \"no comment\" to other interview questions. Some situations carry extra duties, such as naming who was using your car. Speak to a lawyer before any interview if you can.",
  },
];