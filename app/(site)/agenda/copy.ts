import type { Language } from "@/components/home/dictionary";
import type { AgendaFormCopy, AgendaPhoto, SlotsCopy } from "@/components/forms/video-call-types";

export type { AgendaFormCopy, AgendaPhoto } from "@/components/forms/video-call-types";

export type AgendaCancelCopy = {
  title: string;
  lead: string;
  detailsTitle: string;
  nameLabel: string;
  emailLabel: string;
  dateLabel: string;
  timeLabel: string;
  timezoneNote: string;
  cancelCta: string;
  cancellingCta: string;
  backToAgenda: string;
  states: {
    active: { title: string; text: string };
    cancelled: { title: string; text: string };
    alreadyCancelled: { title: string; text: string };
    expired: { title: string; text: string };
    invalid: { title: string; text: string };
    error: { title: string; text: string };
  };
};

export type AgendaCopy = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    titleLines: string[];
    lead: string;
    facts: { value: string; note: string }[];
    primaryCta: string;
    secondaryCta: string;
    image: { src: string; alt: string };
  };
  slots: SlotsCopy & {
    headingLines: string[];
    lead: string;
  };
  form: AgendaFormCopy;
  cancel: AgendaCancelCopy;
  call: {
    headingLines: string[];
    lead: string;
    items: { title: string; text: string }[];
    photos: AgendaPhoto[];
  };
  faq: {
    headingLines: string[];
    lead: string;
    items: { question: string; answer: string }[];
  };
  closing: {
    headingLines: string[];
    text: string;
    button: string;
    link: string;
  };
};

const en: AgendaCopy = {
  meta: {
    title: "Book your video call | Patagonia Summer Camp 2027",
    description:
      "Book a 45-minute video call with the Patagonia Summer Camp team: programme, residence, daily life and every question you have.",
  },
  hero: {
    titleLines: ["Book your video call"],
    lead: "Forty-five minutes with the camp team to settle, live, everything you want to know about the programme, the residence and life in the Patagonia.",
    facts: [
      { value: "45 minutes", note: "A short, concrete call." },
      { value: "UTC−3", note: "Every slot is Argentina time." },
      { value: "English or Spanish", note: "You choose the language of the call." },
    ],
    primaryCta: "Choose your slot",
    secondaryCta: "See the programme",
    image: {
      src: "/residencia/lago.webp",
      alt: "Aerial view of Lake Nahuel Huapi, the forested shoreline and the Patagonian mountains",
    },
  },
  slots: {
    headingLines: ["Pick a day", "and time"],
    lead: "Every slot lasts 45 minutes, Monday to Friday, between 17:00 and 22:15. Once you pick one, the team sends the call link by email.",
    dayLabel: "Day",
    timeLabel: "Time",
    timezoneNote: "Argentina time (UTC−3)",
    empty: "You have not picked a slot yet.",
    chosen: "Your slot: {day} at {time}.",
    continueCta: "Continue with your details",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    available: "Available",
    reserved: "Reserved",
    loading: "Checking calendar availability…",
    unavailable: "Calendar availability is temporarily unavailable. Please try again later.",
  },
  form: {
    fields: {
      name: "Name",
      namePlaceholder: "Who are we talking to?",
      email: "Email",
      emailPlaceholder: "you@email.com",
      phone: "Phone",
      phoneOptional: "Optional",
      topic: "What do you want to talk about?",
      topicOptions: [
        "The programme and the English",
        "The residence and accommodation",
        "Safety and supervision",
        "Costs and enrolment",
        "Something else",
      ],
      language: "Language of the call",
      languageOptions: ["Spanish", "English"],
      message: "Anything else we should know?",
      messagePlaceholder: "Optional. Tell us what you want to cover in the call.",
    },
    errors: {
      name: "Tell us your name.",
      email: "Check the email address.",
      topic: "Pick a topic.",
      slot: "Pick a day and time before sending.",
      slotUnavailable: "That slot was just booked. Please choose another time.",
    },
    submit: {
      button: "Request the slot",
      sending: "Checking the calendar…",
      note: "The slot is reserved in Google Calendar.",
      error: "We could not reserve the slot. Please try again.",
    },
    success: {
      title: "Slot booked",
      text: "Your request is now in Google Calendar.",
      summaryLabel: "Request summary",
      meetingLinkLabel: "Video call link",
      emailConfirmation:
        "We sent the booking details by email. The team will send the call link separately, and you can cancel the slot from that email.",
      emailWarning:
        "The booking was created, but we could not send the confirmation email. Please email patagoniacamp2027@gmail.com.",
      again: "Pick another slot",
    },
  },
  cancel: {
    title: "Cancel your video call",
    lead: "This is the booking we sent to your inbox. Check the details and cancel it if you need to.",
    detailsTitle: "Booking details",
    nameLabel: "Name",
    emailLabel: "Email",
    dateLabel: "Date",
    timeLabel: "Time",
    timezoneNote: "Argentina time (UTC−3)",
    cancelCta: "Cancel booking",
    cancellingCta: "Cancelling…",
    backToAgenda: "Book another slot",
    states: {
      active: {
        title: "Ready to cancel",
        text: "Cancelling frees the slot for another family. We will send you a confirmation email.",
      },
      cancelled: {
        title: "Booking cancelled",
        text: "We released the slot and sent you a confirmation email. You can book another one whenever you want.",
      },
      alreadyCancelled: {
        title: "This booking is already cancelled",
        text: "The slot was released before, so there is nothing left to cancel.",
      },
      expired: {
        title: "This link expired",
        text: "Cancellation links work for a month after the call. Write to us and we release the slot for you.",
      },
      invalid: {
        title: "This link is not valid",
        text: "The cancellation link is incomplete or was edited. Write to us and we release the slot for you.",
      },
      error: {
        title: "We could not cancel the booking",
        text: "Something failed on our side and the slot is still reserved. Please try again in a moment.",
      },
    },
  },
  call: {
    headingLines: ["In a single", "call"],
    lead: "It is not a presentation: it is a walk through the camp that answers your questions.",
    items: [
      {
        title: "The programme and the English",
        text: "What the participants do every day and how the English works in practice.",
      },
      {
        title: "The residence",
        text: "Where they sleep, what the house is like and how the daily life runs.",
      },
      {
        title: "Safety and supervision",
        text: "The leaders, the transfers and how every group is coordinated.",
      },
      {
        title: "Costs and enrolment",
        text: "What the stay includes and how the booking works.",
      },
      {
        title: "Everything else",
        text: "The trip, the food, the forest: ask whatever you need.",
      },
    ],
    photos: [
      {
        src: "/sendero.webp",
        alt: "A group on a trail above the lake",
        caption: "Senderismo sobre el lago",
      },
      {
        src: "/camp-media/actividad-nocturna.jpg",
        alt: "Camp activity at night",
        caption: "Actividad nocturna",
      },
      {
        src: "/almuerzo.webp",
        alt: "A group sharing food in a forest clearing by the lake",
        caption: "Almuerzo en el campamento",
      },
      {
        src: "/camp-media/noche-estrellada-cordillera.jpg",
        alt: "Starry night over the mountain range",
        caption: "Noche estrellada sobre la cordillera",
      },
    ],
  },
  faq: {
    headingLines: ["Frequent", "questions"],
    lead: "What families ask before they decide.",
    items: [
      {
        question: "How long is the video call?",
        answer: "Forty-five minutes. If topics are left, we keep going by email.",
      },
      {
        question: "Which language do we speak?",
        answer: "The one you pick when booking. If you prefer another, say it in the message and we will sort it out.",
      },
      {
        question: "How do I receive the link?",
        answer: "The team sends it by email once the slot is confirmed.",
      },
      {
        question: "Is the call recorded?",
        answer: "No. It is a forty-five-minute conversation.",
      },
      {
        question: "What if that time does not work?",
        answer: "You can pick another slot on the sheet above, or write to us through the contact form.",
      },
      {
        question: "What should I have clear beforehand?",
        answer: "The dates (4 to 12 December 2027), the age (13 to 17) and whether the trip is on your own. The rest we see on the call.",
      },
    ],
  },
  closing: {
    headingLines: ["Rather write", "to us?"],
    text: "If writing is easier for you, send us a message through the contact form. We answer in Spanish and English.",
    button: "Write to the camp",
    link: "Read the families questions",
  },
};

const es: AgendaCopy = {
  meta: {
    title: "Agenda tu videollamada | Patagonia Summer Camp 2027",
    description:
      "Pedí una videollamada de 45 minutos con el equipo de Patagonia Summer Camp 2027: programa, residencia, día a día y todas tus preguntas.",
  },
  hero: {
    titleLines: ["Agenda tu videollamada"],
    lead: "Cuarenta y cinco minutos con el equipo del campamento para resolver, en vivo, todo lo que quieras saber del programa, la residencia y la vida en la Patagonia.",
    facts: [
      { value: "45 minutos", note: "Una llamada corta y concreta." },
      { value: "UTC−3", note: "Todos los horarios son de Argentina." },
      { value: "Español o inglés", note: "Elegís el idioma de la llamada." },
    ],
    primaryCta: "Elegí tu turno",
    secondaryCta: "Ver el programa",
    image: {
      src: "/residencia/lago.webp",
      alt: "Vista aérea del lago Nahuel Huapi, la costa boscosa y la cordillera patagónica",
    },
  },
  slots: {
    headingLines: ["Elegí día", "y hora"],
    lead: "Los turnos son de 45 minutos, de lunes a viernes, entre las 17:00 y las 22:15. Cuando elijas uno, el equipo te manda el enlace de la videollamada por email.",
    dayLabel: "Día",
    timeLabel: "Horario",
    timezoneNote: "Horarios de Argentina (UTC−3)",
    empty: "Todavía no elegiste un turno.",
    chosen: "Tu turno: {day} a las {time}.",
    continueCta: "Continuar con tus datos",
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    available: "Disponible",
    reserved: "Reservado",
    loading: "Consultando la disponibilidad…",
    unavailable: "La disponibilidad no se puede consultar en este momento. Probá de nuevo más tarde.",
  },
  form: {
    fields: {
      name: "Nombre",
      namePlaceholder: "¿Con quién hablamos?",
      email: "Email",
      emailPlaceholder: "vos@email.com",
      phone: "Teléfono",
      phoneOptional: "Opcional",
      topic: "¿Sobre qué querés hablar?",
      topicOptions: [
        "El programa y el inglés",
        "La residencia y el alojamiento",
        "La seguridad y el acompañamiento",
        "Los costos y la inscripción",
        "Otra cosa",
      ],
      language: "Idioma de la llamada",
      languageOptions: ["Español", "Inglés"],
      message: "¿Algo más que debamos saber?",
      messagePlaceholder: "Opcional. Contanos qué querés ver en la llamada.",
    },
    errors: {
      name: "Escribí tu nombre.",
      email: "Revisá el email.",
      topic: "Elegí un motivo.",
      slot: "Elegí día y hora antes de enviar.",
      slotUnavailable: "Ese turno acaba de ser reservado. Elegí otro horario.",
    },
    submit: {
      button: "Pedir el turno",
      sending: "Consultando el calendario…",
      note: "El turno quedó reservado en Google Calendar.",
      error: "No pudimos reservar el turno. Probá de nuevo.",
    },
    success: {
      title: "Turno reservado",
      text: "Tu pedido ya está en Google Calendar.",
      summaryLabel: "Resumen del pedido",
      meetingLinkLabel: "Enlace de la videollamada",
      emailConfirmation:
        "Te enviamos los detalles por email. El equipo te enviará el enlace de la videollamada por separado, y podés cancelar el turno desde ese email.",
      emailWarning:
        "La reserva se creó, pero no pudimos enviar el email de confirmación. Escribinos a patagoniacamp2027@gmail.com.",
      again: "Elegir otro turno",
    },
  },
  cancel: {
    title: "Cancelar tu videollamada",
    lead: "Esta es la reserva que te enviamos por email. Revisá los datos y cancelala si la necesitás.",
    detailsTitle: "Datos de la reserva",
    nameLabel: "Nombre",
    emailLabel: "Email",
    dateLabel: "Fecha",
    timeLabel: "Horario",
    timezoneNote: "Horarios de Argentina (UTC−3)",
    cancelCta: "Cancelar la reserva",
    cancellingCta: "Cancelando…",
    backToAgenda: "Pedir otro turno",
    states: {
      active: {
        title: "Todo listo para cancelar",
        text: "Al cancelar, el turno queda disponible para otra familia. Te mandamos un email de confirmación.",
      },
      cancelled: {
        title: "Reserva cancelada",
        text: "Liberamos el turno y te mandamos un email de confirmación. Cuando quieras podés pedir otro.",
      },
      alreadyCancelled: {
        title: "Esta reserva ya estaba cancelada",
        text: "El turno se liberó antes, así que no queda nada por cancelar.",
      },
      expired: {
        title: "Este link venció",
        text: "Los links de cancelación funcionan hasta un mes después de la llamada. Escribinos y te liberamos el turno.",
      },
      invalid: {
        title: "Este link no es válido",
        text: "El link de cancelación está incompleto o fue modificado. Escribinos y te liberamos el turno.",
      },
      error: {
        title: "No pudimos cancelar la reserva",
        text: "Falló algo de nuestro lado y el turno sigue reservado. Probá de nuevo en un momento.",
      },
    },
  },
  call: {
    headingLines: ["En una sola", "llamada"],
    lead: "No es una presentación: es un recorrido por el campamento para responder tus preguntas.",
    items: [
      {
        title: "El programa y el inglés",
        text: "Qué hacen los participantes cada día y cómo se trabaja el inglés en la práctica.",
      },
      {
        title: "La residencia",
        text: "Dónde duermen, cómo es la casa y cómo se vive el día a día.",
      },
      {
        title: "La seguridad y el acompañamiento",
        text: "Los mayores, los traslados y la coordinación de cada grupo.",
      },
      {
        title: "Los costos y la inscripción",
        text: "Qué incluye la estadía y cómo se reserva.",
      },
      {
        title: "Todo lo demás",
        text: "El viaje, la comida, el bosque: preguntá lo que quieras.",
      },
    ],
    photos: [
      {
        src: "/sendero.webp",
        alt: "Un grupo en un sendero sobre el lago",
        caption: "Senderismo sobre el lago",
      },
      {
        src: "/camp-media/actividad-nocturna.jpg",
        alt: "Actividad del campamento de noche",
        caption: "Actividad nocturna",
      },
      {
        src: "/almuerzo.webp",
        alt: "Un grupo compartiendo comida en un claro de bosque junto al lago",
        caption: "Almuerzo en el campamento",
      },
      {
        src: "/camp-media/noche-estrellada-cordillera.jpg",
        alt: "Noche estrellada sobre la cordillera",
        caption: "Noche estrellada sobre la cordillera",
      },
    ],
  },
  faq: {
    headingLines: ["Preguntas", "frecuentes"],
    lead: "Lo que preguntan las familias antes de decidir.",
    items: [
      {
        question: "¿Cuánto dura la videollamada?",
        answer: "Cuarenta y cinco minutos. Si quedan temas, los seguimos por email.",
      },
      {
        question: "¿En qué idioma la hacemos?",
        answer: "En el que elijas al agendar. Si preferís otro, decilo en el mensaje y lo arreglamos.",
      },
      {
        question: "¿Cómo recibo el enlace?",
        answer: "El equipo te lo manda por email al confirmar el turno.",
      },
      {
        question: "¿Se graba la llamada?",
        answer: "No. Es una conversación de cuarenta y cinco minutos.",
      },
      {
        question: "¿Y si ese horario no me sirve?",
        answer: "Podés elegir otro turno en la hoja de arriba o escribirnos por el formulario de contacto.",
      },
      {
        question: "¿Qué debería tener claro antes?",
        answer: "Las fechas (4 al 12 de diciembre de 2027), la edad (13 a 17 años) y si el viaje corre por tu cuenta. El resto lo vemos en la llamada.",
      },
    ],
  },
  closing: {
    headingLines: ["¿Preferís", "escribir?"],
    text: "Si te queda más cómodo, escribinos por el formulario de contacto. Contestamos en español e inglés.",
    button: "Escribir al campamento",
    link: "Ver las preguntas de las familias",
  },
};

export const agendaCopy: Record<Language, AgendaCopy> = { en, es };
