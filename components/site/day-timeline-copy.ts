import type { Language } from "@/components/home/dictionary";

export type DayBlock = {
  time: string;
  period: string;
  title: string;
  description: string;
  src: string;
  alt: string;
};

const en: DayBlock[] = [
  { time: "8:00", period: "First light", title: "Waking up", description: "A calm start: beds, backpacks and a little stretching.", src: "/sendero.webp", alt: "Real camp photograph: the group on a trail above the lake" },
  { time: "8:30", period: "Morning", title: "Breakfast", description: "A full breakfast at the residence.", src: "/residencia/comedor-2.webp", alt: "The residence dining room set with tables and chairs" },
  { time: "9:15", period: "Morning", title: "The daily mission", description: "The day's challenge, explained in English in small groups.", src: "/mision-dia.webp", alt: "Participants working together in small groups beside the lake" },
  { time: "10:00", period: "Morning", title: "Adventure block", description: "Trekking or kayaking on adventure days; sports and arts at the residence on the others.", src: "/kayak-2.webp", alt: "Real camp photograph: a group kayaking on the lake with the mountains behind" },
  { time: "13:30", period: "Midday", title: "Lunch", description: "A picnic on the trail or at the residence.", src: "/almuerzo.webp", alt: "Illustrative photo: a group sharing food in a forest clearing by the lake" },
  { time: "15:00", period: "Afternoon", title: "Free time", description: "An hour of calm, games, reading and calls home.", src: "/tiempo-libre.webp", alt: "Participants relaxing and talking together by the lake" },
  { time: "16:00", period: "Afternoon", title: "English in action", description: "Real challenges: ordering, orienting and working as a team.", src: "/camp-media/productores-locales.webp", alt: "Real camp photograph: a visit to local producers and their craft" },
  { time: "18:00", period: "Afternoon", title: "Showers", description: "A good shower after a full day outdoors.", src: "/residencia/ala-izquierda.webp", alt: "Aerial view of the residence surrounded by native forest" },
  { time: "19:30", period: "Evening", title: "Dinner", description: "Everyone together around the table.", src: "/residencia/comedor-2.webp", alt: "The residence dining room set with tables and chairs" },
  { time: "21:00", period: "Evening", title: "Night activity", description: "Stories and games around the fire, and stargazing when the sky is clear.", src: "/fogata-grupal.webp", alt: "The group sitting together around a campfire at night" },
  { time: "22:30", period: "Night", title: "Lights out", description: "Everyone sleeps after a full day. Sweet dreams!", src: "/camp-media/noche-estrellada-cordillera.jpg", alt: "Illustrative photo: the Milky Way over the mountain range at night" },
];

const es: DayBlock[] = [
  { time: "8:00", period: "Primera luz", title: "Despertar", description: "Un comienzo tranquilo: camas, mochilas y un poco de estiramiento.", src: "/sendero.webp", alt: "Fotografía real del campamento: el grupo en un sendero sobre el lago" },
  { time: "8:30", period: "Mañana", title: "Desayuno", description: "Desayuno completo en la residencia.", src: "/residencia/comedor-2.webp", alt: "El comedor de la residencia preparado con mesas y sillas" },
  { time: "9:15", period: "Mañana", title: "Misión del día", description: "El desafío del día, explicado en inglés en grupos pequeños.", src: "/mision-dia.webp", alt: "Participantes trabajando juntos en pequeños grupos junto al lago" },
  { time: "10:00", period: "Mañana", title: "Bloque de aventura", description: "Trekking o kayak en los días de aventura; deportes y arte en la residencia los demás días.", src: "/kayak-2.webp", alt: "Fotografía real del campamento: grupo en kayaks sobre el lago con montañas de fondo" },
  { time: "13:30", period: "Mediodía", title: "Almuerzo", description: "Picnic en el sendero o en la residencia.", src: "/almuerzo.webp", alt: "Imagen ilustrativa: un grupo compartiendo comida en un claro de bosque junto al lago" },
  { time: "15:00", period: "Tarde", title: "Descanso y tiempo libre", description: "Una hora de calma, juegos, lectura y llamadas a casa.", src: "/tiempo-libre.webp", alt: "Participantes relajándose y conversando juntos junto al lago" },
  { time: "16:00", period: "Tarde", title: "Inglés en acción", description: "Desafíos reales: pedir, orientarse y trabajar en equipo.", src: "/camp-media/productores-locales.webp", alt: "Fotografía real del campamento: visita a productores locales y su oficio" },
  { time: "18:00", period: "Tarde", title: "Duchas", description: "Un buen baño después de un día entero al aire libre.", src: "/residencia/ala-izquierda.webp", alt: "Vista aérea de la residencia rodeada de bosque nativo" },
  { time: "19:30", period: "Noche", title: "Cena", description: "Todos juntos, alrededor de la mesa.", src: "/residencia/comedor-2.webp", alt: "El comedor de la residencia preparado con mesas y sillas" },
  { time: "21:00", period: "Noche", title: "Actividad nocturna", description: "Relatos y juegos alrededor del fuego, y observación de estrellas cuando el cielo acompaña.", src: "/fogata-grupal.webp", alt: "El grupo sentado alrededor de una fogata por la noche" },
  { time: "22:30", period: "Noche", title: "A dormir", description: "Todos a dormir después de un día completo. ¡Dulces sueños!", src: "/camp-media/noche-estrellada-cordillera.jpg", alt: "Imagen ilustrativa: la Vía Láctea sobre la cordillera de noche" },
];

export const dayBlocks: Record<Language, DayBlock[]> = { en, es };

export const dayNote: Record<Language, { label: string; title: string; body: string; credit: string }> = {
  en: {
    label: "Note about the schedule",
    title: "A typical day · The times are approximate",
    body: "Times may vary with the weather, the requirements of each activity and how each day is organised.",
    credit: "Photographs marked as illustrative are editorial references of the camp experience.",
  },
  es: {
    label: "Nota sobre los horarios",
    title: "Un día típico · Los horarios son aproximados",
    body: "Los horarios pueden variar según el clima, los requisitos de cada actividad y la organización de cada día.",
    credit: "Las fotografías señaladas como ilustrativas son referencias editoriales de la experiencia del campamento.",
  },
};
