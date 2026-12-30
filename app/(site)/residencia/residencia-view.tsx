"use client";

import Image from "next/image";

import { IMAGE_BLUR_DATA_URL } from "@/components/image/placeholder";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useLanguage } from "@/components/home/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";

import { residenciaCopy } from "./copy";

export function ResidenciaView() {
  const { language } = useLanguage();
  const copy = residenciaCopy[language];

  return (
    <main id="main-content" className="residencia-page">
      <section className="site-hero residencia-page__hero" aria-labelledby="residencia-title">
        <div className="site-hero__copy">
          <div className="site-hero__intro residencia-page__hero-intro">
            <p className="site-label residencia-page__eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="residencia-title" className="site-display residencia-page__hero-title">
              {copy.hero.title}
            </h1>
            <p className="site-lead">{copy.hero.lead}</p>
          </div>
          <Reveal delay={0.1} className="residencia-page__hero-facts">
            <dl className="site-facts residencia-page__facts" aria-label={copy.hero.factsLabel}>
              {copy.hero.facts.map((fact) => (
                <div key={fact.label} className="site-fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.16} className="residencia-page__hero-action">
            <Link className="site-button site-button--primary" href="/contacto">
              {copy.hero.action}
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="residencia-page__hero-media">
          <figure className="site-hero__media">
            <div className="residencia-page__hero-image-frame">
              <Image
                src={copy.hero.image.src}
                alt={copy.hero.image.alt}
                fill
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
                priority
                sizes="(max-width: 767px) 100vw, 54vw"
                className="site-hero__image"
              />
            </div>
          </figure>
        </Reveal>
      </section>

      <section className="site-section site-section--paper" aria-labelledby="residencia-property-title">
        <div className="site-wrap">
          <Reveal>
            <div className="site-section__intro site-section__intro--wide">
              <div>
                <h2 id="residencia-property-title" className="site-heading">
                  {copy.property.heading}
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="residencia-page__property">
            <Reveal className="residencia-page__property-media">
              <figure className="residencia-page__property-figure">
                <Image
                  src={copy.property.image.src}
                  alt={copy.property.image.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                  sizes="(max-width: 899px) 100vw, 50vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>
            <Reveal className="residencia-page__property-copy" delay={0.1}>
              {copy.property.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="site-body">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <div className="residencia-page__bridge">
              <p className="residencia-page__bridge-text">{copy.property.cta.text}</p>
              <Link className="site-button site-button--secondary" href="/programa">
                {copy.property.cta.button}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-section site-section--stone" aria-labelledby="residencia-amenities-title">
        <div className="site-wrap">
          <Reveal>
            <h2 id="residencia-amenities-title" className="site-heading">
              {copy.amenities.heading}
            </h2>
          </Reveal>
          <div className="residencia-page__pillars">
            {copy.amenities.pillars.map((pillar, index) => (
              <article key={pillar.id} className={`residencia-page__pillar residencia-page__pillar--${pillar.id}`}>
                <Reveal delay={index * 0.06}>
                  <div className={`residencia-page__pillar-media residencia-page__pillar-media--${pillar.images.length}`}>
                    {pillar.images.map((image) => (
                      <figure
                        key={image.src}
                        className={`residencia-page__pillar-figure residencia-page__pillar-figure--${image.orientation ?? "landscape"}`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          placeholder="blur"
                          blurDataURL={IMAGE_BLUR_DATA_URL}
                          sizes="(max-width: 899px) 100vw, (max-width: 1279px) 50vw, 34vw"
                          className="object-cover"
                        />
                      </figure>
                    ))}
                  </div>
                  <h3 className="residencia-page__pillar-title">{pillar.title}</h3>
                  <p className="residencia-page__pillar-text">{pillar.text}</p>
                </Reveal>
              </article>
            ))}
          </div>
          <Reveal delay={0.08}>
            <div className="residencia-page__bridge residencia-page__bridge--light">
              <p className="residencia-page__bridge-text">{copy.amenities.cta.text}</p>
              <Link className="site-button site-button--primary" href="/contacto">
                {copy.amenities.cta.button}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-section site-section--paper" aria-labelledby="residencia-gallery-title">
        <div className="site-wrap">
          <Reveal>
            <div className="site-section__intro site-section__intro--wide">
              <div>
                <h2 id="residencia-gallery-title" className="site-heading">
                  {copy.gallery.heading}
                </h2>
                <p className="site-lead site-lead--dark">{copy.gallery.lead}</p>
              </div>
            </div>
          </Reveal>
          <div className="residencia-page__gallery">
            {copy.gallery.photos.map((photo, index) => (
              <Reveal key={photo.src} delay={index * 0.05}>
                <figure
                  className={`residencia-page__figure residencia-page__figure--${index === copy.gallery.photos.length - 1 ? "wide" : "single"}`}
                >
                  <div className="residencia-page__figure-media">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_DATA_URL}
                      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption>
                    <h3>{photo.caption}</h3>
                    <p className="residencia-page__figure-text">{photo.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--forest" aria-labelledby="residencia-territory-title">
        <div className="site-wrap">
          <Reveal>
            <div className="site-section__intro site-section__intro--wide">
              <div>
                <h2 id="residencia-territory-title" className="site-heading site-heading--light">
                  {copy.territory.heading}
                </h2>
                <p className="site-lead site-lead--light">{copy.territory.lead}</p>
              </div>
            </div>
          </Reveal>
          <ol className="residencia-page__territory">
            {copy.territory.items.map((item, index) => (
              <li key={item.title} className="residencia-page__territory-item">
                <Reveal delay={index * 0.08}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-section site-section--lake" aria-labelledby="residencia-cta-title">
        <div className="site-wrap site-section__split">
          <Reveal>
            <div>
              <h2 id="residencia-cta-title" className="site-heading site-heading--light">
                {copy.cta.heading}
              </h2>
              <p className="site-lead site-lead--light">{copy.cta.text}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="residencia-page__cta-action">
              <Link className="site-button site-button--primary" href="/programa">
                {copy.cta.button}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
