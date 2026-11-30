"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import initialHeroSlides from "@/content/hero.json";
import { ArrowRight, ZoomIn } from "lucide-react";

export interface HeroSlide {
  id: number | string;
  image: string;
  eyebrow: string;
  heading: string;
  body: string;
  cta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  isAd?: boolean;
  active?: boolean;
  objectPosition?: string;
}

export default function HeroCarousel() {
  const [slides, setSlides] = useState<HeroSlide[]>(initialHeroSlides as HeroSlide[]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fetch dynamic slides from admin API
  useEffect(() => {
    async function fetchFreshSlides() {
      try {
        const res = await fetch("/api/admin/hero");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const activeOnly = data.filter((s: HeroSlide) => s.active !== false);
            if (activeOnly.length > 0) {
              setSlides(activeOnly);
            }
          }
        }
      } catch (err) {
        // Fallback to static JSON
      }
    }
    fetchFreshSlides();
  }, []);

  const totalSlides = slides.length || 1;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % totalSlides);
  }, [totalSlides]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(next, 6000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, paused, next]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const slide = slides[current] || slides[0] || initialHeroSlides[0];

  return (
    <section
      className="relative h-[92vh] min-h-[720px] sm:min-h-[800px] lg:min-h-[860px] xl:min-h-[920px] max-h-[1150px] overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Hero banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((s, idx) => {
        const isCurrent = idx === current;

        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isCurrent ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            } ${s.isAd ? "bg-[#001233]" : ""}`}
            aria-hidden={!isCurrent}
          >
            {s.isAd ? (
              /* Ad Banner Slide: 100% visible, clean poster with direct click link */
              <Link
                href={s.cta?.href || "/contact"}
                className="relative block w-full h-full cursor-pointer group"
                title={s.heading || "Click to Register"}
              >
                <Image
                  src={s.image}
                  alt={s.heading || "Advertisement"}
                  fill
                  className="object-contain sm:object-cover object-center"
                  priority={idx === 0}
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                />
              </Link>
            ) : (
              /* Regular Hero Slide with background image */
              <Image
                src={s.image}
                alt={s.heading}
                fill
                className={`object-cover transition-transform duration-1000 ${
                  s.objectPosition || "object-[center_top] sm:object-[center_12%]"
                }`}
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="100vw"
              />
            )}
          </div>
        );
      })}

      {/* Dark gradient overlay — ONLY shown for regular text slides, DISABLED for ad banners */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
          slide.isAd
            ? "opacity-0"
            : "opacity-100 bg-gradient-to-t from-[#11123c] via-[#11123c]/45 to-black/35"
        }`}
        aria-hidden
      />

      {/* Slide Content */}
      {slide.isAd ? (
        /* AD BANNER: NO TEXT OVERLAY. Just a single sleek floating CTA button at bottom */
        <div className="relative z-10 h-full flex flex-col justify-end pb-24 sm:pb-28 pointer-events-none">
          <div className="container-site max-w-7xl mx-auto px-4 sm:px-6 flex justify-end items-center">
            <Link
              href={slide.cta?.href || "/contact"}
              className="pointer-events-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#e9d319] hover:bg-white text-[#11123c] font-black text-xs sm:text-sm uppercase tracking-wider shadow-2xl hover:scale-105 transition-all border border-black/10"
            >
              <span>{slide.cta?.label || "Register Team (₹1,199)"}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ) : (
        /* REGULAR SLIDE: Full typography content */
        <div className="relative z-10 h-full flex flex-col justify-center pt-[140px] sm:pt-[160px] lg:pt-[175px] pb-28 sm:pb-36">
          <div className="container-site max-w-7xl mx-auto px-4 sm:px-6">
            <div
              key={slide.id}
              className="max-w-[740px] text-white"
              style={{
                animation: "heroFadeUp 0.6s ease forwards",
              }}
            >
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 mb-3.5 px-3.5 py-1.5 rounded-full bg-[#11123c]/90 border border-[#e9d319]/50 backdrop-blur-md shadow-lg">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#e9d319] shadow-[0_0_10px_#e9d319] animate-pulse"
                  aria-hidden
                />
                <p className="text-xs sm:text-[13px] font-black uppercase tracking-[2.5px] text-[#e9d319] font-sans">
                  {slide.eyebrow}
                </p>
              </div>

              {/* H1 Main Hero Heading */}
              <h1 className="font-display text-2xl sm:text-4xl lg:text-[46px] font-black uppercase tracking-tight text-white leading-[1.12] mb-4 drop-shadow-xl">
                {slide.heading}
              </h1>

              {/* Body copy */}
              <p className="text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed mb-6 max-w-[580px] font-sans font-medium drop-shadow-md">
                {slide.body}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-3.5 flex-wrap">
                <Link
                  href={slide.cta?.href || "/programs"}
                  className="btn-cyan text-xs sm:text-sm font-black shadow-lg hover:scale-105 transition-transform"
                >
                  {slide.cta?.label || "Learn More"}
                </Link>

                <Link
                  href="/programs"
                  className="btn-outline text-xs sm:text-sm font-black hover:border-[#e9d319] hover:text-[#e9d319]"
                >
                  EXPLORE PROGRAMS
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Carousel Navigation Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#e9d319] hover:border-[#e9d319] hover:text-[#11123c] transition-all duration-200 cursor-pointer shadow-lg"
      >
        &#8592;
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#e9d319] hover:border-[#e9d319] hover:text-[#11123c] transition-all duration-200 cursor-pointer shadow-lg"
      >
        &#8594;
      </button>

      {/* Slide Indicators / Dots */}
      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2.5 items-center"
        role="tablist"
        aria-label="Slide indicators"
      >
        {slides.map((s, idx) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={idx === current}
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setCurrent(idx)}
            className={`hero-dot transition-all duration-300 ${
              idx === current ? "active w-8 bg-[#e9d319]" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
