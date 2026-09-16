import { PlanTripData } from "@/lib/validations/booking.schema";

function escapeHtml(text?: string | null): string {
  if (!text) return "<em>Not specified</em>";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function generateBookingEmailHtml(data: PlanTripData): string {
  const safeDestination = escapeHtml(data.destination);
  const safeTravelDate = escapeHtml(data.travelDate);
  const safeTravellers = escapeHtml(data.travellers);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeNotes = escapeHtml(data.notes).replace(/\n/g, "<br/>");

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>New Trip Planning Lead — Indika Tours</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4fbfb; margin: 0; padding: 30px 15px; color: #134e4a;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #cceaea;">
      
      <div style="background-color: #0A4F4F; padding: 28px 24px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0 0 6px 0; font-size: 22px; font-weight: 700;">Indika Tours</h1>
        <p style="color: #a7f3d0; margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Quick Trip Planning Inquiry</p>
      </div>

      <div style="padding: 28px 24px;">
        <h2 style="font-size: 17px; color: #0A4F4F; margin: 0 0 16px 0; border-left: 4px solid #E76F51; padding-left: 12px;">Trip Request Summary</h2>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600; width: 35%;">Destination:</td>
            <td style="padding: 10px 0; color: #1f2937; font-weight: 600;">${safeDestination}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Preferred Date:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeTravelDate}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Travellers:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safeTravellers}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Contact Email:</td>
            <td style="padding: 10px 0; color: #1f2937;"><a href="mailto:${safeEmail}" style="color: #0d9488; text-decoration: none;">${safeEmail}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #e6f4f4;">
            <td style="padding: 10px 0; color: #0d9488; font-weight: 600;">Phone:</td>
            <td style="padding: 10px 0; color: #1f2937;">${safePhone}</td>
          </tr>
        </table>

        ${
          data.notes
            ? `
        <div style="background-color: #f0fdfa; border: 1px solid #ccfbf1; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
          <h3 style="font-size: 13px; text-transform: uppercase; color: #0f766e; margin: 0 0 8px 0;">Additional Notes:</h3>
          <p style="font-size: 14px; margin: 0; color: #134e4a; line-height: 1.5;">${safeNotes}</p>
        </div>
        `
            : ""
        }

        ${
          data.email
            ? `
        <div style="text-align: center; margin-top: 20px;">
          <a href="mailto:${safeEmail}?subject=Your Sri Lanka Tour Plan — Indika Tours" style="display: inline-block; background-color: #E76F51; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px;">Reply to Guest</a>
        </div>
        `
            : ""
        }
      </div>

      <div style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 14px 24px; text-align: center; font-size: 12px; color: #64748b;">
        Automated notification from Indika Tours Quick Planner.
      </div>
    </div>
  </body>
  </html>
  `;
}
