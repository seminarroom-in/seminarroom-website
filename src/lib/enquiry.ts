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

const enquiryTypeNames: Record<EnquiryInput["enquiryType"], string> = {
  institution: "Institution",
  student: "Student",
  expert: "Industry expert",
  corporate: "Corporate",
  other: "Other",
};

const programNames: Record<NonNullable<EnquiryInput["program"]>, string | undefined> = {
  iip: "Industry Inspiration Program",
  crp: "Corporate Readiness Program",
  ai: "AI Training for Placements",
  unsure: undefined,
};

/**
 * The body the ops API accepts at POST /api/v1/public/inquiries. It refuses unknown fields and needs a message, so the
 * enquiry type and designation open the message, which also covers enquiries sent without one.
 */
export function toInquiry(data: EnquiryInput) {
  const details = [
    `Enquiry type: ${enquiryTypeNames[data.enquiryType]}.`,
    data.designation && `Designation: ${data.designation}.`,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    name: data.name,
    email: data.email,
    phone: data.mobile,
    organization: data.organisation,
    interest: data.program && programNames[data.program],
    message: `${details}\n\n${data.message || "No message was written."}`,
  };
}
