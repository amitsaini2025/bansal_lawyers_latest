import Link from "next/link";
import type { FaqItem } from "@/types/content";
import { businessDetails } from "@/lib/site";

/** FAQ copy for Indian Lawyers Bendigo hub (UI + FAQPage schema). */
export const indianLawyersBendigoFaqs: FaqItem[] = [
  {
    question: "Can I consult Indian lawyers in Bendigo without travelling to Melbourne?",
    answer: (
      <>
        Yes. Bansal Lawyers offers phone and secure video consultations for clients in Bendigo. You can talk in English,
        Hindi or Punjabi. Family members in India can join the call if you tell us when you book. In-person meetings are
        available at our Collins Street office in Melbourne. Call{" "}
        <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
        <Link href="/contact/">book online</Link>.
      </>
    ),
    answerText:
      "Yes. Bansal Lawyers offers phone and secure video consultations for clients in Bendigo, allowing you to discuss your legal matter remotely.",
  },
  {
    question: "Does Bansal Lawyers have an office in Bendigo?",
    answer:
      "No. Our office is at Level 8, 278 Collins Street, Melbourne VIC 3000. We act for clients across Victoria, including Bendigo, by phone or secure video.",
    answerText:
      "No. Bansal Lawyers is based at Level 8, 278 Collins Street, Melbourne VIC 3000, and assists Bendigo clients through phone and video consultations.",
  },
  {
    question: "Can I speak with a Hindi or Punjabi-speaking lawyer in Bendigo?",
    answer: (
      <>
        Yes, by phone or secure video. <Link href="/about/ajay-bansal/">Ajay Bansal</Link>, Director and Principal Lawyer,
        speaks English, Hindi and Punjabi. Court documents are prepared in English, but Ajay can explain them in your
        preferred language when you meet.
      </>
    ),
    answerText:
      "Yes. Ajay Bansal, Director and Principal Lawyer, speaks English, Hindi and Punjabi. You can request your preferred language when arranging a consultation.",
  },
  {
    question: "What legal services does Bansal Lawyers offer to clients in Bendigo?",
    answer:
      "We assist with family law and divorce, criminal charges, civil and debt disputes, commercial and business matters, and property and conveyancing-related work. We also advise on wills for assets in Australia and India and powers of attorney for use in India.",
    answerText:
      "Bansal Lawyers assists clients with family law, divorce, criminal law, civil disputes, debt disputes, commercial matters and property-related legal issues.",
  },
  {
    question: "Can an Indian lawyer help with divorce matters involving India and Australia?",
    answer:
      "Yes. We can advise on an Australian divorce when you married in India, whether an overseas divorce may be recognised here, and what you need for property and parenting after separation. Indian law questions, such as title in India, usually need a lawyer in India as well.",
    answerText:
      "A lawyer can advise on Australian legal issues involving marriages and divorces connected with India, including questions about recognition of overseas divorces.",
  },
  {
    question: "Can property in India be considered during an Australian property settlement?",
    answer:
      "Often yes. The Federal Circuit and Family Court can take overseas property into account in a settlement, such as a house, land or business interest in India. An Australian order binds the spouses but does not automatically change title records in India. Married couples generally have 12 months from divorce to apply for property orders; de facto couples generally have two years from the end of the relationship.",
    answerText:
      "Property located in India may be relevant to an Australian property settlement, depending on the circumstances. An Australian order may not automatically change property title records in India.",
  },
  {
    question: "Can Bansal Lawyers assist with criminal charges at Bendigo Magistrates' Court?",
    answer: (
      <>
        Yes. We advise on charges in the Magistrates&apos; Court of Victoria, including matters listed at Bendigo Law
        Courts. Call early with your charge, court and date so we can confirm whether we can act for you. Duty lawyers
        from Victoria Legal Aid are sometimes available at court for people who qualify. You can{" "}
        <Link href="/contact/">send us your court date</Link> when you book.
      </>
    ),
    answerText:
      "Bansal Lawyers can discuss criminal law matters and representation options for clients dealing with proceedings at Bendigo Magistrates' Court.",
  },
  {
    question: "Can Bansal Lawyers help with business partnership disputes in Bendigo?",
    answer:
      "Yes. We help with partnership and shareholder disputes, deadlocks and ownership arguments. We review partnership or shareholder agreements, company records and payment records, then explain options such as negotiation, mediation or a buy-out.",
    answerText:
      "Bansal Lawyers can discuss commercial disputes involving business partnerships, contractual obligations, shareholder disagreements and other business-related matters.",
  },
  {
    question: "Can I get legal help with property disputes in Bendigo?",
    answer:
      "Yes. We review contracts, leases and correspondence, and look at negotiation and mediation first. If the dispute is unresolved, we explain tribunal or court steps, including VCAT where that applies.",
    answerText:
      "Bansal Lawyers can discuss property-related disputes, including disagreements over ownership, contractual obligations and other property matters.",
  },
  {
    question: "How much does a legal consultation with Bansal Lawyers cost?",
    answer:
      "The cost depends on how long the consultation takes and the type of matter. We confirm the fee when you book. If total legal costs are likely to exceed $750 excluding GST and disbursements, we provide a written estimate under Victorian law. Victoria Legal Aid may help some people with certain matters.",
    answerText:
      "Consultation fees may depend on the type and complexity of your legal matter. Contact Bansal Lawyers to confirm the applicable fee before booking.",
  },
  {
    question: "How can I book a consultation with Bansal Lawyers from Bendigo?",
    answer: (
      <>
        Call <a href={businessDetails.nationalLineTel}>{businessDetails.nationalLine}</a> or{" "}
        <a href={businessDetails.phoneTel}>{businessDetails.phone}</a>, email{" "}
        <a href={businessDetails.emailMailto}>{businessDetails.email}</a>, or{" "}
        <Link href="/contact/">book online</Link>. Tell us if you need Hindi or Punjabi and whether you want a phone or
        video consultation or a meeting at our Collins Street office.
      </>
    ),
    answerText:
      "You can contact Bansal Lawyers by calling 1300 226 725 or 0422 905 860, emailing info@bansallawyers.com.au, or arranging a consultation through the website.",
  },
];