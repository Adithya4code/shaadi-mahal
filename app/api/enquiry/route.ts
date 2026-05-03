import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquirySchema";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = enquirySchema.parse(body);

    const html = `
      <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;background:#1A1208;color:#F5F0E8;padding:40px;border-radius:12px;">
        <h1 style="color:#C9973A;font-weight:300;font-size:28px;margin-bottom:8px;">New Wedding Enquiry</h1>
        <p style="color:rgba(245,240,232,0.5);font-size:13px;margin-bottom:32px;">Received via ShaadiMahal.in</p>
        <table style="width:100%;border-collapse:collapse;">
          ${[
            [
              "Couple",
              `${data.name}${data.partnerName ? ` & ${data.partnerName}` : ""}`,
            ],
            ["Phone", data.phone],
            ["Wedding Date", data.weddingDate || "Not specified"],
            ["Package Interest", data.package],
            ["Source", data.source || "Direct"],
            ["Message", data.message || "—"],
          ]
            .map(
              ([label, value]) => `
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid rgba(201,151,58,0.15);color:rgba(245,240,232,0.5);font-size:12px;letter-spacing:2px;text-transform:uppercase;width:140px;">${label}</td>
              <td style="padding:12px 0;border-bottom:1px solid rgba(201,151,58,0.15);font-size:14px;">${value}</td>
            </tr>`,
            )
            .join("")}
        </table>
        <a href="https://wa.me/${data.phone}" style="display:inline-block;margin-top:32px;padding:12px 28px;background:#C9973A;color:#0D0802;border-radius:8px;font-size:11px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;">Reply on WhatsApp</a>
      </div>`;

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "enquiries@shaadimahal.in",
      to: process.env.RESEND_TO_EMAIL ?? "hello@shaadimahal.in",
      subject: `New Enquiry — ${data.name}${data.partnerName ? ` & ${data.partnerName}` : ""} · ${data.package}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 400 },
    );
  }
}
