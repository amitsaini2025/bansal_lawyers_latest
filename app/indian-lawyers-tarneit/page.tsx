import type { Metadata } from "next";
import { IndianLawyersTarneitLanding } from "@/components/landing/IndianLawyersTarneitLanding";
import {
  INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TARNEIT_PAGE_TITLE,
} from "@/lib/indian-lawyers-tarneit-seo";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_TARNEIT_PAGE_TITLE,
  description: INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  path: "/indian-lawyers-tarneit",
  keywords: [
    "Indian Lawyers Tarneit",
    "Indian Lawyer Tarneit",
    "Hindi Speaking Lawyer Tarneit",
    "Punjabi Speaking Lawyer Tarneit",
    "Indian Family Lawyers Tarneit",
    "Indian Criminal Lawyers Tarneit",
    "Indian Divorce Lawyers Tarneit",
    "Indian Property Lawyers Tarneit",
    "Best Indian Lawyer Tarneit",
  ],
});

export default function IndianLawyersTarneitPage() {
  return <IndianLawyersTarneitLanding />;
}