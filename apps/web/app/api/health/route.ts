import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    mode: process.env.NEXT_PUBLIC_API_URL ? "worker-proxy" : "local-termux-standalone",
    timestamp: new Date().toISOString(),
  });
}
