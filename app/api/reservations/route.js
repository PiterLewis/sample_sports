import { NextResponse } from "next/server";
import { createReservation, listReservations } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ reservations: listReservations() });
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body?.venueId || !body?.name || !body?.email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const reservation = createReservation(body);
    return NextResponse.json({ reservation }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Bad request" }, { status: 400 });
  }
}
