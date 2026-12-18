// src/app/api/contact/route.ts

import { NextResponse } from "next/server";

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// يمنع حقن HTML داخل الإيميل
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  // تحقق من البيانات على السيرفر
  if (
    name.length < 2 || name.length > 100 ||
    !EMAIL_RE.test(email) || email.length > 200 ||
    message.length < 6 || message.length > 5000
  ) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !toEmail) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { error: "Server not configured" },
      { status: 500 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [toEmail],
      reply_to: email, // لما تضغطي Reply بيروح الرد مباشرة للزبون
      subject: `📩 New message from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
            <div style="background: linear-gradient(135deg, #1E73B3 0%, #060A12 100%); padding: 30px; border-radius: 12px 12px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Message</h1>
              <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0 0; font-size: 14px;">from your portfolio</p>
            </div>
            
            <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px;">
              <div style="margin-bottom: 20px;">
                <p style="color: #666; font-size: 12px; text-transform: uppercase; margin: 0 0 4px 0; letter-spacing: 0.5px;">Name</p>
                <p style="color: #111; font-size: 16px; margin: 0; font-weight: 500;">${escapeHtml(name)}</p>
              </div>
              
              <div style="margin-bottom: 20px;">
                <p style="color: #666; font-size: 12px; text-transform: uppercase; margin: 0 0 4px 0; letter-spacing: 0.5px;">Email</p>
                <p style="color: #1E73B3; font-size: 16px; margin: 0;">
                  <a href="mailto:${escapeHtml(email)}" style="color: #1E73B3; text-decoration: none;">${escapeHtml(email)}</a>
                </p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
              
              <div>
                <p style="color: #666; font-size: 12px; text-transform: uppercase; margin: 0 0 8px 0; letter-spacing: 0.5px;">Message</p>
                <div style="background: #f9f9f9; padding: 16px; border-radius: 8px; border-left: 3px solid #1E73B3;">
                  <p style="color: #333; font-size: 15px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
                </div>
              </div>
              
              <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #eee;">
                <a href="mailto:${escapeHtml(email)}" style="display: inline-block; background: #1E73B3; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500;">
                  Reply to ${escapeHtml(name)}
                </a>
              </div>
            </div>
            
            <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">
              Sent from khawla-dev.vercel.app
            </p>
          </body>
        </html>
      `,
    }),
  });

  if (!res.ok) {
    console.error("Resend error:", res.status, await res.text());
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}