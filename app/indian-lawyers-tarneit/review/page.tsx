import type { Metadata } from "next";
import { IndianLawyersTarneitLanding } from "@/components/landing/IndianLawyersTarneitLanding";
import {
  INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TARNEIT_REVIEW_PATH,
  INDIAN_LAWYERS_TARNEIT_REVIEW_TITLE,
} from "@/lib/indian-lawyers-tarneit-seo";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_TARNEIT_REVIEW_TITLE,
  description: INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  path: INDIAN_LAWYERS_TARNEIT_REVIEW_PATH,
  noIndex: true,
});

export default function IndianLawyersTarneitReviewPage() {
  return <IndianLawyersTarneitLanding isReviewPreview includeStructuredData={false} />;
}