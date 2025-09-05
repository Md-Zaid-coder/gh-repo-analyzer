import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from GET API" });
}

export async function POST(req) {
  const body = await req.json();
  return NextResponse.json({
    message: "Hello from POST API",
    received: body,
  });
}
