import type { Metadata } from "next";
import { IndianLawyersTruganinaLanding } from "@/components/landing/IndianLawyersTruganinaLanding";
import {
  INDIAN_LAWYERS_TRUGANINA_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TRUGANINA_PAGE_TITLE,
  INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH,
} from "@/lib/indian-lawyers-truganina-seo";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: INDIAN_LAWYERS_TRUGANINA_PAGE_TITLE,
  description: INDIAN_LAWYERS_TRUGANINA_PAGE_DESCRIPTION,
  path: INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH,
});

export default function IndianLawyersTruganinaPage() {
  return <IndianLawyersTruganinaLanding />;
}