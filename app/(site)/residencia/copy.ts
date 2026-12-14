import type { Language } from "@/components/home/dictionary";

export type ResidenceImage = {
  src: string;
  alt: string;
  orientation?: "landscape" | "portrait";
};

export type ResidencePhoto = ResidenceImage & {
  caption: string;
  text: string;
};

export type ResidenceCopy = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    image: ResidenceImage;
    factsLabel: string;
    facts: { label: string; value: string }[];
    action: string;
  };
  property: {
    heading: string;
    paragraphs: string[];
    image: ResidenceImage;
    cta: { text: string; button: string };
  };
  amenities: {
    heading: string;
    pillars: {
      id: string;
      title: string;
      text: string;
      images: ResidenceImage[];
    }[];
    cta: { text: string; button: string };
  };
  gallery: {
    heading: string;
    lead: string;
    photos: ResidencePhoto[];
  };
  territory: {
    heading: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  cta: {
    heading: string;
    text: string;
    button: string;
  };
};

const en: ResidenceCopy = {
  meta: {
    title: "Residencia Inacayal | Patagonia Summer Camp 2027",
    description:
      "Residencia Inacayal in Villa La Angostura: 26 hectares of native forest, private shore on Lake Nahuel Huapi, rooms with private bathrooms, panoramic dining room and sports courts, 2 km from the town centre.",
  },
  hero: {
    eyebrow: "RESIDENCIA INACAYAL · VILLA LA ANGOSTURA",
    title: "Your base between ancient forests and the shore of Lake Nahuel Huapi",
    lead: "Two kilometres from the centre of Villa La Angostura, 26 hectares of private Patagonian nature become our home for nine days: our own beach on the lake, courts surrounded by trees, and all the space to explore, rest and practise English together.",
    image: {
      src: "/residencia/aerea-lago.webp",
      alt: "Aerial view of Residencia Inacayal among native forest, with Lake Nahuel Huapi and the Patagonian mountains behind",
    },
    factsLabel: "Key details of the residence",
    action: "Request availability",
    facts: [
      { label: "Exclusive grounds", value: "26 hectares of park and native forest" },
      { label: "Direct access", value: "Private shore on Lake Nahuel Huapi" },
      { label: "Location", value: "2 km from the centre of Villa La Angostura" },
      { label: "Facilities", value: "Rooms with private bathroom, panoramic dining room and courts" },
    ],
  },
  property: {
    heading: "A property where nature is not looked at from afar: it is lived in",
    paragraphs: [
      "Wake up to the fresh air of the mountains, have breakfast looking at the gardens and walk straight out to the forest or to the shore of the lake. Residencia Inacayal sits inside Nahuel Huapi National Park and offers a safe, contained setting, open to everyday adventure.",
      "We do not depend on constant transfers to connect with Patagonia: the trails, the sports areas and the beach are part of the same place where we live together every day.",
    ],
    image: {
      src: "/residencia/aerea-residencia.webp",
      alt: "Aerial view of the Residencia Inacayal grounds: the modules, the park and the native forest around them",
    },
    cta: {
      text: "The residence is the base of the camp. A full day there is English sessions, time outdoors, the lake and the local territory.",
      button: "See a full day",
    },
  },
  amenities: {
    heading: "Comfort and infrastructure",
    cta: {
      text: "The dates are fixed: from 4 to 12 December 2027. Write to us to ask about availability.",
      button: "Request availability",
    },
    pillars: [
      {
        id: "rooms",
        title: "Real rest after every day",
        text: "Bright rooms with four beds each, private bathroom and a hall with large windows onto the gardens. Built for sleeping well, sharing with the others and recharging for the next day.",
        images: [
          {
            src: "/residencia/habitacion.webp",
            alt: "A room at Residencia Inacayal with four beds in two bunk beds, a hallway and morning light",
          },
        ],
      },
      {
        id: "dining",
        title: "The meeting point of every day",
        text: "A wide dining room in wood with large windows, where we share the four meals of the day with full board. Home-made, generous menu adapted to life outdoors, with bread, fruit, hot dishes and Patagonian trout from the property's own hatchery, plus packed lunches for the excursion days.",
        images: [
          {
            src: "/residencia/comedor-2.webp",
            alt: "The panoramic wooden dining room at Residencia Inacayal, with long tables and windows onto the garden",
          },
          {
            src: "/residencia/comedor.webp",
            alt: "Inside the dining room at Residencia Inacayal: wooden beams, set tables and tall windows onto the forest",
            orientation: "portrait",
          },
        ],
      },
      {
        id: "sports",
        title: "Sport and games surrounded by forest",
        text: "A grass football pitch, a tennis court and wide green clearings for group activities, English workshops outdoors and afternoons of play without screens.",
        images: [
          {
            src: "/residencia/cancha-futbol.webp",
            alt: "The grass football pitch at Residencia Inacayal, surrounded by cypresses and lenga trees",
          },
          {
            src: "/residencia/aerea-tenis.webp",
            alt: "Aerial view of the tennis court at Residencia Inacayal with Lake Nahuel Huapi and the mountains behind",
          },
        ],
      },
    ],
  },
  gallery: {
    heading: "The residence, the forest and the lake",
    lead: "The ground we live on, the water in front of it and the forest that holds it all.",
    photos: [
      {
        src: "/residencia/lago.webp",
        alt: "Lake Nahuel Huapi seen from the Patagonian shore, with wooded islands and the snow-capped mountains behind",
        caption: "The shore of Lake Nahuel Huapi",
        text: "Direct access to the lake for water activities, walks along the shore and sunsets facing the mountains.",
      },
      {
        src: "/residencia/ala-izquierda.webp",
        alt: "The left wing of Residencia Inacayal with its dark roof, set among lenga trees and cypresses",
        caption: "Patagonian architecture",
        text: "Stone and wood modules integrated into the park.",
      },
      {
        src: "/residencia/techos.webp",
        alt: "The roofs of the residence seen from the air, surrounded by native forest",
        caption: "Total immersion",
        text: "The facilities surrounded by lenga trees, cypresses and native forest.",
      },
      {
        src: "/residencia/aerea-ala-derecha.webp",
        alt: "Aerial view of the right wing of Residencia Inacayal and the lenga park that surrounds it",
        caption: "Gardens and open clearings",
        text: "A safe space to move around and share time outdoors.",
      },
      {
        src: "/residencia/aerea-tenis.webp",
        alt: "Aerial view of the sports area at Residencia Inacayal with Lake Nahuel Huapi in the background",
        caption: "From the forest to the lake",
        text: "Aerial view of the sports area with Lake Nahuel Huapi behind.",
      },
    ],
  },
  territory: {
    heading: "Beyond the park: getting to know Villa La Angostura",
    lead: "Getting to know a place changes the way it is cared for. From our base we go out to explore the territory with the people who live in it.",
    items: [
      {
        title: "Nature to look at and walk",
        text: "Trails in the National Park, viewpoints and the shores of Lake Nahuel Huapi to observe, walk and learn vocabulary in a real context.",
      },
      {
        title: "Encounters with the local community",
        text: "Visits to local producers and local figures, to hear their stories, get to know their trades and understand Patagonian identity.",
      },
      {
        title: "Living together leaves a mark",
        text: "Nine days of campfires, long tables, games and shared challenges in a setting where speaking English comes up naturally.",
      },
    ],
  },
  cta: {
    heading: "From 4 to 12 December 2027, this place is ours",
    text: "Get to know how we organise every day between English workshops, outings to the lake and activities on the property.",
    button: "Know the programme",
  },
};

const es: ResidenceCopy = {
  meta: {
    title: "Residencia Inacayal | Patagonia Summer Camp 2027",
    description:
      "Residencia Inacayal en Villa La Angostura: 26 hectáreas de bosque nativo, costa privada sobre el lago Nahuel Huapi, habitaciones con baño privado, comedor panorámico y canchas, a 2 km del centro.",
  },
  hero: {
    eyebrow: "RESIDENCIA INACAYAL · VILLA LA ANGOSTURA",
    title: "Tu base entre bosques centenarios y la costa del Nahuel Huapi",
    lead: "A solo 2 km del centro de Villa La Angostura, 26 hectáreas privadas de naturaleza patagónica se convierten en nuestro hogar durante nueve días: playa propia sobre el lago, canchas rodeadas de árboles y todo el espacio para explorar, descansar y practicar inglés en comunidad.",
    image: {
      src: "/residencia/aerea-lago.webp",
      alt: "Vista aérea de la Residencia Inacayal entre el bosque nativo, con el lago Nahuel Huapi y la cordillera patagónica al fondo",
    },
    factsLabel: "Datos clave de la residencia",
    action: "Consultar disponibilidad",
    facts: [
      { label: "Predio exclusivo", value: "26 hectáreas de parque y bosque nativo" },
      { label: "Acceso directo", value: "Costa privada sobre el Lago Nahuel Huapi" },
      { label: "Ubicación", value: "A 2 km del centro de Villa La Angostura" },
      { label: "Infraestructura", value: "Habitaciones con baño privado, comedor panorámico y canchas" },
    ],
  },
  property: {
    heading: "Un predio donde la naturaleza no se mira de lejos: se habita",
    paragraphs: [
      "Despertar con el aire fresco de la cordillera, desayunar mirando los jardines y salir caminando directo hacia el bosque o la orilla del lago. La Residencia Inacayal funciona dentro del Parque Nacional Nahuel Huapi y ofrece un entorno seguro, contenido y abierto a la aventura cotidiana.",
      "No dependemos de traslados constantes para conectar con la Patagonia: los senderos, las áreas deportivas y la playa forman parte del mismo lugar donde convivimos cada día.",
    ],
    image: {
      src: "/residencia/aerea-residencia.webp",
      alt: "Vista aérea del predio de la Residencia Inacayal: los módulos, el parque y el bosque nativo que los rodea",
    },
    cta: {
      text: "La residencia es la base del campamento. Un día completo ahí es inglés, tiempo al aire libre, el lago y el territorio local.",
      button: "Ver un día completo",
    },
  },
  amenities: {
    heading: "Comodidades e infraestructura",
    cta: {
      text: "Las fechas son fijas: del 4 al 12 de diciembre de 2027. Escribinos para consultar disponibilidad.",
      button: "Consultar disponibilidad",
    },
    pillars: [
      {
        id: "rooms",
        title: "Descanso real después de cada jornada",
        text: "Habitaciones luminosas en base cuádruple con baño privado y antesala con ventanales hacia los jardines. Pensadas para descansar bien, compartir con compañeros y recargar energías para el día siguiente.",
        images: [
          {
            src: "/residencia/habitacion.webp",
            alt: "Habitación de la Residencia Inacayal con cuatro camas en base cuádruple, antesala y luz de la mañana",
          },
        ],
      },
      {
        id: "dining",
        title: "El punto de encuentro de cada día",
        text: "Un comedor amplio de madera y grandes ventanales donde compartimos las cuatro comidas diarias con pensión completa. Menú casero, abundante y adaptado a la actividad al aire libre —con panificados, frutas, platos calientes y trucha patagónica del propio criadero del predio—, además de viandas preparadas para los días de excursión.",
        images: [
          {
            src: "/residencia/comedor-2.webp",
            alt: "Comedor panorámico de madera de la Residencia Inacayal con mesas largas y ventanales hacia el jardín",
          },
          {
            src: "/residencia/comedor.webp",
            alt: "Interior del comedor de la Residencia Inacayal: vigas de madera, mesas con manteles y ventanales al bosque",
            orientation: "portrait",
          },
        ],
      },
      {
        id: "sports",
        title: "Deporte y juegos rodeados de bosque",
        text: "Cancha de fútbol de césped, cancha de tenis y amplios claros verdes para actividades grupales, talleres en inglés al aire libre y tardes de juego sin pantallas.",
        images: [
          {
            src: "/residencia/cancha-futbol.webp",
            alt: "Cancha de fútbol de césped de la Residencia Inacayal rodeada de cipreses y coihues",
          },
          {
            src: "/residencia/aerea-tenis.webp",
            alt: "Vista aérea de la cancha de tenis de la Residencia Inacayal con el lago Nahuel Huapi y la cordillera al fondo",
          },
        ],
      },
    ],
  },
  gallery: {
    heading: "La residencia, el bosque y el lago",
    lead: "El suelo en el que vivimos, el agua que tenemos enfrente y el bosque que lo sostiene todo.",
    photos: [
      {
        src: "/residencia/lago.webp",
        alt: "Vista del lago Nahuel Huapi desde la ribera patagónica, con islas de bosque y las montañas nevadas al fondo",
        caption: "Costa del Nahuel Huapi",
        text: "Acceso directo al lago para actividades náuticas, caminatas por la orilla y atardeceres frente a la cordillera.",
      },
      {
        src: "/residencia/ala-izquierda.webp",
        alt: "El ala izquierda de la Residencia Inacayal con su techo de chapa, entre coihues y cipreses",
        caption: "Arquitectura patagónica",
        text: "Módulos de piedra y madera integrados al parque.",
      },
      {
        src: "/residencia/techos.webp",
        alt: "Techos de la residencia vistos desde el aire, rodeados de bosque nativo",
        caption: "Inmersión total",
        text: "Las instalaciones rodeadas de coihues, cipreses y bosque nativo.",
      },
      {
        src: "/residencia/aerea-ala-derecha.webp",
        alt: "Vista aérea del ala derecha de la Residencia Inacayal y del parque de coihues que la rodea",
        caption: "Jardines y claros abiertos",
        text: "Espacio seguro para moverse y compartir al aire libre.",
      },
      {
        src: "/residencia/aerea-tenis.webp",
        alt: "Vista aérea del sector deportivo de la Residencia Inacayal con el lago Nahuel Huapi de fondo",
        caption: "Del bosque al lago",
        text: "Vista aérea del sector deportivo con el Nahuel Huapi de fondo.",
      },
    ],
  },
  territory: {
    heading: "Más allá del parque: descubrir Villa La Angostura",
    lead: "Conocer un lugar transforma la manera de cuidarlo. Desde nuestra base salimos a explorar el territorio junto a quienes lo habitan.",
    items: [
      {
        title: "Naturaleza para mirar y recorrer",
        text: "Senderos del Parque Nacional, miradores y costas del Nahuel Huapi para observar, caminar y aprender vocabulario en contexto real.",
      },
      {
        title: "Encuentros con la comunidad local",
        text: "Visitas a productores y referentes de la zona para escuchar sus historias, conocer sus oficios y entender la identidad patagónica.",
      },
      {
        title: "Convivencia que deja huella",
        text: "Nueve días de fogones, sobremesas, juegos y desafíos compartidos en un entorno donde hablar inglés surge de forma natural.",
      },
    ],
  },
  cta: {
    heading: "Del 4 al 12 de diciembre de 2027, este lugar es nuestro",
    text: "Conocé cómo organizamos cada jornada entre talleres de inglés, salidas al lago y actividades en el predio.",
    button: "Conocer el programa",
  },
};

export const residenciaCopy: Record<Language, ResidenceCopy> = { en, es };
