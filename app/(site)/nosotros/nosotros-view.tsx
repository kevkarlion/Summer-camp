"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/components/home/LanguageProvider";
import { IMAGE_BLUR_DATA_URL } from "@/components/image/placeholder";
import { Reveal } from "@/components/motion/Reveal";

import { nosotrosCopy } from "./copy";

export function NosotrosView() {
  const { language } = useLanguage();
  const copy = nosotrosCopy[language];

  return (
    <main id="main-content" className="nosotros-page">
      <section className="site-hero nosotros-page__hero" aria-labelledby="nosotros-title">
        <div className="site-hero__copy">
          <div className="site-hero__intro">
            <h1 id="nosotros-title" className="site-display nosotros-page__hero-title">
              {copy.hero.titleLines.map((line, index) => (
                // The space keeps the name readable when the two lines are read
                // as one string.
                <span key={line}>
                  {line}
                  {index < copy.hero.titleLines.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="site-lead">{copy.hero.lead}</p>
          </div>
        </div>
        <Reveal className="nosotros-page__hero-media-reveal" delay={0.08}>
          <figure className="site-hero__media nosotros-page__hero-media">
            <Image
              src={copy.hero.image.src}
              alt={copy.hero.image.alt}
              fill
              priority
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_DATA_URL}
              sizes="(max-width: 767px) 100vw, 54vw"
              className="site-hero__image nosotros-page__hero-image"
            />
          </figure>
        </Reveal>
      </section>

      <section className="site-section site-section--paper" aria-labelledby="nosotros-biography-title">
        <div className="site-wrap nosotros-page__biography-layout">
          <Reveal className="nosotros-page__biography-intro">
            <div>
              <h2 id="nosotros-biography-title" className="site-heading">
                {copy.biography.heading}
              </h2>
            </div>
          </Reveal>
          <Reveal className="nosotros-page__biography-copy" delay={0.1}>
            <div className="nosotros-page__biography-body">
              {copy.biography.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="site-section site-section--lake nosotros-page__camp"
        aria-labelledby="nosotros-camp-title"
      >
        <div className="site-wrap nosotros-page__biography-layout">
          <Reveal className="nosotros-page__biography-intro">
            <div>
              <h2 id="nosotros-camp-title" className="site-heading">
                {copy.camp.heading}
              </h2>
            </div>
          </Reveal>
          <Reveal className="nosotros-page__biography-copy" delay={0.1}>
            <div className="nosotros-page__biography-body">
              {copy.camp.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <div className="nosotros-page__camp-action">
                <Link href="/contacto" className="site-button site-button--paper">
                  {copy.camp.cta}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
