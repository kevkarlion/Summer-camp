export type BookingEmailDetails = {
  name: string;
  email: string;
  date: string;
  time: string;
  topic: string;
  language: string;
  message: string;
};

export type BookingEmail = {
  subject: string;
  text: string;
  html: string;
};

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/**
 * The confirmation email carries the video call link when the calendar gives us
 * one, and the cancellation link whenever the booking could be signed.
 */
export function buildBookingConfirmationEmail(
  booking: BookingEmailDetails,
  options: { meetingLink?: string; cancelUrl?: string | null },
): BookingEmail {
  const { meetingLink, cancelUrl } = options;
  const linkLine = meetingLink
    ? `Enlace de la videollamada: ${meetingLink}`
    : "El equipo te enviará el enlace de la videollamada por separado.";

  const text = [
    `Hola ${booking.name},`,
    "",
    "Tu pedido de videollamada quedó registrado.",
    `Fecha: ${booking.date}`,
    `Hora: ${booking.time} (Argentina, UTC−3)`,
    `Motivo: ${booking.topic}`,
    `Idioma: ${booking.language}`,
    ...(booking.message ? ["", `Mensaje: ${booking.message}`] : []),
    "",
    linkLine,
    ...(cancelUrl ? ["", "¿Necesitás cancelarlo? Podés hacerlo desde este link:", cancelUrl] : []),
  ].join("\n");

  const html = `
    <h2>Tu videollamada quedó registrada</h2>
    <p>Hola ${escapeHtml(booking.name)},</p>
    <p><strong>Fecha:</strong> ${escapeHtml(booking.date)}<br>
    <strong>Hora:</strong> ${escapeHtml(booking.time)} (Argentina, UTC−3)<br>
    <strong>Motivo:</strong> ${escapeHtml(booking.topic)}<br>
    <strong>Idioma:</strong> ${escapeHtml(booking.language)}</p>
    ${booking.message ? `<p>${escapeHtml(booking.message).replaceAll("\n", "<br>")}</p>` : ""}
    <p>${meetingLink ? `<a href="${escapeHtml(meetingLink)}">Entrar a la videollamada</a>` : "El equipo te enviará el enlace de la videollamada por separado."}</p>
    ${
      cancelUrl
        ? `<p>¿Necesitás cancelarlo? <a href="${escapeHtml(cancelUrl)}">Cancelar la videollamada</a></p>`
        : ""
    }
  `;

  return {
    subject: `Videollamada reservada · ${booking.date} ${booking.time}`,
    text,
    html,
  };
}

export function buildBookingCancellationEmail(
  booking: Pick<BookingEmailDetails, "name" | "date" | "time">,
  options: { agendaUrl: string },
): BookingEmail {
  const { agendaUrl } = options;
  const text = [
    `Hola ${booking.name},`,
    "",
    "Tu videollamada quedó cancelada.",
    `Fecha: ${booking.date}`,
    `Hora: ${booking.time} (Argentina, UTC−3)`,
    "",
    `Ese horario vuelve a estar disponible. Si querés agendar otra videollamada, entrá a ${agendaUrl}`,
  ].join("\n");
  const html = `
    <h2>Tu videollamada quedó cancelada</h2>
    <p>Hola ${escapeHtml(booking.name)},</p>
    <p><strong>Fecha:</strong> ${escapeHtml(booking.date)}<br>
    <strong>Hora:</strong> ${escapeHtml(booking.time)} (Argentina, UTC−3)</p>
    <p>Ese horario vuelve a estar disponible. Si querés agendar otra videollamada, entrá a
    <a href="${escapeHtml(agendaUrl)}">la agenda del campamento</a>.</p>
  `;

  return {
    subject: `Videollamada cancelada · ${booking.date} ${booking.time}`,
    text,
    html,
  };
}
