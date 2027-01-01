export type StaffRole = "admin" | "writer";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function adminOtpEmail(): string {
  return (process.env.ADMIN_OTP_EMAIL ?? "").trim().toLowerCase();
}

export function parseWriterEmails(raw: string | undefined, adminEmail = adminOtpEmail()): string[] {
  const admin = adminEmail.trim().toLowerCase();
  const seen = new Set<string>();
  for (const part of (raw ?? "").split(",")) {
    const email = part.trim().toLowerCase();
    if (!EMAIL.test(email) || email === admin) continue;
    seen.add(email);
  }
  return [...seen];
}

export function writerEmails(): string[] {
  return parseWriterEmails(process.env.CONTENT_WRITER_EMAILS);
}

export function roleForEmail(email: string, writers: readonly string[] = writerEmails()): StaffRole | null {
  const normalized = email.trim().toLowerCase();
  if (!EMAIL.test(normalized)) return null;
  const admin = adminOtpEmail();
  if (admin && normalized === admin) return "admin";
  if (writers.includes(normalized)) return "writer";
  return null;
}

export function homeForRole(role: StaffRole): string {
  return role === "writer" ? "/admin/blogs" : "/admin/dashboard";
}

export function writerMayManage(table: string): boolean {
  return table === "blogs" || table === "recent_cases";
}
