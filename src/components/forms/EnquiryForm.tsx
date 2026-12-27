"use client";

import { startTransition, useActionState, useEffect, useMemo, useRef, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";

const initial: EnquiryState = { ok: false, message: "" };

const fieldClass =
  "mt-1 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-base text-ink";

export function EnquiryForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const form = useRef<HTMLFormElement>(null);

  // React empties a form after its action runs, even when the answer is an error. Sending it from here keeps what the
  // visitor typed, so they can correct it or try again; it is cleared once the enquiry is saved.
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  useEffect(() => {
    if (state.ok) form.current?.reset();
  }, [state]);

  const defaultType = useMemo(() => {
    const type = params.get("type");
    if (type === "institution" || type === "student" || type === "expert" || type === "corporate") {
      return type;
    }
    return "institution";
  }, [params]);

  const defaultProgram = useMemo(() => {
    const program = params.get("program");
    if (program === "iip" || program === "crp" || program === "ai") return program;
    return "unsure";
  }, [params]);

  return (
    <form ref={form} action={action} onSubmit={send} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Full name <span className="text-danger">*</span>
          </label>
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
          {state.fieldErrors?.name ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {state.fieldErrors.name[0]}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email <span className="text-danger">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
          {state.fieldErrors?.email ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {state.fieldErrors.email[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="mobile" className="text-sm font-semibold">
            Mobile
          </label>
          <input id="mobile" name="mobile" type="tel" autoComplete="tel" className={fieldClass} />
          {state.fieldErrors?.mobile ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {state.fieldErrors.mobile[0]}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="enquiryType" className="text-sm font-semibold">
            Enquiry type <span className="text-danger">*</span>
          </label>
          <select id="enquiryType" name="enquiryType" required defaultValue={defaultType} className={fieldClass}>
            <option value="institution">Institution</option>
            <option value="student">Student</option>
            <option value="expert">Industry expert</option>
            <option value="corporate">Corporate</option>
            <option value="other">Other</option>
          </select>
          {state.fieldErrors?.enquiryType ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {state.fieldErrors.enquiryType[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organisation" className="text-sm font-semibold">
            Institution / company
          </label>
          <input id="organisation" name="organisation" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="designation" className="text-sm font-semibold">
            Designation
          </label>
          <input id="designation" name="designation" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="program" className="text-sm font-semibold">
          Interested program
        </label>
        <select id="program" name="program" defaultValue={defaultProgram} className={fieldClass}>
          <option value="unsure">Not sure yet</option>
          <option value="iip">Industry Inspiration Program</option>
          <option value="crp">Corporate Readiness Program</option>
          <option value="ai">AI Training for Placements</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" rows={4} className={fieldClass} />
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4" />
        <label htmlFor="consent" className="text-sm text-ink-muted">
          I agree to be contacted about my enquiry. Seminarroom will use these details only to respond.{" "}
          <span className="text-danger">*</span>
        </label>
      </div>
      {state.fieldErrors?.consent ? (
        <p className="text-sm text-danger" role="alert">
          {state.fieldErrors.consent[0]}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-700 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-brand-900 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>

      {state.message ? (
        <p
          className={`text-sm ${state.ok ? "text-success" : "text-danger"}`}
          role="status"
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
