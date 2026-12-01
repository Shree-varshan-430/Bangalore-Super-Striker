"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PlayerItem } from "@/app/players/page";
import { getPositionCategory, POSITION_CATEGORIES } from "@/lib/positions";

interface SquadShowcaseCarouselProps {
  players: PlayerItem[];
  activeBatchLabel: string;
}

export default function SquadShowcaseCarousel({
  players,
  activeBatchLabel,
}: SquadShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset index when filtered players list changes
  useEffect(() => {
    setActiveIndex(0);
  }, [players.length, activeBatchLabel]);

  const count = players.length;

  const prev = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const next = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  if (count === 0) {
    return (
      <div className="py-14 text-center bg-[#F8F9FC] border border-gray-200 rounded-2xl">
        <p className="font-display font-bold uppercase text-sm text-gray-500">
          No players match this filter yet.
        </p>
      </div>
    );
  }

  const centerPlayer = players[activeIndex % count];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const leftPlayer = count > 1 ? players[prevIndex] : null;
  const rightPlayer = count > 2 ? players[nextIndex] : null;

  const centerPosCat = getPositionCategory(centerPlayer.position);
  const centerPosMeta = POSITION_CATEGORIES.find((c) => c.key === centerPosCat);

  return (
    <div
      className="relative w-full overflow-hidden bg-white select-none pt-6 pb-8 sm:pt-8 sm:pb-12 border-t border-b border-gray-200"
      aria-label="Squad Showcase Carousel"
    >
      {/* Center Heading Badge overlapping stadium rim (RCB Style) */}
      <div className="relative z-20 flex justify-center -mb-5 sm:-mb-7">
        <div className="bg-white px-6 sm:px-9 py-2 sm:py-2.5 shadow-sm border border-gray-200/80 text-center">
          <h2 className="font-display italic font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-none flex items-baseline gap-2">
            <span className="text-base sm:text-xl font-extrabold text-[#11123c]">THE</span>
            <span className="text-[#1B4193]">SQUAD</span>
          </h2>
        </div>
      </div>

      {/* Full-Bleed Stadium Illustration Arena Backdrop */}
      <div className="relative w-full min-h-[470px] sm:min-h-[540px] lg:min-h-[590px] flex flex-col justify-end overflow-hidden bg-gradient-to-b from-[#f4f6fb] via-white to-[#edf1f8]">
        {/* Hand-drawn Style Football Stadium SVG Architecture */}
        <svg
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-85"
          aria-hidden
        >
          {/* Floodlights Left & Right */}
          <g stroke="#8e97ad" strokeWidth="1.4" fill="none" opacity="0.55">
            {/* Left tower */}
            <rect x="35" y="18" width="90" height="44" rx="2" fill="#e5e9f2" />
            <line x1="48" y1="26" x2="112" y2="26" />
            <line x1="48" y1="36" x2="112" y2="36" />
            <line x1="48" y1="46" x2="112" y2="46" />
            <line x1="58" y1="62" x2="42" y2="125" />
            <line x1="102" y1="62" x2="118" y2="125" />
            {/* Right tower */}
            <rect x="1315" y="18" width="90" height="44" rx="2" fill="#e5e9f2" />
            <line x1="1328" y1="26" x2="1392" y2="26" />
            <line x1="1328" y1="36" x2="1392" y2="36" />
            <line x1="1328" y1="46" x2="1392" y2="46" />
            <line x1="1338" y1="62" x2="1322" y2="125" />
            <line x1="1382" y1="62" x2="1398" y2="125" />
          </g>

          {/* Upper Bowl Curved Stadium Tiers */}
          <path
            d="M -80 90 Q 720 18 1520 90 L 1520 275 Q 720 190 -80 275 Z"
            fill="#d9dfe9"
            opacity="0.65"
          />
          {/* Crowd Tier Sketch Hatching */}
          <g stroke="#7b849b" strokeWidth="1.1" fill="none" opacity="0.45">
            <path d="M -60 112 Q 720 40 1500 112" />
            <path d="M -60 135 Q 720 62 1500 135" />
            <path d="M -60 160 Q 720 85 1500 160" />
            <path d="M -60 188 Q 720 112 1500 188" />
            <path d="M -60 220 Q 720 142 1500 220" />
            <path d="M -60 250 Q 720 172 1500 250" />
            {/* Vertical aisle ribs */}
            <line x1="140" y1="75" x2="110" y2="260" />
            <line x1="300" y1="62" x2="280" y2="245" />
            <line x1="480" y1="50" x2="470" y2="230" />
            <line x1="720" y1="44" x2="720" y2="215" />
            <line x1="960" y1="50" x2="970" y2="230" />
            <line x1="1140" y1="62" x2="1160" y2="245" />
            <line x1="1300" y1="75" x2="1330" y2="260" />
          </g>

          {/* Stadium Ribbon Text Tiers */}
          <path id="bssfc-ribbon-top" d="M -40 105 Q 720 35 1480 105" fill="none" />
          <path id="bssfc-ribbon-mid" d="M -40 205 Q 720 130 1480 205" fill="none" />
          <text
            fill="#475569"
            fontSize="11"
            fontWeight="800"
            letterSpacing="4"
            opacity="0.55"
          >
            <textPath href="#bssfc-ribbon-top" startOffset="6%">
              BANGALORE SUPER STRIKERS FC   •   THE STRIKERS   •   BANGALORE SUPER STRIKERS FC   •   CREATE CHAMPIONS
            </textPath>
          </text>
          <text
            fill="#1B4193"
            fontSize="10"
            fontWeight="800"
            letterSpacing="5"
            opacity="0.45"
          >
            <textPath href="#bssfc-ribbon-mid" startOffset="10%">
              KSFA AFFILIATED   •   U7 TO SENIOR PATHWAY   •   BANGALORE SUPER STRIKERS FC   •   #BSSFC
            </textPath>
          </text>

          {/* Lower Pitch Converging Perspective Lines (Football Turf Grid) */}
          <g stroke="#9ca3af" strokeWidth="1.2" opacity="0.45">
            <line x1="120" y1="310" x2="-120" y2="620" />
            <line x1="270" y1="295" x2="80" y2="620" />
            <line x1="420" y1="285" x2="290" y2="620" />
            <line x1="570" y1="280" x2="510" y2="620" />
            <line x1="720" y1="278" x2="720" y2="620" />
            <line x1="870" y1="280" x2="930" y2="620" />
            <line x1="1020" y1="285" x2="1150" y2="620" />
            <line x1="1170" y1="295" x2="1360" y2="620" />
            <line x1="1320" y1="310" x2="1560" y2="620" />
            {/* Center Pitch Arc */}
            <ellipse cx="720" cy="495" rx="280" ry="70" fill="none" strokeDasharray="6 6" />
          </g>
        </svg>

        {/* Twin Monochrome Watermarked BSSFC Crests on Lower Pitch Floor (RCB Style) */}
        <div className="hidden md:block absolute bottom-10 left-[14%] lg:left-[19%] w-32 h-32 opacity-[0.14] grayscale pointer-events-none -rotate-12">
          <Image
            src="/assets/imgs/crests/bangalore-crest.png"
            alt=""
            fill
            className="object-contain"
            sizes="128px"
          />
        </div>
        <div className="hidden md:block absolute bottom-10 right-[14%] lg:right-[19%] w-32 h-32 opacity-[0.14] grayscale pointer-events-none rotate-12">
          <Image
            src="/assets/imgs/crests/bangalore-crest.png"
            alt=""
            fill
            className="object-contain"
            sizes="128px"
          />
        </div>

        {/* 3-Player Stage Container */}
        <div className="relative z-10 container-site max-w-7xl mx-auto px-10 sm:px-14 pt-12 pb-6 flex items-end justify-center gap-4 sm:gap-10 lg:gap-16 min-h-[430px] sm:min-h-[500px]">
          {/* LEFT FLANKING PLAYER */}
          {leftPlayer ? (
            <button
              type="button"
              onClick={prev}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-85 hover:opacity-100 -translate-y-4"
              title={`View ${leftPlayer.name}`}
            >
              <div className="relative w-36 md:w-44 lg:w-52 aspect-[3/4] rounded-t-2xl overflow-hidden shadow-lg border-2 border-white bg-[#11123c]">
                <Image
                  src={leftPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={leftPlayer.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="220px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11123c]/70 via-transparent to-transparent" />
                <span className="absolute top-2.5 right-3 font-display font-black text-xl text-white/80 drop-shadow">
                  #{leftPlayer.number}
                </span>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-36 md:w-44 lg:w-52" />
          )}

          {/* CENTER FEATURED PLAYER (Large Spotlight Hero) */}
          <div
            key={centerPlayer.id}
            className="relative flex flex-col items-center z-20"
            style={{ animation: "heroFadeUp 0.35s ease forwards" }}
          >
            {/* Large Tall Portrait Frame */}
            <div className="relative w-64 sm:w-72 md:w-80 lg:w-[340px] aspect-[3/3.9] rounded-t-3xl overflow-hidden shadow-[0_24px_55px_rgba(17,18,60,0.28)] border-4 border-white bg-[#11123c]">
              <Image
                src={centerPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                alt={centerPlayer.name}
                fill
                priority
                className="object-cover object-top"
                sizes="360px"
              />

              {/* Subtle Top-Right Watermark Number */}
              <div className="absolute top-3 right-4 font-display font-black text-3xl sm:text-4xl text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                #{centerPlayer.number}
              </div>

              {/* Position Tag Top-Left */}
              {centerPosMeta && (
                <span
                  className="absolute top-3.5 left-3.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded text-white shadow"
                  style={{ backgroundColor: centerPosMeta.accentColor }}
                >
                  {centerPosMeta.badgeCode}
                </span>
              )}

              {/* Bottom Dark Vignette merging smoothly behind Nameplate */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11123c]/90 via-[#11123c]/35 to-transparent"
                aria-hidden
              />
            </div>

            {/* RCB-Style White Rectangular Center Nameplate overlapping lower edge */}
            <div className="relative z-30 -mt-9 bg-white border border-gray-200 shadow-xl px-7 sm:px-10 py-3 sm:py-3.5 min-w-[260px] sm:min-w-[320px] text-center">
              <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#11123c] leading-tight">
                {centerPlayer.name || `Player #${centerPlayer.number}`}
              </h3>
              <p className="font-display font-bold text-[11px] sm:text-xs uppercase tracking-[2px] text-[#b45309] mt-0.5">
                {centerPlayer.position || centerPlayer.squadTier} ( #{centerPlayer.number} )
              </p>
              <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-wider text-gray-500">
                <span>{centerPlayer.squadTier}</span>
                <span>•</span>
                <Link href="/contact" className="text-[#1B4193] hover:text-[#11123c]">
                  TRIALS →
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT FLANKING PLAYER */}
          {rightPlayer ? (
            <button
              type="button"
              onClick={next}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-85 hover:opacity-100 -translate-y-4"
              title={`View ${rightPlayer.name}`}
            >
              <div className="relative w-36 md:w-44 lg:w-52 aspect-[3/4] rounded-t-2xl overflow-hidden shadow-lg border-2 border-white bg-[#11123c]">
                <Image
                  src={rightPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={rightPlayer.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="220px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11123c]/70 via-transparent to-transparent" />
                <span className="absolute top-2.5 right-3 font-display font-black text-xl text-white/80 drop-shadow">
                  #{rightPlayer.number}
                </span>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-36 md:w-44 lg:w-52" />
          )}
        </div>

        {/* Square Brand Navigation Arrows (matching RCB square < / > buttons) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous player"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next player"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronRight size={22} strokeWidth={2.5} />
        </button>

        {/* Bottom Counter Indicator */}
        <div className="relative z-20 pb-3 text-center">
          <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
            {activeIndex + 1} / {count} • {activeBatchLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
