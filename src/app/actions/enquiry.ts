"use server";

import { enquirySchema } from "@/lib/enquiry";

export type EnquiryState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    mobile: formData.get("mobile") || undefined,
    enquiryType: formData.get("enquiryType"),
    organisation: formData.get("organisation") || undefined,
    designation: formData.get("designation") || undefined,
    program: formData.get("program") || undefined,
    message: formData.get("message") || undefined,
    consent: formData.get("consent"),
    website: formData.get("website") || "",
  };

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  // Honeypot tripped — pretend success
  if (raw.website) {
    return { ok: true, message: "Thank you. We will get back to you shortly." };
  }

  // MVP: log for Hostinger wiring. Replace with email/webhook via env.
  console.info("[enquiry]", {
    ...parsed.data,
    receivedAt: new Date().toISOString(),
  });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
    } catch (error) {
      console.error("[enquiry] webhook failed", error);
      return {
        ok: false,
        message: "Something went wrong sending your enquiry. Please try again.",
      };
    }
  }

  return { ok: true, message: "Thank you. We will get back to you shortly." };
}
