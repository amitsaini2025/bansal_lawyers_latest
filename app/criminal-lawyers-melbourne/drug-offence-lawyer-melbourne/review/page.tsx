import type { Metadata } from "next";
import { DrugOffenceLawyerMelbourneReviewPageContent } from "@/components/criminal/DrugOffenceLawyerMelbourneReviewPageContent";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";

const REVIEW_PATH = "/criminal-lawyers-melbourne/drug-offence-lawyer-melbourne/review";

export const metadata: Metadata = createMetadata({
  title: "Drug Offence Lawyer Melbourne | Drug Charges & Defence Advice (Content review)",
  description:
    "Bansal Lawyers assists with drug offences, possession charges, police matters, court representation and criminal defence advice in Melbourne.",
  path: REVIEW_PATH,
  noIndex: true,
  skipCanonical: true,
  keywords: [
    "Drug Offence Lawyer Melbourne",
    "Drug Offence Lawyers Melbourne",
    "Drug Charge Lawyer Melbourne",
    "Criminal Lawyer Melbourne",
    "Drug Possession Lawyer Melbourne",
    "Criminal Defence Lawyer Melbourne",
  ],
});

export default function DrugOffenceLawyerMelbourneReviewPage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  return <DrugOffenceLawyerMelbourneReviewPageContent turnstileSiteKey={turnstileSiteKey} />;
}