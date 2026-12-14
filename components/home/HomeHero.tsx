"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

import { IMAGE_BLUR_DATA_URL } from "@/components/image/placeholder";
import { useLanguage } from "./LanguageProvider";

export function HomeHero() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary.home;
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  const startVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) return;

    // iOS only grants inline autoplay to muted videos: keep the property and the attribute in sync.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("webkit-playsinline", "true");

    void video.play().catch(() => {
      // Autoplay can still be refused (Low Data Mode, no gesture context).
      // The poster is the same photograph as the hero image, so the layout never breaks.
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
      return;
    }

    startVideo();

    // The parse-time attempt is the one iOS refuses, so playback is driven from here.
    // The media has to hold enough data before iOS accepts the request.
    const onReady = () => startVideo();
    video.addEventListener("canplay", onReady);
    video.addEventListener("loadeddata", onReady);

    // iOS refuses autoplay fired while parsing, so the hero asks for it again once it is on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) startVideo();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);

    // The first interaction provides the user-gesture context iOS requires.
    const onInteraction = () => startVideo();
    window.addEventListener("pointerdown", onInteraction, { passive: true });
    window.addEventListener("touchstart", onInteraction, { passive: true });
    window.addEventListener("keydown", onInteraction);
    window.addEventListener("scroll", onInteraction, { passive: true });

    return () => {
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("loadeddata", onReady);
      observer.disconnect();
      window.removeEventListener("pointerdown", onInteraction);
      window.removeEventListener("touchstart", onInteraction);
      window.removeEventListener("keydown", onInteraction);
      window.removeEventListener("scroll", onInteraction);
    };
  }, [shouldReduceMotion, startVideo]);

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <figure className="home-hero__media">
        <Image
          src="/hero-villa-la-angostura.webp"
          alt={hero.imageAlt}
          fill
          priority
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          sizes="100vw"
          className="home-hero__image"
        />
        <video
          ref={videoRef}
          className="home-hero__video"
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-villa-la-angostura.webp"
          aria-hidden="true"
          tabIndex={-1}
        >
          {/* Safari on iOS only learned WebM/VP9 in 17.4, so the MP4 fallback carries older devices. */}
          <source src="/hero-home-summer-camp.webm" type="video/webm" />
          <source src="/hero-home-summer-camp.mp4" type="video/mp4" />
        </video>
        <div className="home-hero__scrim" aria-hidden="true" />
      </figure>

      <div className="site-wrap home-hero__inner">
        <div className="home-hero__intro">
          <h1 id="home-hero-title" className="site-display home-display">
            {hero.titleLines.map((line) => (
              <span key={line} className="home-display__line">
                {line}
              </span>
            ))}
          </h1>
          <p className="site-lead home-hero__lead">{hero.subtitle}</p>
          <div className="home-hero__actions">
            <Link className="site-button site-button--primary" href="/contacto">
              {hero.cta}
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="site-text-link home-hero__secondary" href="/programa">
              {hero.secondaryCta}
            </Link>
          </div>
        </div>

        <dl className="home-hero__facts" aria-label={hero.factsLabel}>
          {hero.facts.map((fact) => (
            <div key={fact.label} className="home-hero__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
