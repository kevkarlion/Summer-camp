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
    subheading: string;
    paragraphs: string[];
  };
};

const en: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "The story behind Patagonia Summer Camp and Hernán Paulitti: English in Escobar and Bologna, study trips to Ireland and England, Lapland at -35 °C and El Chaltén.",
  },
  hero: {
    titleLines: ["From Lapland", "to the Patagonia"],
    lead: "Hi, I am Hernán Paulitti, founder of Patagonia Summer Camp, and I am glad you are here.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Portrait of Hernán Paulitti, founder of Patagonia Summer Camp",
    },
  },
  biography: {
    heading: "The story behind Patagonia Summer Camp",
    subheading: "About Hernán",
    paragraphs: [
      "In 2011, Hernán studied English at the Instituto de Formación Docente y Técnica N° 55 in Escobar, Buenos Aires. He then taught English in Argentina for many years.",
      "Later, he moved to Bologna, Italy, where he studied Italian at Academya Lingue and worked with Italian design and technology companies, teaching English to architects, designers, operators and other professionals.",
      "Throughout his journey, he also organised English learning trips for adults and teenagers to Ireland and England, and worked as a teacher and activity leader at summer camps in northern Italy.",
      "Since then, he has continued developing education and tourism projects in Italy, accompanying adolescents and adults on study trips to Ireland and England. These experiences allow him to combine language teaching with travel, cultural exchange and the discovery of new environments.",
      "His path also led him to Lapland, Finland, where he collaborates with local tourism companies. There he guides visitors from around the world through northern lights experiences and accompanies husky activities through snowy forests, even at temperatures of -35 °C.",
      "He also works alongside resorts and companies in Finland's tourism sector, closely familiarising himself with international standards of hospitality, attention to detail and service organisation. His experience in the Nordic environment has also shaped his approach to safety: through planning, prevention, responsibility and a special attention to people's wellbeing.",
      "In 2015, after spending a week camping in the mountains of El Chaltén, he promised to return to Patagonia and share an experience that would enable others to explore new worlds through language, nature and meeting other cultures.",
      "This is how Patagonia Summer Camp “Explore Beyond” was born: from the union of his journey through education, travel and tourism, and the desire to create meaningful experiences for new generations.",
    ],
  },
};

const es: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "La historia detrás de Patagonia Summer Camp y de Hernán Paulitti: inglés en Escobar y Bolonia, viajes de estudio a Irlanda e Inglaterra, Laponia a -35 °C y El Chaltén.",
  },
  hero: {
    titleLines: ["De Laponia", "a la Patagonia"],
    lead: "Hola, soy Hernán Paulitti, fundador de Patagonia Summer Camp, y me alegra que estés acá.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Retrato de Hernán Paulitti, fundador de Patagonia Summer Camp",
    },
  },
  biography: {
    heading: "La historia detrás de Patagonia Summer Camp",
    subheading: "Sobre Hernán",
    paragraphs: [
      "En 2011, Hernán estudió inglés en el Instituto de Formación Docente y Técnica N° 55 de Escobar, Buenos Aires. Después enseñó inglés en Argentina durante muchos años.",
      "Más adelante, se mudó a Bolonia, Italia, donde estudió italiano en Academya Lingue y trabajó con empresas italianas de diseño y tecnología, enseñando inglés a arquitectos, diseñadores, operadores y otros profesionales.",
      "A lo largo de su recorrido, también organizó viajes de aprendizaje de inglés para adultos y adolescentes a Irlanda e Inglaterra, y trabajó como profesor y responsable de actividades en campamentos de verano en el norte de Italia.",
      "Desde entonces, continúa desarrollando proyectos de educación y turismo en Italia, acompañando a adolescentes y adultos en viajes de estudio a Irlanda e Inglaterra. Estas experiencias le permiten combinar la enseñanza de idiomas con los viajes, el intercambio cultural y el descubrimiento de nuevos entornos.",
      "Su camino también lo llevó hasta Laponia, Finlandia, donde colabora con empresas de turismo locales. Allí guía a visitantes de todo el mundo en experiencias para descubrir las auroras boreales y acompaña actividades con huskies a través de bosques nevados, incluso a temperaturas de -35 °C.",
      "También trabaja junto a resorts y empresas del sector turístico en Finlandia, conociendo de cerca estándares internacionales de hospitalidad, atención al detalle y organización de servicios turísticos. Su experiencia en el entorno nórdico ha influido además en su manera de entender la seguridad: a través de la planificación, la prevención, la responsabilidad y una atención especial al bienestar de las personas.",
      "En 2015, después de pasar una semana acampando en las montañas de El Chaltén, se prometió volver a la Patagonia y compartir una experiencia que permitiera a otros explorar nuevos mundos a través del idioma, la naturaleza y el encuentro con otras culturas.",
      "Así nace Patagonia Summer Camp “Explore Beyond”: de la unión entre su recorrido por la educación, los viajes y el turismo, y el deseo de crear experiencias significativas para las nuevas generaciones.",
    ],
  },
};

export const nosotrosCopy: Record<Language, NosotrosCopy> = { en, es };
