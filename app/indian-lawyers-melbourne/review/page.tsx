import type { Metadata } from "next";
import { IndianLawyersMelbourneLanding } from "@/components/landing/IndianLawyersMelbourneLanding";
import { createMetadata } from "@/lib/metadata";
import {
  INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE,
} from "@/lib/schema";

const REVIEW_PATH = "/indian-lawyers-melbourne/review";
const REVIEW_TITLE = `${INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE} (Content review)`;

export const metadata: Metadata = createMetadata({
  title: REVIEW_TITLE,
  description: INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
  path: REVIEW_PATH,
  noIndex: true,
  skipCanonical: true,
  keywords: [
    "Indian Lawyers Melbourne",
    "Indian Lawyer Melbourne",
    "Indian Family Lawyers Melbourne",
    "Hindi-Speaking Lawyer Melbourne",
    "Punjabi-Speaking Lawyer Melbourne",
    "Business Dispute Lawyer Melbourne",
    "Legal Consultation Melbourne",
    "Indian Civil Lawyers in Melbourne",
    "Indian Criminal Lawyers in Melbourne",
    "Indian Commercial Lawyers in Melbourne",
  ],
});

export default function IndianLawyersMelbourneReviewPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Indian Lawyers in Melbourne", href: "/indian-lawyers-melbourne" },
    { label: "Content review" },
  ];

  return (
    <IndianLawyersMelbourneLanding
      breadcrumbs={breadcrumbs}
      schemaPath={REVIEW_PATH}
      showReviewBanner
    />
  );
}