/**
 * Contact form API route handler.
 *
 * Validates incoming POST data with Zod, then sends an email notification.
 * Currently logs to console as a fallback — integrate with Resend or
 * another email provider by setting RESEND_API_KEY in .env.
 *
 * POST /api/contact
 * Body: { name: string, email: string, message: string }
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

/** Zod schema for contact form validation (server-side) */
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000, "Message is too long"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      const firstError = result.error.errors[0]?.message || "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { name, email, message } = result.data;

    // Check for Resend API key — if available, send email via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "hello@amirsohail.dev";

    if (resendApiKey && resendApiKey !== "re_xxxxxxxxxxxxxxxxxxxx") {
      // Production: Send email via Resend
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [contactEmail],
          subject: `Portfolio Contact: ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          reply_to: email,
        }),
      });

      if (!res.ok) {
        console.error("Resend API error:", await res.text());
        return NextResponse.json(
          { error: "Failed to send message. Please try again." },
          { status: 500 },
        );
      }
    } else {
      // Development fallback: log to console
      console.log("📧 Contact form submission:", { name, email, message });
      console.log(
        "To enable email sending, set RESEND_API_KEY in your .env file.",
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
