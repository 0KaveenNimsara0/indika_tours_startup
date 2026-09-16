import { NextResponse } from "next/server";
import { planTripSchema } from "@/lib/validations/booking.schema";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { resend, EMAIL_CONFIG } from "@/lib/email/resend";
import { generateBookingEmailHtml } from "@/lib/email/templates/booking-email";

export async function POST(req: Request) {
  try {
    const clientIp = getClientIp(req);
    const rateLimit = checkRateLimit(`booking:${clientIp}`, {
      limit: 6,
      windowMs: 10 * 60 * 1000,
    });

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few moments before trying again.",
        },
        { status: 429 }
      );
    }

    const rawData = await req.json().catch(() => null);
    if (!rawData) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const validationResult = planTripSchema.safeParse(rawData);
    if (!validationResult.success) {
      const issue = validationResult.error.issues[0];
      return NextResponse.json(
        {
          success: false,
          error: issue ? `${issue.path.join(".")}: ${issue.message}` : "Validation failed",
          errors: validationResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Honeypot spam protection
    if (data.botcheck && data.botcheck.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Your inquiry has been received.",
      });
    }

    if (resend && EMAIL_CONFIG.isConfigured) {
      await resend.emails.send({
        from: EMAIL_CONFIG.from,
        to: EMAIL_CONFIG.recipient,
        replyTo: data.email || undefined,
        subject: `Quick Trip Plan: ${data.destination} (${data.travellers})`,
        html: generateBookingEmailHtml(data),
      });
    } else {
      console.log(
        "[Resend Mock Mode] Quick Booking Inquiry received:",
        JSON.stringify(data, null, 2)
      );
    }

    return NextResponse.json({
      success: true,
      message: "Trip inquiry received! We'll be in touch with a customized quote.",
    });
  } catch (error: unknown) {
    console.error("Error processing booking inquiry:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again or reach out on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
