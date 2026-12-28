import nodemailer from "nodemailer";

export class EmailConfigurationError extends Error {
  constructor() {
    super("Email service is not configured.");
    this.name = "EmailConfigurationError";
  }
}

type OutgoingEmail = {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
};

export async function sendEmail(message: OutgoingEmail) {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replaceAll(/\s/g, "");
  const fromName = process.env.CONTACT_FROM_NAME?.trim() || "Patagonia Summer Camp 2027";

  if (!gmailUser || !gmailAppPassword) {
    throw new EmailConfigurationError();
  }

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  return transport.sendMail({
    from: `"${fromName.replaceAll('"', "")}" <${gmailUser}>`,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });
}
