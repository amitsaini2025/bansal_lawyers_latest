import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import ReviewArtBlogPage from "./ReviewArtBlogPage";

/** Temporary client review URL; remove after sign-off. Live article: /blog/how-to-appeal-visa-refusal-administrative-review-tribunal */
export const metadata: Metadata = createMetadata({
  title: "[Review] How to Appeal a Visa Refusal at the ART in Australia | Bansal Lawyers",
  description:
    "Received an Australian visa refusal? Learn how to apply for ART review, check deadlines and fees, prepare evidence and understand the appeal process.",
  path: "/review-blog",
  noIndex: true,
  image: "/images/cases/court-case-review.webp",
});

export default ReviewArtBlogPage;