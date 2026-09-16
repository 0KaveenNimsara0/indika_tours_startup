import { ContactFormData } from "@/lib/validations/contact.schema";

/**
 * Escapes HTML characters to prevent XSS injection in email clients
 */
function escapeHtml(text?: string | null): string {
  if (!text) return "<em>Not specified</em>";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function generateContactEmailHtml(data: ContactFormData): string {
  const safeFirstName = escapeHtml(data.firstName);
  const safeLastName = escapeHtml(data.lastName);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeCountry = escapeHtml(data.country);
  const safeDestination = escapeHtml(data.destination);
  const safeTravelDate = escapeHtml(data.travelDate);
  const safeGroupSize = escapeHtml(data.groupSize);
  const safeDuration = escapeHtml(data.duration);
  const safeBudget = escapeHtml(data.budget);
  const safeReferral = escapeHtml(data.referral);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br/>");

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Tour Enquiry — Indika Tours</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4fbfb; margin: 0; padding: 30px 15px; color: #134e4a;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #cceaea;">
      
      <!-- Header -->
      <div style="background-color: #0A4F4F; padding: 30px 24px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0 0 8px 0; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">Indika Tours</h1>
        <p style="color: #a7f3d0; margin: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">New Tour Enquiry Received</p>
      </div>

      <!-- Main Content -->
      <div style="padding: 30px 24px;">
        <div style="border-left: 4px solid #E76F51; padding-left: 14px; margin-bottom: 24px;">
          <h2 style="font-size: 18px; color: #0A4F4F; margin: 0 0 4px 0;">Guest Information</h2>
          <p style="font-size: 15px; margin: 0; color: #374151;"><strong>${safeFirstName} ${safeLastName}</strong> (${safeCountry})</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600; width: 38%;">Email:</td>
            <td style="padding: 10px 0; color: #1f2937;"><a href="mailto:${safeEmail}" style="color: #0d9488; text-decoration: none;">${safeEmail}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Phone / WhatsApp:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safePhone}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Destination:</td>
            <td style="padding: 10px 0; color: #1f2937; font-weight: 600;">${safeDestination}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Travel Date:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeTravelDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Group Size & Duration:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeGroupSize} · ${safeDuration}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Budget Range:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeBudget}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Referral Source:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeReferral}</td>
          </tr>
        </table>

        <div style="background-color: #f0fdfa; border: 1px solid #ccfbf1; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
          <h3 style="font-size: 14px; text-transform: uppercase; color: #0f766e; margin: 0 0 10px 0; letter-spacing: 0.5px;">Message / Trip Notes:</h3>
          <p style="font-size: 14px; line-height: 1.6; margin: 0; color: #134e4a;">${safeMessage}</p>
        </div>

        <div style="text-align: center; margin-top: 24px;">
          <a href="mailto:${safeEmail}?subject=Re: Your Sri Lanka Tour Inquiry — Indika Tours" style="display: inline-block; background-color: #E76F51; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px;">Reply to Guest</a>
        </div>
      </div>

      <!-- Footer -->
      <div style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 24px; text-align: center; font-size: 12px; color: #64748b;">
        This email was automatically generated and verified by Indika Tours Web Server.
      </div>
    </div>
  </body>
  </html>
  `;
}

export function generateContactConfirmationHtml(firstName: string): string {
  const safeName = escapeHtml(firstName);
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>Thank You for Contacting Indika Tours</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4fbfb; margin: 0; padding: 30px 15px; color: #134e4a;">
    <div style="max-width: 550px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #cceaea;">
      <div style="background-color: #0A4F4F; padding: 28px 24px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;">Indika Tours</h1>
      </div>
      <div style="padding: 28px 24px;">
        <h2 style="font-size: 18px; color: #0A4F4F; margin-top: 0;">Ayubowan ${safeName},</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #374151;">
          Thank you for reaching out to us! We have received your trip inquiry and our travel specialists are currently reviewing your preferences.
        </p>
        <p style="font-size: 14px; line-height: 1.6; color: #374151;">
          We typically prepare and send our personalized draft itinerary within <strong>24 hours</strong>. If you have urgent questions or wish to share extra flight details, you can also reach us immediately via WhatsApp at <strong>+94 77 123 4567</strong>.
        </p>
        <div style="margin-top: 24px; border-top: 1px solid #e6f4f4; pt: 16px;">
          <p style="font-size: 13px; color: #0d9488; margin: 0; font-weight: 600;">Warm regards,</p>
          <p style="font-size: 13px; color: #4b5563; margin: 2px 0 0 0;">The Indika Tours Team</p>
        </div>
      </div>
    </div>
  </body>
  </html>
  `;
}
