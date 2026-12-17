import type { Metadata } from "next";
import { AssaultLawyerMelbourneDocPreview } from "@/components/criminal/AssaultLawyerMelbourneDocPreview";
import { getTurnstileSiteKey } from "@/lib/booking/turnstile";
import { createMetadata } from "@/lib/metadata";

const previewPath = "/criminal-lawyers-melbourne/assault-lawyer-melbourne/review";

export const metadata: Metadata = createMetadata({
  title: "Assault Lawyer Melbourne content preview | Bansal Lawyers",
  description:
    "Preview draft assault lawyer Melbourne page content. This URL is not indexed; see the live Assault Lawyer Melbourne page for the published version.",
  path: previewPath,
  noIndex: true,
});

export default function AssaultLawyerMelbourneReviewPage() {
  const turnstileSiteKey = getTurnstileSiteKey();
  return <AssaultLawyerMelbourneDocPreview turnstileSiteKey={turnstileSiteKey} />;
}