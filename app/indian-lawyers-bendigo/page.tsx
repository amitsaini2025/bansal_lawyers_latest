import type { Metadata } from "next";
import { IndianLawyersBendigoLanding } from "@/components/landing/IndianLawyersBendigoLanding";
import { createMetadata } from "@/lib/metadata";
import {
  INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_BENDIGO_PAGE_TITLE,
} from "@/lib/schema";

// Hidden from search until review is complete and this route is launched publicly.
export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_BENDIGO_PAGE_TITLE,
  description: INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION,
  path: "/indian-lawyers-bendigo",
  noIndex: true,
  keywords: [
    "Indian Lawyers Bendigo",
    "Indian Lawyer Bendigo",
    "Hindi Speaking Lawyer Bendigo",
    "Punjabi Speaking Lawyer Bendigo",
    "Indian Family Lawyers Bendigo",
    "Indian Criminal Lawyers Bendigo",
    "Indian Commercial Lawyers Bendigo",
    "Divorce Lawyer Bendigo",
    "Indian Property Lawyers Bendigo",
  ],
});

export default function IndianLawyersBendigoPage() {
  return <IndianLawyersBendigoLanding />;
}