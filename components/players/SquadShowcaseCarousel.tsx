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
      <div className="py-24 text-center bg-[#F8F9FC] border-t border-b border-gray-200">
        <p className="font-display font-bold uppercase text-sm text-gray-500">
          No players registered in this position for {activeBatchLabel} yet.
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
      className="relative w-full overflow-hidden bg-white select-none pt-4 sm:pt-6"
      aria-label="Squad Showcase Carousel"
    >
      {/* Center Heading Badge overlapping the stadium canopy rim */}
      <div className="relative z-30 flex justify-center -mb-6 sm:-mb-7">
        <div className="bg-white px-7 sm:px-10 py-2 sm:py-2.5 shadow-md border border-gray-200/90 text-center">
          <h2 className="font-display italic font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-none flex items-baseline gap-2">
            <span className="text-base sm:text-xl font-extrabold text-[#11123c]">THE</span>
            <span className="text-[#1B4193]">SQUAD</span>
          </h2>
        </div>
      </div>

      {/* Full-Page Football Stadium Arena Stage */}
      <div className="relative w-full min-h-[620px] sm:min-h-[680px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden border-t border-b border-gray-200 bg-[#f4f7fa]">
        {/* Architectural Football Stadium SVG Illustration */}
        <svg
          viewBox="0 0 1600 820"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          aria-hidden
        >
          <defs>
            {/* Stadium atmospheric sky & upper bowl fade */}
            <linearGradient id="stadiumSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8eef6" />
              <stop offset="55%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#edf3ed" />
            </linearGradient>

            {/* Volumetric floodlight beam gradients */}
            <linearGradient id="beamLeft" x1="0.1" y1="0" x2="0.45" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamRight" x1="0.9" y1="0" x2="0.55" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Striped manicured football pitch perspective shading */}
            <linearGradient id="pitchBase" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dce9dd" />
              <stop offset="100%" stopColor="#e9f2ea" />
            </linearGradient>
          </defs>

          {/* Sky / Arena Canvas */}
          <rect width="1600" height="820" fill="url(#stadiumSky)" />

          {/* Cantilevered Roof Canopy Silhouette */}
          <path
            d="M -60 0 L 1660 0 L 1660 130 Q 800 55 -60 130 Z"
            fill="#cbd5e1"
            opacity="0.45"
          />
          <path
            d="M -60 130 Q 800 55 1660 130"
            fill="none"
            stroke="#64748b"
            strokeWidth="3"
            opacity="0.65"
          />
          {/* Steel Roof Structural Trusses */}
          <g stroke="#64748b" strokeWidth="1.2" opacity="0.38">
            <line x1="120" y1="0" x2="90" y2="118" />
            <line x1="260" y1="0" x2="245" y2="105" />
            <line x1="420" y1="0" x2="410" y2="95" />
            <line x1="600" y1="0" x2="595" y2="87" />
            <line x1="800" y1="0" x2="800" y2="84" />
            <line x1="1000" y1="0" x2="1005" y2="87" />
            <line x1="1180" y1="0" x2="1190" y2="95" />
            <line x1="1340" y1="0" x2="1355" y2="105" />
            <line x1="1480" y1="0" x2="1510" y2="118" />
            <path d="M -40 72 Q 800 10 1640 72" fill="none" />
          </g>

          {/* Upper Tier Curved Grandstands */}
          <path
            d="M -80 145 Q 800 68 1680 145 L 1680 305 Q 800 220 -80 305 Z"
            fill="#d4dce8"
            opacity="0.6"
          />
          {/* Concrete Bowl Tier Seating Lines */}
          <g stroke="#64748b" strokeWidth="1.1" fill="none" opacity="0.45">
            <path d="M -80 165 Q 800 88 1680 165" />
            <path d="M -80 185 Q 800 108 1680 185" />
            <path d="M -80 206 Q 800 128 1680 206" />
            <path d="M -80 228 Q 800 150 1680 228" />
            <path d="M -80 252 Q 800 172 1680 252" />
            <path d="M -80 278 Q 800 196 1680 278" />
            {/* Radial Staircase Aisles */}
            <line x1="160" y1="135" x2="120" y2="290" />
            <line x1="340" y1="118" x2="315" y2="270" />
            <line x1="540" y1="104" x2="530" y2="255" />
            <line x1="800" y1="98" x2="800" y2="242" />
            <line x1="1060" y1="104" x2="1070" y2="255" />
            <line x1="1260" y1="118" x2="1285" y2="270" />
            <line x1="1440" y1="135" x2="1480" y2="290" />
          </g>

          {/* Lower Tier Stadium Bowl & Advertising Fascia */}
          <path
            d="M -80 305 Q 800 220 1680 305 L 1680 420 Q 800 355 -80 420 Z"
            fill="#cbd5e1"
            opacity="0.5"
          />
          <g stroke="#475569" strokeWidth="1.2" fill="none" opacity="0.42">
            <path d="M -80 330 Q 800 252 1680 330" />
            <path d="M -80 356 Q 800 282 1680 356" />
            <path d="M -80 384 Q 800 315 1680 384" />
            {/* Tunnel Vomitories */}
            <rect x="275" y="328" width="44" height="32" rx="3" fill="#94a3b8" opacity="0.5" />
            <rect x="610" y="305" width="44" height="30" rx="3" fill="#94a3b8" opacity="0.5" />
            <rect x="946" y="305" width="44" height="30" rx="3" fill="#94a3b8" opacity="0.5" />
            <rect x="1281" y="328" width="44" height="32" rx="3" fill="#94a3b8" opacity="0.5" />
          </g>

          {/* Stadium Ribbon Fascia Text */}
          <path id="bssfc-stadium-ribbon-1" d="M -40 296 Q 800 214 1640 296" fill="none" />
          <path id="bssfc-stadium-ribbon-2" d="M -40 408 Q 800 345 1640 408" fill="none" />
          <text fill="#11123c" fontSize="11.5" fontWeight="900" letterSpacing="4.5" opacity="0.45">
            <textPath href="#bssfc-stadium-ribbon-1" startOffset="4%">
              BANGALORE SUPER STRIKERS FC   •   THE STRIKERS   •   KSFA SUPER DIVISION   •   CREATE CHAMPIONS
            </textPath>
          </text>
          <text fill="#1B4193" fontSize="10.5" fontWeight="900" letterSpacing="5" opacity="0.48">
            <textPath href="#bssfc-stadium-ribbon-2" startOffset="8%">
              U7 TO SENIOR ACADEMY   •   RESIDENTIAL SCHOLARSHIPS   •   #BSSFC   •   BANGALORE FOOTBALL CLUB
            </textPath>
          </text>

          {/* Left & Right Stadium Floodlight Towers + Diagonal Light Beams */}
          <polygon points="85,95 660,720 120,720" fill="url(#beamLeft)" />
          <polygon points="1515,95 1480,720 940,720" fill="url(#beamRight)" />

          <g fill="#f8fafc" stroke="#475569" strokeWidth="1.6" opacity="0.75">
            {/* Left Floodlight Bank */}
            <rect x="42" y="32" width="112" height="56" rx="4" />
            <line x1="56" y1="46" x2="140" y2="46" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="56" y1="60" x2="140" y2="60" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="56" y1="74" x2="140" y2="74" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="72" y1="88" x2="54" y2="155" />
            <line x1="124" y1="88" x2="142" y2="155" />
            {/* Right Floodlight Bank */}
            <rect x="1446" y="32" width="112" height="56" rx="4" />
            <line x1="1460" y1="46" x2="1544" y2="46" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="1460" y1="60" x2="1544" y2="60" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="1460" y1="74" x2="1544" y2="74" strokeDasharray="8 6" strokeWidth="4" stroke="#94a3b8" />
            <line x1="1476" y1="88" x2="1458" y2="155" />
            <line x1="1528" y1="88" x2="1546" y2="155" />
          </g>

          {/* Football Pitch Horizon & Striped Turf Perspective */}
          <path d="M -120 432 Q 800 392 1720 432 L 1720 820 L -120 820 Z" fill="url(#pitchBase)" />

          {/* Perspective Mowed Turf Stripes */}
          <g fill="#cde0cf" opacity="0.45">
            <polygon points="80,425 220,420 50,820 -180,820" />
            <polygon points="360,415 510,412 420,820 220,820" />
            <polygon points="660,410 940,410 980,820 620,820" />
            <polygon points="1090,412 1240,415 1380,820 1180,820" />
            <polygon points="1380,420 1520,425 1780,820 1550,820" />
          </g>

          {/* Crisp White Football Pitch Markings (Touchline, 18-Yard Box, Penalty Arc, Center Circle) */}
          <g stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9">
            {/* Far Touchline / Goal Line Horizon */}
            <path d="M -80 434 Q 800 395 1680 434" />
            {/* Left & Right Sidelines converging from horizon */}
            <line x1="140" y1="426" x2="-160" y2="820" />
            <line x1="1460" y1="426" x2="1760" y2="820" />
            {/* Mid-pitch Halfway Line */}
            <line x1="-60" y1="590" x2="1660" y2="590" strokeWidth="3.5" />
            {/* Football Center Circle in perspective */}
            <ellipse cx="800" cy="590" rx="240" ry="62" strokeWidth="3.5" />
            <circle cx="800" cy="590" r="6" fill="#ffffff" />
            {/* Far 18-Yard Penalty Area & 6-Yard Box */}
            <polygon points="535,413 1065,413 1140,486 460,486" strokeWidth="2.5" />
            <polygon points="675,412 925,412 955,445 645,445" strokeWidth="2" />
            <path d="M 675 486 Q 800 526 925 486" strokeWidth="2.5" />
          </g>

          {/* Football Goal Frame & Net Silhouette centered on far goal line */}
          <g stroke="#475569" strokeWidth="2.5" fill="none" opacity="0.55">
            <rect x="705" y="346" width="190" height="66" />
            <polygon points="705,346 720,334 880,334 895,346" fill="#e2e8f0" opacity="0.45" />
            {/* Goal Net Mesh Lines */}
            <g stroke="#64748b" strokeWidth="0.9" opacity="0.55">
              <line x1="730" y1="346" x2="730" y2="412" />
              <line x1="755" y1="346" x2="755" y2="412" />
              <line x1="780" y1="346" x2="780" y2="412" />
              <line x1="805" y1="346" x2="805" y2="412" />
              <line x1="830" y1="346" x2="830" y2="412" />
              <line x1="855" y1="346" x2="855" y2="412" />
              <line x1="880" y1="346" x2="880" y2="412" />
              <line x1="705" y1="364" x2="895" y2="364" />
              <line x1="705" y1="382" x2="895" y2="382" />
              <line x1="705" y1="400" x2="895" y2="400" />
            </g>
          </g>
        </svg>

        {/* Twin Monochrome Watermarked BSSFC Crests resting on the Football Turf */}
        <div className="hidden md:block absolute bottom-16 left-[12%] lg:left-[17%] w-36 h-36 opacity-[0.16] grayscale pointer-events-none -rotate-12">
          <Image
            src="/assets/imgs/crests/bangalore-crest.png"
            alt=""
            fill
            className="object-contain"
            sizes="144px"
          />
        </div>
        <div className="hidden md:block absolute bottom-16 right-[12%] lg:right-[17%] w-36 h-36 opacity-[0.16] grayscale pointer-events-none rotate-12">
          <Image
            src="/assets/imgs/crests/bangalore-crest.png"
            alt=""
            fill
            className="object-contain"
            sizes="144px"
          />
        </div>

        {/* Spacer at top under THE SQUAD title */}
        <div className="h-12 sm:h-16" aria-hidden />

        {/* 3-Player Center-Spotlight Stage */}
        <div className="relative z-10 container-site max-w-7xl mx-auto px-10 sm:px-16 pt-4 pb-6 flex items-end justify-center gap-6 sm:gap-12 lg:gap-20 flex-1">
          {/* LEFT FLANKING PLAYER */}
          {leftPlayer ? (
            <button
              type="button"
              onClick={prev}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-85 hover:opacity-100 -translate-y-6"
              title={`View ${leftPlayer.name}`}
            >
              <div className="relative w-40 md:w-48 lg:w-56 aspect-[3/4] rounded-t-2xl overflow-hidden shadow-xl border-2 border-white bg-[#11123c]">
                <Image
                  src={leftPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={leftPlayer.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="240px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11123c]/75 via-transparent to-transparent" />
                <span className="absolute top-2.5 right-3 font-display font-black text-xl text-white/85 drop-shadow">
                  #{leftPlayer.number}
                </span>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-40 md:w-48 lg:w-56" />
          )}

          {/* CENTER FEATURED PLAYER (Full-Height Portrait Hero) */}
          <div
            key={centerPlayer.id}
            className="relative flex flex-col items-center z-20"
            style={{ animation: "heroFadeUp 0.35s ease forwards" }}
          >
            <div className="relative w-64 sm:w-80 md:w-[340px] lg:w-[380px] aspect-[3/3.9] rounded-t-3xl overflow-hidden shadow-[0_28px_60px_rgba(17,18,60,0.3)] border-4 border-white bg-[#11123c]">
              <Image
                src={centerPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                alt={centerPlayer.name}
                fill
                priority
                className="object-cover object-top"
                sizes="400px"
              />

              {/* Subtle Top-Right Jersey Number */}
              <div className="absolute top-3.5 right-4 font-display font-black text-3xl sm:text-4xl text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                #{centerPlayer.number}
              </div>

              {/* Position Badge Top-Left */}
              {centerPosMeta && (
                <span
                  className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded text-white shadow"
                  style={{ backgroundColor: centerPosMeta.accentColor }}
                >
                  {centerPosMeta.badgeCode}
                </span>
              )}

              {/* Bottom Vignette */}
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11123c]/90 via-[#11123c]/35 to-transparent"
                aria-hidden
              />
            </div>

            {/* White Rectangular Nameplate overlapping lower frame */}
            <div className="relative z-30 -mt-9 bg-white border border-gray-200 shadow-xl px-7 sm:px-11 py-3.5 sm:py-4 min-w-[270px] sm:min-w-[340px] text-center">
              <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#11123c] leading-tight">
                {centerPlayer.name || `Player #${centerPlayer.number}`}
              </h3>
              <p className="font-display font-bold text-xs uppercase tracking-[2px] text-[#b45309] mt-0.5">
                {centerPlayer.position || centerPlayer.squadTier} ( #{centerPlayer.number} )
              </p>
              <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-wider text-gray-500">
                <span>{centerPlayer.squadTier}</span>
                <span>•</span>
                <Link href="/contact" className="text-[#1B4193] hover:text-[#11123c]">
                  BOOK FREE TRIAL →
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT FLANKING PLAYER */}
          {rightPlayer ? (
            <button
              type="button"
              onClick={next}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-85 hover:opacity-100 -translate-y-6"
              title={`View ${rightPlayer.name}`}
            >
              <div className="relative w-40 md:w-48 lg:w-56 aspect-[3/4] rounded-t-2xl overflow-hidden shadow-xl border-2 border-white bg-[#11123c]">
                <Image
                  src={rightPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={rightPlayer.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="240px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11123c]/75 via-transparent to-transparent" />
                <span className="absolute top-2.5 right-3 font-display font-black text-xl text-white/85 drop-shadow">
                  #{rightPlayer.number}
                </span>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-40 md:w-48 lg:w-56" />
          )}
        </div>

        {/* Square Brand Navigation Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous player"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next player"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronRight size={24} strokeWidth={2.5} />
        </button>

        {/* Bottom Player Selector Dots & Counter on Turf */}
        <div className="relative z-20 pb-5 pt-2 flex flex-col items-center gap-2.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 px-4 max-w-2xl">
            {players.map((p, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${p.name}`}
                  title={`${p.name} — ${p.position || p.squadTier}`}
                  className={`transition-all cursor-pointer rounded-full ${
                    isCurrent
                      ? "w-7 h-2.5 bg-[#1B4193]"
                      : "w-2.5 h-2.5 bg-[#11123c]/25 hover:bg-[#1B4193]/70"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-[#11123c]/70">
            {activeIndex + 1} / {count} • {activeBatchLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
