import type { Language } from "@/components/home/dictionary";

export type NosotrosCopy = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    titleLines: string[];
    lead: string;
    image: { src: string; alt: string };
  };
  biography: {
    heading: string;
    paragraphs: string[];
  };
  camp: {
    heading: string;
    paragraphs: string[];
    cta: string;
  };
};

const en: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "Hernán Paulitti and the origin of Patagonia Summer Camp: English in Escobar and Bologna, study trips to Ireland and England, Lapland at -35 °C and El Chaltén.",
  },
  hero: {
    titleLines: ["About", "Hernán"],
    lead: "Hi, I am Hernán Paulitti, founder of Patagonia Summer Camp, and I am glad you are here.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Portrait of Hernán Paulitti, founder of Patagonia Summer Camp",
    },
  },
  biography: {
    heading: "Hernán's path",
    paragraphs: [
      "In 2011, Hernán studied English at the Instituto de Formación Docente y Técnica N° 55 in Escobar, Buenos Aires. He then taught English in Argentina for many years.",
      "Later, he moved to Bologna, Italy, where he studied Italian at Academya Lingue and worked with Italian design and technology companies, teaching English to architects, designers, operators and other professionals.",
      "Throughout his journey, he also organised English learning trips for adults and teenagers to Ireland and England, and worked as a teacher and activity leader at summer camps in northern Italy.",
      "Since then, he has continued developing education and tourism projects in Italy, accompanying adolescents and adults on study trips to Ireland and England. These experiences allow him to combine language teaching with travel, cultural exchange and the discovery of new environments.",
      "His path also led him to Lapland, Finland, where he collaborates with local tourism companies. There he guides visitors from around the world through northern lights experiences and accompanies husky activities through snowy forests, even at temperatures of -35 °C.",
      "He also works alongside resorts and companies in Finland's tourism sector, closely familiarising himself with international standards of hospitality, attention to detail and service organisation. His experience in the Nordic environment has also shaped his approach to safety: through planning, prevention, responsibility and a special attention to people's wellbeing.",
    ],
  },
  camp: {
    heading: "The story behind Patagonia Summer Camp",
    cta: "Request availability",
    paragraphs: [
      "In 2015, after spending a week camping in the mountains of El Chaltén, he promised to return to Patagonia and share an experience that would enable others to explore new worlds through language, nature and meeting other cultures.",
      "This is how Patagonia Summer Camp “Explore Beyond” was born: from the union of his journey through education, travel and tourism, and the desire to create meaningful experiences for new generations.",
      "Today the camp is a nine-day residential experience, from 4 to 12 December 2027, for teenagers aged 13 to 17. The residence sits 2 km from the centre of Villa La Angostura, with 26 hectares of native forest and private shore on Lake Nahuel Huapi.",
      "English is learned by doing: short, participatory sessions in the morning, and the language present in the activities, in the conversations and in daily life. Hiking, kayaking, living together and meeting local producers are the situations where English stops feeling like a class.",
      "That care comes from the same place: years of working with families, organising trips and leading camps taught him that safety is not a manual but a way of organising every day with planning, prevention and responsibility. It is what lets a group of teenagers explore the Patagonia with freedom.",
    ],
  },
};

const es: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "Hernán Paulitti y el origen de Patagonia Summer Camp: inglés en Escobar y Bolonia, viajes de estudio a Irlanda e Inglaterra, Laponia a -35 °C y El Chaltén.",
  },
  hero: {
    titleLines: ["Sobre", "Hernán"],
    lead: "Hola, soy Hernán Paulitti, fundador de Patagonia Summer Camp, y me alegra que estés acá.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Retrato de Hernán Paulitti, fundador de Patagonia Summer Camp",
    },
  },
  biography: {
    heading: "El camino de Hernán",
    paragraphs: [
      "En 2011, Hernán estudió inglés en el Instituto de Formación Docente y Técnica N° 55 de Escobar, Buenos Aires. Después enseñó inglés en Argentina durante muchos años.",
      "Más adelante, se mudó a Bolonia, Italia, donde estudió italiano en Academya Lingue y trabajó con empresas italianas de diseño y tecnología, enseñando inglés a arquitectos, diseñadores, operadores y otros profesionales.",
      "A lo largo de su recorrido, también organizó viajes de aprendizaje de inglés para adultos y adolescentes a Irlanda e Inglaterra, y trabajó como profesor y responsable de actividades en campamentos de verano en el norte de Italia.",
      "Desde entonces, continúa desarrollando proyectos de educación y turismo en Italia, acompañando a adolescentes y adultos en viajes de estudio a Irlanda e Inglaterra. Estas experiencias le permiten combinar la enseñanza de idiomas con los viajes, el intercambio cultural y el descubrimiento de nuevos entornos.",
      "Su camino también lo llevó hasta Laponia, Finlandia, donde colabora con empresas de turismo locales. Allí guía a visitantes de todo el mundo en experiencias para descubrir las auroras boreales y acompaña actividades con huskies a través de bosques nevados, incluso a temperaturas de -35 °C.",
      "También trabaja junto a resorts y empresas del sector turístico en Finlandia, conociendo de cerca estándares internacionales de hospitalidad, atención al detalle y organización de servicios turísticos. Su experiencia en el entorno nórdico ha influido además en su manera de entender la seguridad: a través de la planificación, la prevención, la responsabilidad y una atención especial al bienestar de las personas.",
    ],
  },
  camp: {
    heading: "La historia detrás de Patagonia Summer Camp",
    cta: "Consultar disponibilidad",
    paragraphs: [
      "En 2015, después de pasar una semana acampando en las montañas de El Chaltén, se prometió volver a la Patagonia y compartir una experiencia que permitiera a otros explorar nuevos mundos a través del idioma, la naturaleza y el encuentro con otras culturas.",
      "Así nace Patagonia Summer Camp “Explore Beyond”: de la unión entre su recorrido por la educación, los viajes y el turismo, y el deseo de crear experiencias significativas para las nuevas generaciones.",
      "Hoy el campamento es una experiencia residencial de nueve días, del 4 al 12 de diciembre de 2027, para adolescentes de 13 a 17 años. La residencia está a 2 km del centro de Villa La Angostura, con 26 hectáreas de bosque nativo y costa privada sobre el lago Nahuel Huapi.",
      "El inglés se aprende haciendo: sesiones breves y participativas por la mañana, y el idioma presente en las actividades, en las conversaciones y en la vida compartida. El senderismo, el kayak, la convivencia y el encuentro con productores locales son las situaciones donde el inglés deja de sentirse como una clase.",
      "Ese cuidado tiene el mismo origen: años de trabajo con familias, de organizar viajes y de conducir campamentos le enseñaron que la seguridad no es un manual, sino una manera de organizar cada día con planificación, prevención y responsabilidad. Es lo que permite que un grupo de adolescentes explore la Patagonia con libertad.",
    ],
  },
};

export const nosotrosCopy: Record<Language, NosotrosCopy> = { en, es };
