import { NextResponse } from "next/server";
import { endAdminSession } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  await endAdminSession();
  const response = NextResponse.redirect(new URL("/admin/login", request.url), 307);
  response.headers.set("Location", "/admin/login");
  response.headers.set("Cache-Control", "no-store");
  return response;
}
