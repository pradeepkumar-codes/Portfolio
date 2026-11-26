import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// In-memory rate limiting map: IP -> { count, resetTime }
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    // 1. IP extraction & rate limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const ip = forwarded?.split(",")[0]?.trim() || realIp || "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // 2. Parse request body
    const body = await req.json();
    const { name, email, phone, subject, message, _gotcha } = body;

    // 3. Honeypot check for spam protection
    if (_gotcha) {
      // Spam bot detected: return fake 200 without sending
      return NextResponse.json({
        success: true,
        message: "Message sent successfully!",
      });
    }

    // 4. Input validation
    if (
      !name ||
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !email ||
      typeof email !== "string" ||
      !emailRegex.test(email.trim()) ||
      email.length > 254
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone && typeof phone === "string" && phone.trim().length > 0) {
      const phoneRegex = /^[+]?[\d\s\-().]{6,25}$/;
      if (!phoneRegex.test(phone.trim())) {
        return NextResponse.json(
          { error: "Please enter a valid phone number or leave it blank." },
          { status: 400 }
        );
      }
    }

    if (
      !subject ||
      typeof subject !== "string" ||
      subject.trim().length < 2 ||
      subject.trim().length > 150
    ) {
      return NextResponse.json(
        { error: "Please enter a subject (2–150 characters)." },
        { status: 400 }
      );
    }

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length < 10 ||
      message.trim().length > 5000
    ) {
      return NextResponse.json(
        { error: "Please enter a message between 10 and 5,000 characters." },
        { status: 400 }
      );
    }

    // 5. Check Resend API key
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY in environment variables.");
      return NextResponse.json(
        {
          error:
            "Email service is currently unconfigured (missing RESEND_API_KEY). Please set the RESEND_API_KEY environment variable.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail =
      process.env.CONTACT_NOTIFICATION_EMAIL || "pradeepk.forwork@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    // Escape HTML to prevent injection
    const sanitize = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const cleanName = sanitize(name.trim());
    const cleanEmail = sanitize(email.trim());
    const cleanPhone = phone?.trim() ? sanitize(phone.trim()) : "Not provided";
    const cleanSubject = sanitize(subject.trim());
    const cleanMessage = sanitize(message.trim()).replace(/\n/g, "<br/>");

    // 6. Send email via Resend
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email.trim(),
      subject: `[Portfolio Inquiry] ${subject.trim()} — from ${name.trim()}`,
      text: `New contact form submission from your portfolio:\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${
        phone?.trim() || "Not provided"
      }\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}\n\n---\nReply directly to this email to reach ${name.trim()} at ${email.trim()}.`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Portfolio Message</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #050505; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #FFFFFF;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #050505; padding: 30px 15px;">
            <tr>
              <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #0B0B0B; border: 1px solid rgba(255, 16, 42, 0.25); border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);">
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, rgba(255, 16, 42, 0.15) 0%, rgba(11, 11, 11, 0) 100%); padding: 30px 35px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
                      <div style="color: #FF102A; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 6px;">PORTFOLIO NOTIFICATION</div>
                      <h1 style="margin: 0; color: #FFFFFF; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;">New Message from ${cleanName}</h1>
                    </td>
                  </tr>
                  <!-- Content -->
                  <tr>
                    <td style="padding: 30px 35px;">
                      <!-- Sender Details Card -->
                      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #121212; border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px; margin-bottom: 25px;">
                        <tr>
                          <td style="padding: 16px 20px;">
                            <table width="100%" cellpadding="0" cellspacing="0">
                              <tr>
                                <td style="padding-bottom: 10px; color: #888888; font-size: 13px; width: 100px;">From:</td>
                                <td style="padding-bottom: 10px; color: #FFFFFF; font-size: 14px; font-weight: 600;">${cleanName}</td>
                              </tr>
                              <tr>
                                <td style="padding-bottom: 10px; color: #888888; font-size: 13px;">Email:</td>
                                <td style="padding-bottom: 10px; color: #FF102A; font-size: 14px; font-weight: 600;"><a href="mailto:${cleanEmail}" style="color: #FF102A; text-decoration: none;">${cleanEmail}</a></td>
                              </tr>
                              <tr>
                                <td style="padding-bottom: 10px; color: #888888; font-size: 13px;">Contact:</td>
                                <td style="padding-bottom: 10px; color: #FFFFFF; font-size: 14px;">${cleanPhone}</td>
                              </tr>
                              <tr>
                                <td style="color: #888888; font-size: 13px;">Subject:</td>
                                <td style="color: #FFFFFF; font-size: 14px; font-weight: 500;">${cleanSubject}</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>

                      <!-- Message Body -->
                      <div style="color: #888888; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px;">Message</div>
                      <div style="background-color: #121212; border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 10px; padding: 20px; color: #E0E0E0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${cleanMessage}</div>

                      <!-- Quick Reply Button -->
                      <div style="margin-top: 30px; text-align: center;">
                        <a href="mailto:${cleanEmail}?subject=Re:%20${encodeURIComponent(
        subject.trim()
      )}" style="display: inline-block; background-color: #FF102A; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 28px; border-radius: 8px; box-shadow: 0 4px 15px rgba(255, 16, 42, 0.35);">Reply to ${cleanName}</a>
                      </div>
                    </td>
                  </tr>
                  <!-- Footer -->
                  <tr>
                    <td style="padding: 20px 35px; background-color: #080808; border-top: 1px solid rgba(255, 255, 255, 0.05); text-align: center; color: #666666; font-size: 12px;">
                      Received via Pradeep Kumar's Portfolio contact form • Destination: ${toEmail}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send message via email provider." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
      id: data?.id,
    });
  } catch (err: unknown) {
    console.error("Contact API unhandled error:", err);
    return NextResponse.json(
      {
        error:
          "An unexpected error occurred while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
