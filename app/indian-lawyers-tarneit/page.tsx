import { redirect } from "next/navigation";
import { INDIAN_LAWYERS_TARNEIT_REVIEW_PATH } from "@/lib/indian-lawyers-tarneit-seo";

/** Live URL stays reserved until content review is approved. */
export default function IndianLawyersTarneitPage() {
  redirect(INDIAN_LAWYERS_TARNEIT_REVIEW_PATH);
}