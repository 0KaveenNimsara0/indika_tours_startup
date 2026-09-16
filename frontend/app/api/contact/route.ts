import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact.schema";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { resend, EMAIL_CONFIG } from "@/lib/email/resend";
import {
  generateContactEmailHtml,
  generateContactConfirmationHtml,
} from "@/lib/email/templates/contact-email";

export async function POST(req: Request) {
  try {
    // 1. IP Rate Limiting (Defense against spam and quota exhaustion)
    const clientIp = getClientIp(req);
    const rateLimit = checkRateLimit(`contact:${clientIp}`, {
      limit: 5, // 5 submissions
      windowMs: 10 * 60 * 1000, // per 10 minutes
    });

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few minutes before submitting again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((rateLimit.reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    // 2. Parse & Validate Payload
    const rawData = await req.json().catch(() => null);
    if (!rawData) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const validationResult = contactFormSchema.safeParse(rawData);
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

    // 3. Honeypot check (Spam Bot Protection)
    if (data.botcheck && data.botcheck.length > 0) {
      // Silently pretend success to deceive spam crawlers
      return NextResponse.json({
        success: true,
        message: "Your message has been received.",
      });
    }

    // 4. Send Email via Resend (or mock in development)
    if (resend && EMAIL_CONFIG.isConfigured) {
      // Send notification to team
      await resend.emails.send({
        from: EMAIL_CONFIG.from,
        to: EMAIL_CONFIG.recipient,
        replyTo: data.email,
        subject: `New Tour Enquiry: ${data.firstName} ${data.lastName} (${data.destination})`,
        html: generateContactEmailHtml(data),
      });

      // Send auto-acknowledgement to guest
      try {
        await resend.emails.send({
          from: EMAIL_CONFIG.from,
          to: data.email,
          subject: "Thank you for contacting Indika Tours — Sri Lanka",
          html: generateContactConfirmationHtml(data.firstName),
        });
      } catch (confirmErr) {
        console.warn("Failed to send guest confirmation email:", confirmErr);
      }
    } else {
      // Development fallback log when RESEND_API_KEY is not yet active
      console.log(
        "[Resend Mock Mode] Email would be sent with data:",
        JSON.stringify(
          {
            to: EMAIL_CONFIG.recipient,
            from: EMAIL_CONFIG.from,
            guest: `${data.firstName} ${data.lastName}`,
            email: data.email,
            destination: data.destination,
            travelDate: data.travelDate,
          },
          null,
          2
        )
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your tour enquiry has been sent successfully.",
    });
  } catch (error: unknown) {
    console.error("Error processing contact submission:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again or reach out via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
