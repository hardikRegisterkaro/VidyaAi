import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/** Nodemailer needs Node APIs, so this handler cannot run on the edge. */
export const runtime = "nodejs";

interface Payload {
  tab: "support" | "vendor";
  name: string;
  company: string;
  email: string;
  message: string;
  /** Support only. */
  topic?: string;
  /** Vendor only. */
  product?: string;
  companySize?: string;
  productCategory?: string;
  website?: string;
  integrations?: string[];
}

const filled = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]!,
  );

function buildRows(payload: Payload): [string, string][] {
  const rows: [string, string][] = [
    ["Enquiry", payload.tab === "vendor" ? "Vendor application" : "Support"],
    ["Name", payload.name],
    ["Company", payload.company],
    ["Email", payload.email],
  ];

  if (payload.tab === "support") {
    if (filled(payload.topic)) rows.push(["Topic", payload.topic]);
  } else {
    if (filled(payload.product)) rows.push(["Product", payload.product]);
    if (filled(payload.companySize)) {
      rows.push(["Company size", payload.companySize]);
    }
    if (filled(payload.productCategory)) {
      rows.push(["Category", payload.productCategory]);
    }
    if (filled(payload.website)) rows.push(["Website", payload.website]);
    if (payload.integrations?.length) {
      rows.push(["Integrations", payload.integrations.join(", ")]);
    }
  }

  rows.push(["Message", payload.message || "—"]);
  return rows;
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as Payload | null;

  if (!payload || !filled(payload.name) || !filled(payload.company)) {
    return NextResponse.json(
      { ok: false, error: "Name and company are required." },
      { status: 400 },
    );
  }
  if (
    !filled(payload.email) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)
  ) {
    return NextResponse.json(
      { ok: false, error: "A valid work email is required." },
      { status: 400 },
    );
  }
  if (payload.tab === "support" && !filled(payload.message)) {
    return NextResponse.json(
      { ok: false, error: "A message is required." },
      { status: 400 },
    );
  }

  const rows = buildRows(payload);
  const subject =
    payload.tab === "vendor"
      ? `Vendor application — ${payload.company}`
      : `Support enquiry — ${payload.company}`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="border:1px solid #e8e0d5;background:#faf7f2;font-weight:700">${escapeHtml(k)}</td><td style="border:1px solid #e8e0d5">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
  )
  .join("\n")}
</table>`;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } =
    process.env;
  const to = CONTACT_TO ?? SMTP_USER;

  // Without SMTP credentials the submission is still logged so local testing
  // shows the exact payload, but we never pretend the mail was delivered.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to) {
    console.warn(
      "[contact] SMTP is not configured — submission not delivered:\n" + text,
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured on the server. The submission was logged but not sent.",
      },
      { status: 503 },
    );
  }

  try {
    const port = Number(SMTP_PORT ?? 587);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transport.sendMail({
      from: `"VIDYA AI BANK" <${process.env.CONTACT_FROM ?? SMTP_USER}>`,
      to,
      // Replying in the inbox goes straight back to the person who submitted.
      replyTo: `"${payload.name}" <${payload.email}>`,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] send failed", error);
    return NextResponse.json(
      { ok: false, error: "Could not send the message. Please try again." },
      { status: 502 },
    );
  }
}
