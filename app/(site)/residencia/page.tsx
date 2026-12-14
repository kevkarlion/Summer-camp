import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";

import { residenciaCopy } from "./copy";
import { ResidenciaView } from "./residencia-view";

import "./residencia.css";

const pagePath = "/residencia";
const { title, description } = residenciaCopy.en.meta;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  keywords: [
    "Villa La Angostura summer camp",
    "Residencia Inacayal",
    "residencia campamento Patagonia",
    "residencia adolescentes Neuquén",
  ],
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: pagePath,
    siteName: siteConfig.name,
    title,
    description,
    images: [
      {
        url: "/residencia/aerea-lago.webp",
        width: 4032,
        height: 3024,
        alt: "Vista aérea de la Residencia Inacayal entre el bosque nativo, con el lago Nahuel Huapi y la cordillera patagónica al fondo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/residencia/aerea-lago.webp"],
  },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Villa La Angostura, Neuquén, Argentina",
    description,
    url: `${siteConfig.url}${pagePath}`,
    inLanguage: "en",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Villa La Angostura",
      addressRegion: "Neuquén",
      addressCountry: "AR",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: "Residencia Inacayal, Patagonia Summer Camp",
    description:
      "Residencia Inacayal, a residence 2 km from the centre of Villa La Angostura with 26 hectares of park and native forest, private shore on Lake Nahuel Huapi, rooms with private bathroom, panoramic dining room and sports courts.",
    url: `${siteConfig.url}${pagePath}`,
    inLanguage: "en",
  },
];

export default function ResidenciaPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ResidenciaView />
    </>
  );
}
