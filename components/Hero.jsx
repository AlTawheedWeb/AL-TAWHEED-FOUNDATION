"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import { heroSlides } from "@/lib/content";

const AUTOPLAY_MS = 6000;
// Screen height below the sticky header, so the banner fills the first view
const HEIGHT = "min-h-[calc(100svh-104px)] sm:min-h-[calc(100svh-112px)] md:min-h-[calc(100svh-114px)]";

/*
  lg+: the slide image is a full-bleed background, text sits on its plain cream left side.
  Below lg: image on top (cropped to the people), text below, together filling the screen.
*/
function Slide({ slide, active, first }) {
  const Title = first ? "h1" : "h2";
  const enter = active ? "animate-hero-in" : "";
  return (
    <div
      className={`relative flex w-full shrink-0 flex-col lg:block ${HEIGHT}`}
      role="group"
      aria-roledescription="slide"
      inert={!active}
    >
      <div className="relative min-h-[38svh] w-full flex-1 lg:absolute lg:inset-0">
        <Image
          src={slide.image}
          alt={slide.alt}
          fill
          priority={first}
          sizes="100vw"
          className={`object-cover object-[72%_center] lg:object-right ${active ? "animate-hero-zoom" : ""}`}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-cream-100 to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-cream-100 via-cream-100/80 via-30% to-transparent to-55% lg:block" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16 lg:flex lg:h-full lg:min-h-[inherit] lg:items-center lg:py-16">
        <div className="max-w-xl">
          <div className={`inline-flex items-center rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-3.5 py-1.5 text-xs font-semibold text-navy-950 shadow-gold sm:px-4 sm:text-sm ${enter}`}>
            {slide.eyebrow.map((e, i) => (
              <span key={e} className="flex items-center">
                {i > 0 && <span className="mx-2 h-3.5 w-px bg-navy-950/40 sm:mx-2.5" aria-hidden="true" />}
                {e}
              </span>
            ))}
          </div>

          <div className={`mt-5 flex gap-3.5 [animation-delay:150ms] sm:mt-6 sm:gap-5 ${enter}`}>
            <span className="w-1.5 shrink-0 rounded-full bg-linear-to-b from-gold-400 to-gold-600" aria-hidden="true" />
            <Title className="font-serif text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              {slide.title[0]}
              <br />
              {slide.title[1]}
            </Title>
          </div>

          <p className={`mt-4 max-w-md text-base leading-relaxed text-navy-900/80 [animation-delay:300ms] sm:mt-5 sm:text-xl ${enter}`}>{slide.text}</p>

          <div className={`mt-7 grid gap-3 [animation-delay:450ms] sm:mt-8 sm:flex sm:flex-wrap sm:gap-4 ${enter}`}>
            <Link
              href={slide.primary.href}
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800"
            >
              {slide.primary.label}
            </Link>
            <Link
              href={slide.secondary.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gold-500 bg-cream-50/80 px-6 py-3 font-semibold text-navy-900 backdrop-blur transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <Users className="size-5 fill-gold-500 text-gold-600" />
              {slide.secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Home banner slider: auto-plays, swipes on touch screens and has dot buttons. */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const count = heroSlides.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  const onTouchStart = (e) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    const start = touchStart.current;
    touchStart.current = null;
    setPaused(false);
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Only a clearly horizontal swipe changes the slide, so page scrolling is not affected
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) setIndex((i) => (i + (dx < 0 ? 1 : count - 1)) % count);
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-cream-100"
      // Pause while a keyboard user is on a control (not on mouse hover: the banner fills the screen)
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {heroSlides.map((slide, i) => (
          <Slide key={slide.image} slide={slide} active={i === index} first={i === 0} />
        ))}
      </div>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2.5">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full shadow-soft transition-all duration-300 ${i === index ? "w-8 bg-gold-500" : "w-2.5 bg-navy-900/30 hover:bg-navy-900/60"}`}
          />
        ))}
      </div>
    </section>
  );
}
