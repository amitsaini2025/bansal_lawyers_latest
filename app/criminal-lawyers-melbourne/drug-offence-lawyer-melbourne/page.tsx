import type { Metadata } from "next";
import { DrugOffenceLawyerMelbournePageContent } from "@/components/criminal/DrugOffenceLawyerMelbournePageContent";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Drug Offence Lawyer Melbourne | Drug Charges & Defence Advice",
  description:
    "Bansal Lawyers assists with drug offences, possession charges, police matters, court representation and criminal defence advice in Melbourne.",
  path: "/criminal-lawyers-melbourne/drug-offence-lawyer-melbourne",
});

export default function DrugOffenceLawyerMelbournePage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  return <DrugOffenceLawyerMelbournePageContent turnstileSiteKey={turnstileSiteKey} />;
}