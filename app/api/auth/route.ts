import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "planned",
    message: "Authentication endpoint placeholder for future CMS/admin access."
  });
}
