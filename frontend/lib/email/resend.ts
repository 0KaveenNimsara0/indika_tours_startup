import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

// Create a Resend instance only if an API key is provided
export const resend = apiKey ? new Resend(apiKey) : null;

export const EMAIL_CONFIG = {
  from: process.env.RESEND_FROM_EMAIL || "Indika Tours <onboarding@resend.dev>",
  recipient: process.env.CONTACT_NOTIFICATION_EMAIL || "hello@indika-tours.lk",
  isConfigured: Boolean(apiKey && apiKey.startsWith("re_")),
};
