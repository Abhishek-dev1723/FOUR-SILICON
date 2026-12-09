import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ALLOWED_SERVICES = new Set([
  "Web Development",
  "Custom Software",
  "Automation",
  "AI Integration",
  "Agency Partnership",
]);

interface ContactPayload {
  fullName?: unknown;
  businessName?: unknown;
  workEmail?: unknown;
  phone?: unknown;
  service?: unknown;
  description?: unknown;
  website?: unknown; // honeypot
}

interface StoredInquiry {
  id: string;
  fullName: string;
  businessName: string;
  workEmail: string;
  phone: string | null;
  service: string;
  description: string;
  createdAt: string;
}

function asTrimmedString(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

async function saveInquiryLocally(inquiry: StoredInquiry): Promise<boolean> {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(inquiry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    return true;
  } catch {
    // Read-only filesystems (e.g. serverless environments) skip disk storage gracefully.
    return false;
  }
}

async function forwardToResend(inquiry: StoredInquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "FOUR SILICON <onboarding@resend.dev>";

  if (!apiKey || !toEmail) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: inquiry.workEmail,
      subject: `[New Inquiry] ${inquiry.businessName} — ${inquiry.service}`,
      text: [
        `Inquiry ID: ${inquiry.id}`,
        `Name: ${inquiry.fullName}`,
        `Business: ${inquiry.businessName}`,
        `Email: ${inquiry.workEmail}`,
        `Phone/WhatsApp: ${inquiry.phone || "Not provided"}`,
        `Service: ${inquiry.service}`,
        "",
        "Project Description:",
        inquiry.description,
      ].join("\n"),
    }),
  });

  return res.ok;
}

async function forwardToWebhook(inquiry: StoredInquiry): Promise<boolean> {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) return false;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `New FOUR SILICON inquiry (${inquiry.id}) from ${inquiry.fullName} (${inquiry.businessName}) — ${inquiry.service}`,
      inquiry,
    }),
  });

  return res.ok;
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check: quietly succeed for bots without processing
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, inquiryId: "ignored" }, { status: 200 });
  }

  const fullName = asTrimmedString(body.fullName, 120);
  const businessName = asTrimmedString(body.businessName, 160);
  const workEmail = asTrimmedString(body.workEmail, 160);
  const phone = asTrimmedString(body.phone, 40) || null;
  const service = asTrimmedString(body.service, 80);
  const description = asTrimmedString(body.description, 3000);

  const fieldErrors: Record<string, string> = {};

  if (!fullName) {
    fieldErrors.fullName = "Please enter your full name.";
  }
  if (!businessName) {
    fieldErrors.businessName = "Please enter your business or agency name.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!workEmail || !emailPattern.test(workEmail)) {
    fieldErrors.workEmail = "Please enter a valid work email address.";
  }
  if (!ALLOWED_SERVICES.has(service)) {
    fieldErrors.service = "Please select a valid service option.";
  }
  if (description.length < 10) {
    fieldErrors.description =
      "Please share a short summary of your project or bottleneck.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  const inquiry: StoredInquiry = {
    id: `FS-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    fullName,
    businessName,
    workEmail,
    phone,
    service,
    description,
    createdAt: new Date().toISOString(),
  };

  const channels: string[] = [];

  const [savedLocally, sentEmail, sentWebhook] = await Promise.all([
    saveInquiryLocally(inquiry),
    forwardToResend(inquiry).catch(() => false),
    forwardToWebhook(inquiry).catch(() => false),
  ]);

  if (savedLocally) channels.push("local-file");
  if (sentEmail) channels.push("email");
  if (sentWebhook) channels.push("webhook");

  console.info("[FOUR SILICON Inquiry]", {
    id: inquiry.id,
    businessName: inquiry.businessName,
    service: inquiry.service,
    channels,
  });

  return NextResponse.json(
    {
      ok: true,
      inquiryId: inquiry.id,
      channels,
    },
    { status: 201 }
  );
}
