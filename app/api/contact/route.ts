import { EmailConfigurationError, sendEmail } from "@/lib/send-email";

export const runtime = "nodejs";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 40;
const MAX_MESSAGE_LENGTH = 5_000;

const interestLabels: Record<string, string> = {
  "fechas-y-disponibilidad": "Fechas y disponibilidad",
  "programa-ingles": "Programa de inglés",
  actividades: "Actividades y experiencias",
  "alojamiento-y-transporte": "Alojamiento y transporte",
  "seguridad-y-guia": "Seguridad y guía para familias",
  otro: "Otra consulta",
};

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  website: string;
};



function jsonResponse(body: { ok: boolean; error?: string }, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return null;
  }

  const text = value.trim();
  return text.length > maxLength ? null : text;
}

function readOptionalText(value: unknown, maxLength: number) {
  if (value === undefined || value === null) {
    return "";
  }

  return readText(value, maxLength);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}



function validatePayload(value: unknown): ContactPayload | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const payload = value as Record<string, unknown>;
  const name = readText(payload.name, MAX_NAME_LENGTH);
  const email = readText(payload.email, MAX_EMAIL_LENGTH);
  const phone = readOptionalText(payload.phone, MAX_PHONE_LENGTH);
  const interest = readText(payload.interest, 80);
  const message = readText(payload.message, MAX_MESSAGE_LENGTH);
  const website = readOptionalText(payload.website, 200);

  if (
    name === null ||
    email === null ||
    phone === null ||
    interest === null ||
    message === null ||
    website === null
  ) {
    return null;
  }

  const contact: ContactPayload = {
    name,
    email: email.toLowerCase(),
    phone,
    interest,
    message,
    website,
  };

  if (
    contact.name.length < 2 ||
    !/^\S+@\S+\.\S+$/.test(contact.email) ||
    contact.message.length < 10 ||
    !Object.hasOwn(interestLabels, contact.interest)
  ) {
    return null;
  }

  return contact;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  const contact = validatePayload(body);
  if (!contact) {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  // The hidden field is a honeypot for automated submissions. Return the same
  // success response so bots do not learn how the form is protected.
  if (contact.website) {
    return jsonResponse({ ok: true }, 200);
  }



  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || process.env.GMAIL_USER?.trim();

  if (!recipient) {
    console.error("Contact form is not configured: missing recipient environment variables.");
    return jsonResponse({ ok: false, error: "Email service is not configured." }, 503);
  }

  const interest = interestLabels[contact.interest];
  const text = [
    `Nombre: ${contact.name}`,
    `Correo: ${contact.email}`,
    `Teléfono: ${contact.phone || "No informado"}`,
    `Motivo: ${interest}`,
    "",
    contact.message,
  ].join("\n");
  const html = `
    <h2>Nueva consulta desde el sitio</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(contact.name)}</p>
    <p><strong>Correo:</strong> ${escapeHtml(contact.email)}</p>
    <p><strong>Teléfono:</strong> ${escapeHtml(contact.phone || "No informado")}</p>
    <p><strong>Motivo:</strong> ${escapeHtml(interest)}</p>
    <hr>
    <p>${escapeHtml(contact.message).replaceAll("\n", "<br>")}</p>
  `;

  try {
    await sendEmail({
      to: recipient,
      replyTo: contact.email,
      subject: `Consulta desde el sitio · ${contact.name.replaceAll(/[\r\n]/g, " ")}`,
      text,
      html,
    });
  } catch (error) {
    console.error("Gmail delivery failed:", error instanceof Error ? error.message : "Unknown error");
    return jsonResponse(
      { ok: false, error: "Unable to send the message." },
      error instanceof EmailConfigurationError ? 503 : 502,
    );
  }

  return jsonResponse({ ok: true }, 200);
}
