import { NextResponse } from "next/server";

export async function GET() {
  const available = !!process.env.RESEND_API_KEY;
  return NextResponse.json({ available });
}
