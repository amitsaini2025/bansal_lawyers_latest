import { redirect } from "next/navigation";
import { INDIAN_LAWYERS_TRUGANINA_REVIEW_PATH } from "@/lib/indian-lawyers-truganina-seo";

/** Public URL forwards to the noindex review page until launch. */
export default function IndianLawyersTruganinaPage() {
  redirect(INDIAN_LAWYERS_TRUGANINA_REVIEW_PATH);
}