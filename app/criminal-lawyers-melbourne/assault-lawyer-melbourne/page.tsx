import type { Metadata } from "next";
import { AssaultLawyerMelbournePageContent } from "@/components/criminal/AssaultLawyerMelbournePageContent";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Assault Lawyer Melbourne | Assault Charges & Criminal Defence",
  description:
    "Bansal Lawyers assists with assault charges, violence-related offences, police matters, court representation and criminal defence advice in Melbourne.",
  path: "/criminal-lawyers-melbourne/assault-lawyer-melbourne",
  keywords: [
    "Assault Lawyer Melbourne",
    "Assault Lawyers Melbourne",
    "Criminal Lawyer Melbourne",
    "Criminal Defence Lawyer Melbourne",
    "Assault Charge Lawyer Melbourne",
    "Violence Offence Lawyer Melbourne",
  ],
});

export default function AssaultLawyerMelbournePage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  return <AssaultLawyerMelbournePageContent turnstileSiteKey={turnstileSiteKey} />;
}