import { z } from "zod";

export const contactFormSchema = z.object({
  // Personal Details
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(80, "First name is too long"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(80, "Last name is too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email address is too long"),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  country: z
    .string()
    .trim()
    .max(100, "Country name is too long")
    .optional()
    .or(z.literal("")),

  // Trip Specifications
  destination: z
    .string()
    .trim()
    .min(1, "Please select a destination of interest")
    .max(150, "Destination is too long"),
  travelDate: z
    .string()
    .trim()
    .max(50, "Date string is too long")
    .optional()
    .or(z.literal("")),
  groupSize: z
    .string()
    .trim()
    .max(80, "Group size selection is too long")
    .optional()
    .or(z.literal("")),
  duration: z
    .string()
    .trim()
    .max(80, "Duration selection is too long")
    .optional()
    .or(z.literal("")),
  budget: z
    .string()
    .trim()
    .max(80, "Budget selection is too long")
    .optional()
    .or(z.literal("")),

  // Message & Source
  message: z
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(4000, "Message cannot exceed 4000 characters"),
  referral: z
    .string()
    .trim()
    .max(100, "Referral is too long")
    .optional()
    .or(z.literal("")),

  // Security Honeypot: must be empty if submitted by real humans
  botcheck: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
