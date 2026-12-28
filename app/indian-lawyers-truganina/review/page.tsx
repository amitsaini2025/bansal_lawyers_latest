import { redirect } from "next/navigation";
import { INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH } from "@/lib/indian-lawyers-truganina-seo";

/** Legacy review URL; forwards to the live page. */
export default function IndianLawyersTruganinaReviewPage() {
  redirect(INDIAN_LAWYERS_TRUGANINA_PUBLIC_PATH);
}