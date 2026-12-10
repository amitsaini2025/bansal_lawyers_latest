import type { Metadata } from "next";
import { IndianLawyersBendigoLanding } from "@/components/landing/IndianLawyersBendigoLanding";
import { createMetadata } from "@/lib/metadata";
import {
  INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_BENDIGO_PAGE_TITLE,
} from "@/lib/schema";

/** Staging URL for internal review before /indian-lawyers-bendigo goes live. */
export const metadata: Metadata = createMetadata({
  title: `[Review] ${INDIAN_LAWYERS_BENDIGO_PAGE_TITLE}`,
  description: INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION,
  path: "/review-page",
  noIndex: true,
});

export default function ReviewPage() {
  return <IndianLawyersBendigoLanding includeStructuredData={false} />;
}