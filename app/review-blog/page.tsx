import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import {
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
} from "@/lib/schema";
import ArtVisaRefusalReviewPost from "./art-visa-refusal-review-post";

/** Temporary client review URL; remove after sign-off. Canonical live article stays on /blog/… */
export const metadata: Metadata = createMetadata({
  title: `[Review] ${HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE}`,
  description: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  path: "/review-blog",
  noIndex: true,
  image: "/images/cases/court-case-review.webp",
});

export default ArtVisaRefusalReviewPost;