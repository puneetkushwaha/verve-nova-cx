import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, company, podType, shift, message } = body || {};

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Optional Resend notification when RESEND_API_KEY is configured in deployment
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "Verve Nova CX <hello@vervenovatech.com>",
        to: ["contact@vervenovatech.com"],
        replyTo: email,
        subject: `[CX Pilot Inquiry] ${podType || "BPO Pod"} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone/WhatsApp: ${phone}`,
          `Company: ${company || "Not provided"}`,
          `Tier: ${podType || "Not specified"}`,
          `Shift: ${shift || "Not specified"}`,
          ``,
          `Brief:`,
          message,
        ].join("\n"),
      });
    }

    return NextResponse.json({
      success: true,
      receivedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
