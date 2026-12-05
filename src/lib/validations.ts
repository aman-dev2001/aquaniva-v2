import { z } from "zod";

/** Error message keys map to dictionary.form.errors so messages are localised in the UI. */
export const enquiryTypes = ["products", "seed", "services", "partnership", "training", "other"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "nameMin").max(100, "nameMin"),
  mobile: z
    .string()
    .trim()
    .regex(/^(?:\+?91[\s-]?)?[6-9]\d{9}$/, "mobile"),
  email: z.string().trim().email("email"),
  subject: z.string().trim().min(3, "subjectMin").max(150, "subjectMin"),
  enquiryType: z.enum(enquiryTypes, { message: "enquiryType" }),
  message: z.string().trim().min(10, "messageMin").max(2000, "messageMax"),
  /** Honeypot: real users never see or fill this field. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactErrorKey = "nameMin" | "mobile" | "email" | "subjectMin" | "enquiryType" | "messageMin" | "messageMax";

export const newsletterSchema = z.object({
  email: z.string().trim().email(),
  /** Honeypot */
  website: z.string().max(0).optional(),
});
