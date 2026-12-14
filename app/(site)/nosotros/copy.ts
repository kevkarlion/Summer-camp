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
    aside: string;
    opening: string;
    paragraphs: string[];
    photos: { src: string; alt: string; caption: string }[];
  };
  hobbies: {
    heading: string;
    text: string;
  };
  cta: {
    heading: string;
    paragraphs: string[];
    button: string;
  };
};

const en: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "The story of Hernán Paulitti, founder of Patagonia Summer Camp: English in Escobar and Bologna, Ireland and England, Lapland at -35 °C and El Chaltén.",
  },
  hero: {
    titleLines: ["From Lapland", "to the Patagonia"],
    lead: "Hi, I am Hernán Paulitti, founder of Patagonia Summer Camp, and I am glad you are here.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Real photograph of Hernán Paulitti under the northern lights in Lapland",
    },
  },
  biography: {
    heading: "About me",
    aside: "It all started with a promise.",
    opening:
      "After spending a week camping in El Chaltén, I made myself a promise. I will tell you what it was at the end, because life first took me far away from here.",
    paragraphs: [
      "In 2011 I studied English at the Instituto de Formación Docente y Técnica N° 55 in Escobar, Buenos Aires. After teaching English for many years in Argentina, I moved to Bologna, Italy, where I studied Italian at one of the loveliest schools in Bologna, Academia Lingue. Once I had learned the language, I worked with Italian design and agricultural technology companies, teaching English to architects, designers, operators and many other professions. I also organised language learning trips to Ireland and England with adults and teenagers, and I loved how quickly people open up when they travel as a group.",
      "In northern Italy I worked at several summer camps, in some as a teacher and in others as an activity leader. There I learned what a good camp feels like: the laughter, the friendships that start on the first day, and how teenagers grow when they are far from home in a place where they feel safe. I also learned what a farewell means: long hugs, promises to meet again, and the bright eyes of the people who arrive as strangers and leave as friends.",
      "Although it was an exciting stage, I still needed a more adventurous approach. So I decided to travel north, to Lapland in Finland, where I began collaborating with Finnish tourism companies. I learned about Finnish culture, its nature and even its food. I guided visitors from all over the world under the northern lights and walked huskies through snowy forests at -35 degrees.",
      "But something kept calling me: the days of hiking and of enjoying Patagonia, my country.",
      "And this is the promise. After that week camping in El Chaltén, I promised myself that I would one day return to Patagonia to share something that could help others venture out and get to know other worlds and experiences through language. Patagonia Summer Camp is how I keep that promise.",
      "This is how Patagonia Summer Camp is born, with the goal of revaluing our place from a different perspective, through friendship, language, respect for what is local and curiosity about nature.",
    ],
    photos: [
      {
        src: "/camp-media/grupo-caminando.webp",
        alt: "Real camp photograph: a group walking with backpacks along a forest trail",
        caption: "The group walking through the native forest.",
      },
      {
        src: "/camp-media/senderismo-con-villa-al-fondo.webp",
        alt: "Real camp photograph: a forest trail with Villa La Angostura visible below",
        caption: "A trail through the forest above Villa La Angostura.",
      },
      {
        src: "/camp-media/mirando-el-valle.webp",
        alt: "Real camp photograph: a participant on fallen trunks looking over Villa La Angostura",
        caption: "A participant looking over Villa La Angostura from the forest.",
      },
    ],
  },
  hobbies: {
    heading: "My hobbies",
    text: "I like to always be on the move and creating. I do CrossFit and yoga, I ride my bike and I make music. But what I love most is being in the mountains and doing any outdoor activity. There I feel clear, with energy and more like myself, and that is what I want to share with every teenager who joins us.",
  },
  cta: {
    heading: "Aprender haciendo / Learning by doing",
    paragraphs: [
      "Everything I lived, from the classroom to the trails, taught me the same thing: a language is learned best when we really need it. That is why, at Patagonia Summer Camp, English is not a subject. It is the way we do things together.",
      "Living English in real situations, communicating ideas and discovering new perspectives.",
      "On a trail, on the water or around the table, every teenager will have a real reason to speak, to listen and to make themselves understood.",
    ],
    button: "Know our methodology",
  },
};

const es: NosotrosCopy = {
  meta: {
    title: "Hernán Paulitti | Patagonia Summer Camp 2027",
    description:
      "La historia de Hernán Paulitti, fundador de Patagonia Summer Camp: inglés en Escobar y Bolonia, Irlanda e Inglaterra, Laponia a -35 °C y El Chaltén.",
  },
  hero: {
    titleLines: ["De Laponia", "a la Patagonia"],
    lead: "Hola, soy Hernán Paulitti, fundador de Patagonia Summer Camp, y me alegra que estés acá.",
    image: {
      src: "/camp-media/hernan-bajo-las-auroras.webp",
      alt: "Fotografía real de Hernán Paulitti bajo las auroras boreales en Laponia",
    },
  },
  biography: {
    heading: "Sobre mí",
    aside: "Todo empezó con una promesa.",
    opening:
      "Después de pasar una semana acampando en El Chaltén, me hice una promesa. Te cuento cuál fue al final, porque antes la vida me llevó muy lejos de acá.",
    paragraphs: [
      "En 2011 estudié inglés en el Instituto de Formación Docente y Técnica N° 55 de Escobar, Buenos Aires. Después de enseñar inglés durante muchos años en Argentina, me mudé a Bolonia, Italia, donde estudié italiano en una de las escuelas más lindas de Bolonia, Academia Lingue. Luego de aprender el idioma, trabajé con empresas italianas de diseño y tecnología agropecuaria dictando cursos de inglés a arquitectos, diseñadores, operarios, entre muchas otras profesiones. También organicé viajes de aprendizaje de idiomas a Irlanda e Inglaterra, con adultos y adolescentes, y me encantaba ver lo rápido que la gente se abre cuando viaja en grupo.",
      "En el norte de Italia, trabajé en varios campamentos de verano, en algunos como profe y en otros como activity leader. Ahí aprendí cómo se siente un buen campamento: las risas, las amistades que empiezan el primer día y cómo crecen los adolescentes cuando están lejos de casa en un lugar donde se sienten seguros. Y también aprendí lo que significa una despedida: los abrazos largos, las promesas de volver a verse y esos ojos brillantes de quienes llegaron siendo desconocidos y se van como amigos.",
      "Aunque fue una etapa emocionante, yo seguía necesitando un enfoque más aventurero. Así que decidí viajar hacia el norte, a Laponia, Finlandia, donde empecé a colaborar con empresas turísticas finlandesas. Aprendí sobre la cultura finlandesa, su naturaleza y hasta su cocina. Guié a turistas de varias partes del mundo bajo las auroras boreales y paseé con huskies a -35 grados en bosques nevados.",
      "Pero había algo que seguía llamándome: los días de caminatas y de disfrutar la Patagonia, mi país.",
      "Y esta es la promesa. Después de esa semana acampando en El Chaltén, me prometí que algún día volvería a la Patagonia para compartir algo que pudiera ayudar a otros a aventurarse a conocer otros mundos y experiencias a través del idioma. Patagonia Summer Camp es mi manera de cumplir esa promesa.",
      "Así nace Patagonia Summer Camp con el objetivo de revalorizar nuestro lugar desde otra mirada, a través de la amistad, el idioma, el respeto por lo local y la curiosidad por la naturaleza.",
    ],
    photos: [
      {
        src: "/camp-media/grupo-caminando.webp",
        alt: "Fotografía real del campamento: grupo caminando con mochilas por un sendero de bosque",
        caption: "El grupo caminando por el bosque nativo.",
      },
      {
        src: "/camp-media/senderismo-con-villa-al-fondo.webp",
        alt: "Fotografía real del campamento: sendero de bosque con Villa La Angostura al fondo",
        caption: "Un sendero por el bosque sobre Villa La Angostura.",
      },
      {
        src: "/camp-media/mirando-el-valle.webp",
        alt: "Fotografía real del campamento: participante sobre troncos caídos mirando Villa La Angostura",
        caption: "Un participante mira Villa La Angostura desde el bosque.",
      },
    ],
  },
  hobbies: {
    heading: "Mis hobbies",
    text: "Me gusta estar siempre en movimiento y creando. Practico Crossfit y yoga, ando en bicicleta y produzco música. Pero lo que más amo es estar en la montaña y hacer cualquier actividad al aire libre. Ahí me siento claro, con energía y más yo mismo, y es lo que quiero compartir con cada adolescente que se sume.",
  },
  cta: {
    heading: "Aprender haciendo / Learning by doing",
    paragraphs: [
      "Todo lo que viví, desde el aula hasta los senderos, me enseñó lo mismo: un idioma se aprende mejor cuando realmente lo necesitamos. Por eso, en Patagonia Summer Camp, el inglés no es una materia. Es la forma de hacer las cosas juntos.",
      "Vivir el inglés en situaciones reales, comunicar ideas y descubrir nuevas perspectivas.",
      "En un sendero, sobre el agua o alrededor de la mesa, cada adolescente va a tener una razón real para hablar, escuchar y hacerse entender.",
    ],
    button: "Conocer nuestra metodología",
  },
};

export const nosotrosCopy: Record<Language, NosotrosCopy> = { en, es };
