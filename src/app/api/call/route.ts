import { NextResponse } from "next/server";
import twilio from "twilio";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { to, message } = await req.json();

    if (!to || !message) {
      return NextResponse.json(
        { error: "Missing required fields: to and message" },
        { status: 400 }
      );
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;

    if (!accountSid || !authToken || !from) {
      return NextResponse.json(
        { error: "Twilio environment variables are not configured" },
        { status: 500 }
      );
    }

    const client = twilio(accountSid, authToken);
    const safeMessage = String(message).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const twiml = `<Response><Say>${safeMessage}</Say></Response>`;

    const call = await client.calls.create({
      to: String(to),
      from,
      twiml,
    });

    return NextResponse.json({ callSid: call.sid });
  } catch (error) {
    console.error("/api/call error", error);
    return NextResponse.json(
      { error: "Failed to place call" },
      { status: 500 }
    );
  }
}
