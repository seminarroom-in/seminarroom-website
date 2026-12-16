import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  mobile: z
    .string()
    .trim()
    .optional()
    .transform((v) => v || undefined)
    .refine(
      (v) => !v || /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s+/g, "")),
      "Enter a valid mobile number",
    ),
  enquiryType: z.enum(["institution", "student", "expert", "corporate", "other"], {
    required_error: "Select an enquiry type",
  }),
  organisation: z.string().trim().max(120).optional(),
  designation: z.string().trim().max(80).optional(),
  program: z.enum(["iip", "crp", "ai", "unsure"]).optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal("on", {
    errorMap: () => ({ message: "Please agree to be contacted" }),
  }),
  website: z.string().max(0).optional(), // honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
