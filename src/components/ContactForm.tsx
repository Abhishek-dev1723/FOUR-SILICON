"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface FormData {
  fullName: string;
  businessName: string;
  workEmail: string;
  phone: string;
  service: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  workEmail?: string;
  description?: string;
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
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-zinc-950 bg-white p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center bg-[#111214] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-zinc-950">
          Inquiry Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Thank you, <span className="font-semibold text-zinc-950">{form.fullName}</span>.
          Our founders have received your inquiry for{" "}
          <span className="font-semibold text-zinc-950">{form.businessName}</span> (
          {form.service}) and will reply to{" "}
          <span className="font-semibold text-zinc-950">{form.workEmail}</span> within 24
          hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              fullName: "",
              businessName: "",
              workEmail: "",
              phone: "",
              service: SERVICE_OPTIONS[0],
              description: "",
            });
            setErrors({});
          }}
          className="mt-6 rounded-sm border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-50"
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
      className="rounded-sm border border-zinc-200 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
          >
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Alex Morgan"
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none ${
              errors.fullName
                ? "border-rose-400 focus:border-rose-600"
                : "border-zinc-300 focus:border-zinc-950"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
          >
            Business Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Northstar Retail"
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none ${
              errors.businessName
                ? "border-rose-400 focus:border-rose-600"
                : "border-zinc-300 focus:border-zinc-950"
            }`}
          />
          {errors.businessName && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.businessName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workEmail"
            className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
          >
            Work Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            required
            value={form.workEmail}
            onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
            placeholder="alex@company.com"
            className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none ${
              errors.workEmail
                ? "border-rose-400 focus:border-rose-600"
                : "border-zinc-300 focus:border-zinc-950"
            }`}
          />
          {errors.workEmail && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.workEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
          >
            Phone / WhatsApp{" "}
            <span className="font-normal normal-case text-zinc-400">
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
            className="mt-1.5 w-full rounded-sm border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="service"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
        >
          Service Needed
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="mt-1.5 w-full rounded-sm border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="description"
          className="block text-xs font-bold uppercase tracking-wider text-zinc-800"
        >
          Brief Project Description <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about the manual process you want to fix or the tool you want to build..."
          className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-zinc-950 focus:outline-none ${
            errors.description
              ? "border-rose-400 focus:border-rose-600"
              : "border-zinc-300 focus:border-zinc-950"
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-xs font-medium text-rose-600">
            {errors.description}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111214] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 sm:w-auto"
      >
        Send Inquiry
        <Send className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
