import type { Metadata } from "next";
import { BareHostRedirect } from "@/components/admin/BareHostRedirect";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BareHostRedirect />
      {children}
    </>
  );
}
