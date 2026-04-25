import { NextResponse } from "next/server";
import { adminStats } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(adminStats());
}
