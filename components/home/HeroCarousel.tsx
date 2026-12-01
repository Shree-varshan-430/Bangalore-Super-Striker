"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import initialHeroSlides from "@/content/hero.json";
import {
  Calendar,
  MapPin,
  Trophy,
  PhoneCall,
  MessageCircle,
  AlertTriangle,
  ZoomIn,
  X,
  ArrowRight,
} from "lucide-react";

export interface HeroSlide {
  id: number | string;
  image: string;
  video?: string;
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

  // Auto-play (paused when hovering or when lightbox is open)
  useEffect(() => {
    if (paused || flyerModalOpen) return;
    timerRef.current = setTimeout(next, 7000);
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
        className="relative min-h-[650px] sm:min-h-[700px] md:min-h-[740px] lg:min-h-[780px] h-[90vh] max-h-[900px] overflow-hidden bg-[#050b1a]"
        aria-roledescription="carousel"
        aria-label="Hero banner"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slides Backgrounds — top offset clears fixed header so player heads remain visible */}
        {slides.map((s, idx) => {
          const isCurrent = idx === current;

          return (
            <div
              key={s.id}
              className={`absolute top-[116px] sm:top-[132px] inset-x-0 bottom-0 transition-opacity duration-700 ${
                isCurrent ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
              }`}
              aria-hidden={!isCurrent}
            >
              {s.isAd ? (
                /* Clean Stadium Night Backdrop for Advertisements — NO watermarks or blurry repeat */
                <div className="absolute inset-0 bg-gradient-to-b from-[#050c22] via-[#08183c] to-[#040816] overflow-hidden">
                  <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
                  <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-[#e9d319]/10 blur-[140px] rounded-full pointer-events-none" />
                </div>
              ) : (
                /* Regular Hero Slide Background Photo / Video — Top-calibrated so player heads are fully visible */
                <>
                  {s.video ? (
                    <video
                      src={s.video}
                      poster={s.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  ) : (
                    <Image
                      src={s.image}
                      alt={s.heading}
                      fill
                      className="object-cover object-top transition-transform duration-1000"
                      priority={idx === 0}
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="100vw"
                    />
                  )}
                  {/* Subtle bottom gradient overlay: light at top so players' faces shine through */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#11123c]/95 via-[#11123c]/45 to-transparent"
                    aria-hidden
                  />
                </>
              )}
            </div>
          );
        })}

        {/* Content Layer */}
        <div
          className={`relative z-10 h-full flex flex-col pt-[130px] sm:pt-[150px] pb-16 sm:pb-20 ${
            slide.isAd ? "justify-center" : "justify-end pb-20 sm:pb-24 lg:pb-28"
          }`}
        >
          <div className="container-site max-w-7xl mx-auto w-full">
            <div className="px-12 sm:px-14 lg:px-16">
            {slide.isAd ? (
              /* ================= OPTIMIZED AD SHOWCASE: EQUAL-HEIGHT HARMONIZED LAYOUT ================= */
              <div
                key={slide.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto"
                style={{ animation: "heroFadeUp 0.5s ease forwards" }}
              >
                {/* Left Column: Full Uncropped Poster Graphic */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#e9d319]/40 bg-[#00102b] group flex items-center justify-center">
                    <Image
                      src={slide.image}
                      alt={slide.heading || "Tournament Poster"}
                      fill
                      className="object-contain"
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />

                    {/* Quick zoom button */}
                    <button
                      onClick={() => setFlyerModalOpen(true)}
                      className="absolute top-3 right-3 bg-black/70 hover:bg-[#e9d319] text-white hover:text-[#11123c] p-2 rounded-xl backdrop-blur-md transition-colors cursor-pointer shadow-lg z-10"
                      title="Expand Fullscreen Flyer"
                    >
                      <ZoomIn size={17} />
                    </button>

                    {/* Clickable link over entire flyer */}
                    <a
                      href={slide.cta?.href || "/contact"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-0"
                      aria-label="Register for Tournament"
                    />
                  </div>
                </div>

                {/* Right Column: Matched Height Match & Registration Card */}
                <div className="lg:col-span-5 bg-[#11123c]/95 backdrop-blur-md p-5 sm:p-6 lg:p-7 rounded-2xl border border-white/10 shadow-2xl text-white flex flex-col justify-between">
                  <div>
                    {/* Top Badge */}
                    <div className="inline-flex items-center gap-1.5 mb-2.5 px-3 py-0.5 rounded-full bg-[#e9d319] text-[#11123c] font-sans shadow-sm">
                      <Trophy size={13} className="text-[#11123c]" />
                      <span className="text-[10px] font-black uppercase tracking-wider">
                        OFFICIAL TOURNAMENT • U15 &amp; U17
                      </span>
                    </div>

                    <h2 className="font-display font-black text-xl sm:text-2xl lg:text-[26px] uppercase tracking-tight text-white mb-2 leading-tight">
                      {slide.heading || "YOUTH FOOTBALL TOURNAMENT 2026"}
                    </h2>

                    <p className="text-xs sm:text-[13px] text-white/80 font-sans leading-relaxed mb-4">
                      {slide.body ||
                        "7-a-side League-cum-Knockout Championship at BSSFC Centre of Excellence. Cash prize, trophies & medals! Only 8 slots available."}
                    </p>

                    {/* 4 Highlights Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-4 text-xs font-sans">
                      <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl">
                        <div className="flex items-center gap-1 text-[#e9d319] font-bold text-[10px] uppercase mb-0.5">
                          <Calendar size={11} />
                          <span>Date</span>
                        </div>
                        <p className="font-bold text-white text-[11px]">12 Dec 2026 (Sat)</p>
                      </div>

                      <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl">
                        <div className="flex items-center gap-1 text-[#e9d319] font-bold text-[10px] uppercase mb-0.5">
                          <MapPin size={11} />
                          <span>Venue</span>
                        </div>
                        <p className="font-bold text-white text-[11px] truncate">BSSFC Centre of Excellence</p>
                      </div>

                      <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl">
                        <div className="flex items-center gap-1 text-[#e9d319] font-bold text-[10px] uppercase mb-0.5">
                          <Trophy size={11} />
                          <span>Entry Fee</span>
                        </div>
                        <p className="font-bold text-[#e9d319] text-[11px]">₹1,199 (₹599 Adv)</p>
                      </div>

                      <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl">
                        <div className="flex items-center gap-1 text-rose-400 font-bold text-[10px] uppercase mb-0.5">
                          <AlertTriangle size={11} />
                          <span>Deadline</span>
                        </div>
                        <p className="font-bold text-rose-200 text-[11px]">5th Dec 2026</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-white/10">
                    <a
                      href={
                        slide.cta?.href ||
                        "https://wa.me/919655706282?text=Hello%20BSSFC,%20I%20want%20to%20register%20our%20team%20for%20the%20Youth%20Football%20Tournament%202026"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 py-2.5 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-lg transition-transform hover:scale-102"
                    >
                      <MessageCircle size={15} />
                      <span>Register on WhatsApp</span>
                    </a>

                    <a
                      href="tel:+919655706282"
                      className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 border border-white/15 transition-colors"
                    >
                      <PhoneCall size={13} className="text-[#e9d319]" />
                      <span>Call Organizer</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              /* ================= REGULAR SLIDE: CLEAN TEXT ONLY (NO BACKGROUND CARD) ================= */
              <div
                key={slide.id}
                className="max-w-[700px] text-white"
                style={{ animation: "heroFadeUp 0.5s ease forwards" }}
              >
                {/* Eyebrow badge */}
                <div className="inline-flex items-center gap-2 mb-3.5 px-3 py-1 rounded-full bg-[#11123c]/90 border border-[#e9d319]/50 backdrop-blur-xs shadow-md">
                  <span
                    className="w-2 h-2 rounded-full bg-[#e9d319] shadow-[0_0_8px_#e9d319] animate-pulse"
                    aria-hidden
                  />
                  <p className="text-[11px] sm:text-xs font-black uppercase tracking-[2px] text-[#e9d319] font-sans">
                    {slide.eyebrow}
                  </p>
                </div>

                {/* H1 Main Hero Heading */}
                <h1 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-black uppercase tracking-tight text-white leading-[1.12] mb-3.5 drop-shadow-xl">
                  {slide.heading}
                </h1>

                {/* Body copy */}
                <p className="text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed mb-6 max-w-[560px] font-sans font-medium drop-shadow-md">
                  {slide.body}
                </p>

                {/* Action Buttons: Book free trial + WhatsApp */}
                <div className="flex items-center gap-3.5 flex-wrap">
                  <Link
                    href={slide.cta?.href || "/contact#book-trial"}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123c] text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg hover:scale-103 transition-all"
                  >
                    {slide.cta?.label || "Book free trial"}
                  </Link>

                  <a
                    href="https://wa.me/919739869535?text=Hello%20BSSFC,%20I%20would%20like%20to%20book%20a%20free%20football%20trial%20in%20Bangalore."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg hover:scale-103 transition-all"
                  >
                    <MessageCircle size={16} aria-hidden />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#e9d319] hover:border-[#e9d319] hover:text-[#11123c] transition-all duration-200 cursor-pointer shadow-lg"
        >
          &#8592;
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#e9d319] hover:border-[#e9d319] hover:text-[#11123c] transition-all duration-200 cursor-pointer shadow-lg"
        >
          &#8594;
        </button>

        {/* Slide Indicators / Dots */}
        <div
          className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2 items-center"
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
                idx === current ? "active w-7 bg-[#e9d319]" : "bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================= LIGHTBOX: FULL FLYER EXPANDED MODAL ================= */}
      {flyerModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setFlyerModalOpen(false)}
        >
          <div
            className="relative max-w-4xl max-h-[92vh] w-full bg-[#11123c] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-black/50 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Trophy className="text-[#e9d319] w-5 h-5" />
                <h3 className="font-display font-black text-sm uppercase text-white tracking-wide">
                  {slide.heading || "Tournament Flyer"}
                </h3>
              </div>
              <button
                onClick={() => setFlyerModalOpen(false)}
                className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Poster Image Full Uncropped */}
            <div className="relative aspect-[3/2] w-full bg-black overflow-hidden flex items-center justify-center">
              <Image
                src={slide.image}
                alt={slide.heading || "Tournament Poster"}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-4 sm:p-5 bg-[#11123c] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-white/80 font-sans">
                Entry: ₹1,199 • Advance: ₹599 • Last Date: 5th Dec 2026
              </span>
              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={
                    slide.cta?.href ||
                    "https://wa.me/919655706282?text=Hello%20BSSFC,%20I%20want%20to%20register%20our%20team%20for%20the%20Youth%20Football%20Tournament%202026"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-black text-xs uppercase flex items-center gap-2 shadow-md hover:bg-[#20ba5a]"
                >
                  <MessageCircle size={15} />
                  <span>Register on WhatsApp</span>
                </a>
                <a
                  href="tel:+919655706282"
                  className="px-4 py-2.5 rounded-xl bg-white/10 text-white font-black text-xs uppercase border border-white/20"
                >
                  Call Organizer
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
