"use server";

import { enquirySchema, toInquiry } from "@/lib/enquiry";
import { apiInternalOrigin } from "@/lib/opportunities";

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

  // Staff read these on the ops app's Enquiries screen. Say so when one is not saved, or it is lost without a trace.
  try {
    const response = await fetch(`${apiInternalOrigin()}/api/v1/public/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toInquiry(parsed.data)),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("[enquiry] not saved, ops API answered", response.status);
      return {
        ok: false,
        message:
          response.status === 400
            ? "Please check your details and try again."
            : "We could not send your enquiry. Please try again in a few minutes.",
      };
    }
  } catch (error) {
    console.error("[enquiry] not saved, ops API unreachable", error);
    return {
      ok: false,
      message: "We could not send your enquiry. Please try again in a few minutes.",
    };
  }

  // Optional extra copy. The enquiry is already saved, so a failure here must not ask the visitor to send it again.
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) console.error("[enquiry] webhook answered", response.status);
    } catch (error) {
      console.error("[enquiry] webhook failed", error);
    }
  }

  return { ok: true, message: "Thank you. We will get back to you shortly." };
}
