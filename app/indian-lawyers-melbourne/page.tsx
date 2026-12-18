import type { Metadata } from "next";
import { IndianLawyersMelbourneLanding } from "@/components/landing/IndianLawyersMelbourneLanding";
import { createMetadata } from "@/lib/metadata";
import {
  INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE,
} from "@/lib/schema";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE,
  description: INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
  path: "/indian-lawyers-melbourne",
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

export default function IndianLawyersMelbournePage() {
  return (
    <IndianLawyersMelbourneLanding
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Indian Lawyers in Melbourne" }]}
    />
  );
}