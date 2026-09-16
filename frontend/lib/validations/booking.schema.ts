import { z } from "zod";

export const planTripSchema = z.object({
  destination: z
    .string()
    .trim()
    .min(1, "Please select or enter a destination")
    .max(150, "Destination is too long"),
  travelDate: z
    .string()
    .trim()
    .max(50, "Travel date is too long")
    .optional()
    .or(z.literal("")),
  travellers: z
    .string()
    .trim()
    .min(1, "Please specify number of travellers")
    .max(80, "Traveller field is too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email is too long")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(2000, "Notes cannot exceed 2000 characters")
    .optional()
    .or(z.literal("")),
  // Security Honeypot
  botcheck: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

export type PlanTripData = z.infer<typeof planTripSchema>;
