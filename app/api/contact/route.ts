import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const company = String(body?.company || "").trim();
    const podType = String(body?.podType || "").trim();
    const shift = String(body?.shift || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpUser && smtpPass) {
      const host = process.env.SMTP_HOST || "smtp.hostinger.com";
      const port = Number(process.env.SMTP_PORT || 465);

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const recipient = process.env.SMTP_TO || "cx@vervenovatech.com";

      await transporter.sendMail({
        from: `"Verve Nova CX" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject: `[CX Inquiry] ${podType || "Dedicated Pod"} — ${name}`,
        text: [
          `New CX / BPO Brief Received via cx.vervenovatech.com`,
          `--------------------------------------------------`,
          `Name: ${name}`,
          `Work Email: ${email}`,
          `Phone / WhatsApp: ${phone}`,
          `Company / Brand: ${company || "Not provided"}`,
          `Engagement Tier: ${podType || "Not specified"}`,
          `Target Shift: ${shift || "Not specified"}`,
          ``,
          `Queue & Scope Brief:`,
          message,
        ].join("\n"),
      });

      // Best-effort confirmation reply to the visitor
      try {
        await transporter.sendMail({
          from: `"Verve Nova CX" <${smtpUser}>`,
          to: email,
          replyTo: "cx@vervenovatech.com",
          subject: "Inquiry Received — Verve Nova CX & BPO",
          text: [
            `Hi ${name},`,
            ``,
            `Thank you for reaching out to Verve Nova CX (a division of Verve Nova Technologies).`,
            `We have received your support queue brief (${podType || "Dedicated Pod"}) and our operations lead will review it and follow up shortly via email or phone.`,
            ``,
            `Best regards,`,
            `Verve Nova CX Team`,
            `https://cx.vervenovatech.com`,
          ].join("\n"),
        });
      } catch (replyErr) {
        console.warn("Visitor confirmation email failed (non-blocking):", replyErr);
      }
    }

    return NextResponse.json({
      success: true,
      receivedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to send your request right now." },
      { status: 500 }
    );
  }
}
