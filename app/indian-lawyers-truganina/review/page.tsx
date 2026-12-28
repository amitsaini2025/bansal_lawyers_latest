import type { Metadata } from "next";
import { IndianLawyersTruganinaLanding } from "@/components/landing/IndianLawyersTruganinaLanding";
import {
  INDIAN_LAWYERS_TRUGANINA_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TRUGANINA_PAGE_TITLE,
  INDIAN_LAWYERS_TRUGANINA_REVIEW_PATH,
} from "@/lib/indian-lawyers-truganina-seo";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_TRUGANINA_PAGE_TITLE,
  description: INDIAN_LAWYERS_TRUGANINA_PAGE_DESCRIPTION,
  path: INDIAN_LAWYERS_TRUGANINA_REVIEW_PATH,
  noIndex: true,
  keywords: [
    "Indian Lawyers Truganina",
    "Indian Lawyer Truganina",
    "Hindi Speaking Lawyer Truganina",
    "Punjabi Speaking Lawyer Truganina",
    "Indian Family Lawyers Truganina",
    "Indian Criminal Lawyers Truganina",
    "Indian Divorce Lawyers Truganina",
    "Indian Property Lawyers Truganina",
    "Best Indian Lawyer Truganina",
  ],
});

export default function IndianLawyersTruganinaReviewPage() {
  return <IndianLawyersTruganinaLanding pagePath={INDIAN_LAWYERS_TRUGANINA_REVIEW_PATH} />;
}