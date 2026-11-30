"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import initialHeroSlides from "@/content/hero.json";
import { Sparkles, X, ZoomIn, PhoneCall, Trophy } from "lucide-react";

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
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);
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
    if (paused || flyerModalOpen) return;
    timerRef.current = setTimeout(next, 6000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, paused, next, flyerModalOpen]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") setFlyerModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const slide = slides[current] || slides[0] || initialHeroSlides[0];

  return (
    <>
      <section
        className="relative h-[92vh] min-h-[720px] sm:min-h-[800px] lg:min-h-[860px] xl:min-h-[920px] max-h-[1150px] overflow-hidden"
        aria-roledescription="carousel"
        aria-label="Hero banner"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slides */}
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === current ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
            aria-hidden={idx !== current}
          >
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
          </div>
        ))}

        {/* Hero dark gradient overlay — calibrated to let player faces shine through */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#11123c] via-[#11123c]/45 to-black/35"
          aria-hidden
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center pt-[140px] sm:pt-[160px] lg:pt-[175px] pb-28 sm:pb-36">
          <div className="container-site max-w-7xl mx-auto px-4 sm:px-6">
            <div
              key={slide.id}
              className="max-w-[740px] text-white"
              style={{
                animation: "heroFadeUp 0.6s ease forwards",
              }}
            >
              {/* Eyebrow / Advertisement Badge */}
              <div className="inline-flex items-center gap-2 mb-3.5 px-3.5 py-1.5 rounded-full bg-[#11123c]/90 border border-[#e9d319]/50 backdrop-blur-md shadow-lg">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#e9d319] shadow-[0_0_10px_#e9d319] animate-pulse"
                  aria-hidden
                />
                {slide.isAd && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#e9d319] text-[#11123c]">
                    FEATURED
                  </span>
                )}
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
                  href={slide.cta.href}
                  className="btn-cyan text-xs sm:text-sm font-black shadow-lg hover:scale-105 transition-transform"
                >
                  {slide.cta.label}
                </Link>

                {slide.secondaryCta ? (
                  <Link
                    href={slide.secondaryCta.href}
                    className="btn-outline text-xs sm:text-sm font-black border-[#e9d319] text-[#e9d319] hover:bg-[#e9d319] hover:text-[#11123c] transition-all"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                ) : (
                  <Link
                    href="/programs"
                    className="btn-outline text-xs sm:text-sm font-black hover:border-[#e9d319] hover:text-[#e9d319]"
                  >
                    EXPLORE PROGRAMS
                  </Link>
                )}

                {/* View Full Flyer Button for Ads */}
                {slide.isAd && (
                  <button
                    onClick={() => setFlyerModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-black uppercase tracking-wider backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                  >
                    <ZoomIn size={14} className="text-[#e9d319]" />
                    <span>View Flyer</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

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
          className="absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2.5 items-center"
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

      {/* ================= LIGHTBOX MODAL: FULL FLYER PREVIEW ================= */}
      {flyerModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setFlyerModalOpen(false)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full bg-[#11123c] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-black/40 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Trophy className="text-[#e9d319] w-5 h-5" />
                <h3 className="font-display font-black text-sm uppercase text-white tracking-wide">
                  {slide.heading}
                </h3>
              </div>
              <button
                onClick={() => setFlyerModalOpen(false)}
                className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Poster Image */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black overflow-hidden flex items-center justify-center">
              <Image
                src={slide.image}
                alt={slide.heading}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 sm:p-5 bg-[#11123c] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-white/80 font-sans text-center sm:text-left">
                {slide.body}
              </p>
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href={slide.cta.href}
                  className="btn-cyan text-xs font-black py-2.5 px-5"
                >
                  {slide.cta.label}
                </Link>
                {slide.secondaryCta && (
                  <Link
                    href={slide.secondaryCta.href}
                    className="btn-outline text-xs font-black py-2.5 px-4 border-[#e9d319] text-[#e9d319]"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
