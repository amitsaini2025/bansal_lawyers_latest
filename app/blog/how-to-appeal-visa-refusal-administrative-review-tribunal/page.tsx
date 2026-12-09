import type { Metadata } from "next";
import { HowToAppealVisaRefusalArtBlogPage } from "@/components/blog/HowToAppealVisaRefusalArtBlogPage";
import { createMetadata } from "@/lib/metadata";
import {
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH,
  HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
} from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: `${HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE} | Bansal Lawyers`,
  description: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
  path: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH,
  keywords: [
    "How to Appeal Visa Refusal ART",
    "Administrative Review Tribunal Migration",
    "AAT Replacement ART Australia",
    "Visa Refusal Appeal Melbourne",
    "ART Merits Review Process",
    "ART Application Fee $3727",
    "28 Day Appeal Deadline ART",
    "Immigration Lawyers Melbourne",
    "Bansal Lawyers Blog",
  ],
  image: "/images/cases/court-case-review.webp",
});

export default HowToAppealVisaRefusalArtBlogPage;