"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

interface FormData {
  fullName: string;
  businessName: string;
  workEmail: string;
  phone: string;
  service: string;
  description: string;
  website: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  workEmail?: string;
  description?: string;
  service?: string;
}

const SERVICE_OPTIONS = [
  "Web Development",
  "Custom Software",
  "Automation",
  "AI Integration",
  "Agency Partnership",
];

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    businessName: "",
    workEmail: "",
    phone: "",
    service: SERVICE_OPTIONS[0],
    description: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryId, setInquiryId] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    if (!form.businessName.trim()) {
      next.businessName = "Please enter your business or agency name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.workEmail.trim()) {
      next.workEmail = "Please enter your work email.";
    } else if (!emailPattern.test(form.workEmail.trim())) {
      next.workEmail = "Please enter a valid email address.";
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description =
        "Please share a short summary of your project or bottleneck.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        inquiryId?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error || "Unable to submit your inquiry right now. Please try again."
        );
        return;
      }

      setInquiryId(data.inquiryId || "RECEIVED");
    } catch {
      setSubmitError(
        "Network error while sending your inquiry. Please try again or email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (inquiryId) {
    return (
      <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-8 py-16 text-center shadow-soft-xl dark:border-emerald-800/60 dark:bg-emerald-950/60">
        <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-500" />
        <h2 className="mb-2 font-heading text-2xl font-bold text-slate-900 dark:text-white">
          Inquiry Received
        </h2>
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          Reference: {inquiryId}
        </p>
        <p className="mx-auto mb-6 max-w-md font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Thank you,{" "}
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            {form.fullName}
          </span>
          . Our founders have received your inquiry for{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {form.businessName}
          </span>{" "}
          ({form.service}) and will reply to{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {form.workEmail}
          </span>{" "}
          within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setInquiryId(null);
            setSubmitError(null);
            setForm({
              fullName: "",
              businessName: "",
              workEmail: "",
              phone: "",
              service: SERVICE_OPTIONS[0],
              description: "",
              website: "",
            });
            setErrors({});
          }}
          className="cursor-pointer rounded-[12px] border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-semibold text-slate-800 shadow-soft-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] border border-slate-200 bg-white p-8 shadow-soft-xl sm:p-10 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="mb-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
        Project Discovery Brief
      </h2>
      <p className="mb-8 font-body text-sm text-slate-500 dark:text-slate-400">
        Tell us what you want to build or automate. Direct response within 24
        hours.
      </p>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-2.5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Alex Morgan"
            className={`w-full rounded-[12px] border bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white ${
              errors.fullName
                ? "border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3 w-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Northstar Retail"
            className={`w-full rounded-[12px] border bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white ${
              errors.businessName
                ? "border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {errors.businessName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3 w-3" />
              {errors.businessName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workEmail"
            className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Work Email <span className="text-red-500">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            required
            value={form.workEmail}
            onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
            placeholder="alex@company.com"
            className={`w-full rounded-[12px] border bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white ${
              errors.workEmail
                ? "border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {errors.workEmail && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3 w-3" />
              {errors.workEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Phone / WhatsApp{" "}
            <span className="font-normal normal-case text-slate-400">
              (Optional)
            </span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full rounded-[12px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="service"
          className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
        >
          Service Needed
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full cursor-pointer rounded-[12px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="description"
          className="mb-2 block font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
        >
          Brief Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about the manual process you want to fix or the tool you want to build..."
          className={`w-full rounded-[12px] border bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white ${
            errors.description
              ? "border-red-500"
              : "border-slate-200 dark:border-slate-700"
          }`}
        />
        {errors.description && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle className="h-3 w-3" />
            {errors.description}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-indigo-600 px-7 py-3.5 font-heading text-base font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>
            Send Inquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
