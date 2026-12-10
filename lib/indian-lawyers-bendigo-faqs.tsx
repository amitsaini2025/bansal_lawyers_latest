import Link from "next/link";
import type { FaqItem } from "@/types/content";
import { businessDetails } from "@/lib/site";

/** FAQ copy for Indian Lawyers Bendigo hub (UI + FAQPage schema). */
export const indianLawyersBendigoFaqs: FaqItem[] = [
  {
    question: "Can I consult Indian lawyers in Bendigo without travelling to Melbourne?",
    answer: (
      <>
        Yes. Bansal Lawyers offers phone and secure video consultations, so you can get advice from home in Bendigo.
        You can talk to us in English, Hindi or Punjabi, and family members in India can join the call too. If you&apos;d
        like to meet in person, our Collins Street office in Melbourne is available. Call{" "}
        <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
        <Link href="/contact/">book a time online</Link> to choose what suits you.
      </>
    ),
    answerText:
      "Yes. Bansal Lawyers offers phone and secure video consultations, so you can get advice from home in Bendigo. You can talk to us in English, Hindi or Punjabi, and family members in India can join the call too. If you'd like to meet in person, our Collins Street office in Melbourne is available. Call 1300 226 725 or book a time online to choose what suits you.",
  },
  {
    question: "Does Bansal Lawyers have an office in Bendigo?",
    answer:
      "No. Our office is at Level 8, 278 Collins Street, Melbourne VIC 3000. We act for clients across Victoria, so you can still get advice by phone or video without travelling. If you'd rather meet face to face, you're welcome at the Melbourne office. Tell us what suits you when you get in touch, and we'll arrange it.",
    answerText:
      "No. Our office is at Level 8, 278 Collins Street, Melbourne VIC 3000. We act for clients across Victoria, so you can still get advice by phone or video without travelling. If you'd rather meet face to face, you're welcome at the Melbourne office. Tell us what suits you when you get in touch, and we'll arrange it.",
  },
  {
    question: "Can I speak with a Hindi or Punjabi-speaking lawyer in Bendigo?",
    answer: (
      <>
        Yes, you can speak with a Hindi or Punjabi-speaking lawyer by phone or video.{" "}
        <Link href="/about/ajay-bansal/">Ajay Bansal</Link>, our Director and Principal Lawyer, speaks English, Hindi and
        Punjabi. Tell us your preferred language when you book, and we&apos;ll confirm availability. Court documents are
        still prepared in English, so Ajay will go through them with you in the language you&apos;re most comfortable
        with.
      </>
    ),
    answerText:
      "Yes, you can speak with a Hindi or Punjabi-speaking lawyer by phone or video. Ajay Bansal, our Director and Principal Lawyer, speaks English, Hindi and Punjabi. Tell us your preferred language when you book, and we'll confirm availability. Court documents are still prepared in English, so Ajay will go through them with you in the language you're most comfortable with.",
  },
  {
    question: "What legal services does Bansal Lawyers offer to clients in Bendigo?",
    answer:
      "We help with family law and divorce, criminal charges, civil and debt disputes, commercial and business matters, and property and conveyancing-related work. We also prepare wills for assets in Australia and India, and powers of attorney for use in India. We advise on Australian law only, so we'll tell you if part of your matter needs a lawyer in India. Tell us what's happening, and we'll point you to the right person on the team.",
    answerText:
      "We help with family law and divorce, criminal charges, civil and debt disputes, commercial and business matters, and property and conveyancing-related work. We also prepare wills for assets in Australia and India, and powers of attorney for use in India. We advise on Australian law only, so we'll tell you if part of your matter needs a lawyer in India. Tell us what's happening, and we'll point you to the right person on the team.",
  },
  {
    question: "Can property in India be considered during an Australian property settlement?",
    answer:
      "Yes, it can. When the Federal Circuit and Family Court decides a property settlement, it can take overseas property into account, including a house, land or a business interest in India. The catch is enforcement. An Australian order binds you and your spouse, but it doesn't by itself change title records in India, so you may need a lawyer there too. Time limits also apply, generally 12 months from the day a divorce order takes effect for married couples and two years from the end of a de facto relationship, so speak to a lawyer early.",
    answerText:
      "Yes, it can. When the Federal Circuit and Family Court decides a property settlement, it can take overseas property into account, including a house, land or a business interest in India. The catch is enforcement. An Australian order binds you and your spouse, but it doesn't by itself change title records in India, so you may need a lawyer there too. Time limits also apply, generally 12 months from the day a divorce order takes effect for married couples and two years from the end of a de facto relationship, so speak to a lawyer early.",
  },
  {
    question: "Can Bansal Lawyers assist with criminal charges at Bendigo Magistrates' Court?",
    answer:
      "Yes. We advise on charges in the Magistrates' Court, including matters listed at the Bendigo Law Courts, and we'll confirm whether we can act once we know your charge, court and date. Call us as early as you can, ideally before your first court date. Victoria Legal Aid duty lawyers are sometimes available at court for people who qualify. We can't promise an outcome, but we'll explain your options clearly.",
    answerText:
      "Yes. We advise on charges in the Magistrates' Court, including matters listed at the Bendigo Law Courts, and we'll confirm whether we can act once we know your charge, court and date. Call us as early as you can, ideally before your first court date. Victoria Legal Aid duty lawyers are sometimes available at court for people who qualify. We can't promise an outcome, but we'll explain your options clearly.",
  },
  {
    question: "Can Bansal Lawyers help with business partnership disputes in Bendigo?",
    answer:
      "Yes. We help with partnership and shareholder disputes, including deadlocks, ownership arguments and exits where there's no written agreement. We start with your agreement, the company records and the payment records. Then we explain whether negotiation, a buy-out or a formal claim makes sense. Get advice before you move money out of the business or resign as a director, and bring any agreements, accounts and messages to your first consultation.",
    answerText:
      "Yes. We help with partnership and shareholder disputes, including deadlocks, ownership arguments and exits where there's no written agreement. We start with your agreement, the company records and the payment records. Then we explain whether negotiation, a buy-out or a formal claim makes sense. Get advice before you move money out of the business or resign as a director, and bring any agreements, accounts and messages to your first consultation.",
  },
  {
    question: "Can I get legal help with property disputes in Bendigo?",
    answer:
      "Yes. We review the contract or lease, any notices and the correspondence, then tell you where you stand and look at practical options. That usually starts with negotiation and, where it suits, mediation. If a notice has to be sent or answered, we prepare it. If the dispute can't be settled, we explain the tribunal or court steps, which could be VCAT or a Victorian court depending on the issue.",
    answerText:
      "Yes. We review the contract or lease, any notices and the correspondence, then tell you where you stand and look at practical options. That usually starts with negotiation and, where it suits, mediation. If a notice has to be sent or answered, we prepare it. If the dispute can't be settled, we explain the tribunal or court steps, which could be VCAT or a Victorian court depending on the issue.",
  },
  {
    question: "How much does a legal consultation with Bansal Lawyers cost?",
    answer:
      "It depends on how long you need. The cost of ongoing work depends on your matter, and we'll give you a written estimate before we start if costs are likely to exceed $750. If cost is a worry, you can ask Victoria Legal Aid whether you qualify for free advice.",
    answerText:
      "It depends on how long you need. The cost of ongoing work depends on your matter, and we'll give you a written estimate before we start if costs are likely to exceed $750. If cost is a worry, you can ask Victoria Legal Aid whether you qualify for free advice.",
  },
  {
    question: "How can I book a consultation with Bansal Lawyers from Bendigo?",
    answer: (
      <>
        Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
        <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, email{" "}
        <a href={businessDetails.emailMailto}>{businessDetails.email}</a>, or book a time{" "}
        <Link href="/contact/">online</Link>. Tell us briefly what&apos;s happened, whether you have a court date or
        deadline, and whether you&apos;d like Hindi or Punjabi. Then choose phone, video or the Collins Street office.
        Having your documents ready helps, but come along even if some are missing.
      </>
    ),
    answerText:
      "Call 1300 226 725 or 0422 905 860, email info@bansallawyers.com.au, or book a time online. Tell us briefly what's happened, whether you have a court date or deadline, and whether you'd like Hindi or Punjabi. Then choose phone, video or the Collins Street office. Having your documents ready helps, but come along even if some are missing.",
  },
];