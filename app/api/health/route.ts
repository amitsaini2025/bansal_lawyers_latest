import { NextRequest, NextResponse } from "next/server";
import { collectHealthDetails } from "@/lib/health-details";
import {
  canViewHealthDetails,
  healthResponseHeaders,
  PUBLIC_HEALTH,
} from "@/lib/health";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const headers = healthResponseHeaders();

  if (!canViewHealthDetails(request.headers)) {
    return NextResponse.json(PUBLIC_HEALTH, { status: 200, headers });
  }

  const shouldInit = request.nextUrl.searchParams.get("init") === "true";
  const status = await collectHealthDetails({ init: shouldInit });
  return NextResponse.json(status, { status: 200, headers });
}
