import type { Metadata } from "next";
import { IndianLawyersPointCookLanding } from "@/components/landing/IndianLawyersPointCookLanding";
import {
  INDIAN_LAWYERS_POINT_COOK_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_POINT_COOK_PAGE_TITLE,
  INDIAN_LAWYERS_POINT_COOK_REVIEW_PATH,
} from "@/lib/indian-lawyers-point-cook-seo";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_POINT_COOK_PAGE_TITLE,
  description: INDIAN_LAWYERS_POINT_COOK_PAGE_DESCRIPTION,
  path: INDIAN_LAWYERS_POINT_COOK_REVIEW_PATH,
  noIndex: true,
  keywords: [
    "Indian Lawyers Point Cook",
    "Indian Lawyer Point Cook",
    "Hindi Speaking Lawyer Point Cook",
    "Punjabi Speaking Lawyer Point Cook",
    "Indian Family Lawyers Point Cook",
    "Indian Criminal Lawyers Point Cook",
    "Indian Divorce Lawyers Point Cook",
    "Indian Property Lawyers Point Cook",
    "Best Indian Lawyer Point Cook",
  ],
});

export default function IndianLawyersPointCookReviewPage() {
  return <IndianLawyersPointCookLanding />;
}