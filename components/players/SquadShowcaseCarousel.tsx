"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PlayerItem } from "@/app/players/page";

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

  return (
    <div
      className="relative w-full overflow-hidden bg-white select-none"
      aria-label="Meet The Squad Cutout Showcase"
    >
      {/* Full-Bleed Sketch Football Stadium Arena */}
      <div className="relative w-full min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between overflow-hidden border-t border-b border-gray-200 bg-white">
        {/* Monochrome Sketch Stadium Backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/assets/imgs/stadium-sketch-bg.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-80"
            sizes="100vw"
          />
          {/* Soft white radial vignette at bottom edge for seamless cutout grounding */}
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 via-white/25 to-transparent"
            aria-hidden
          />
        </div>

        {/* Top Angled Banner: —— MEET THE SQUAD —— */}
        <div className="relative z-20 pt-5 sm:pt-6 flex items-center justify-center gap-3 sm:gap-5 px-4">
          <span className="hidden sm:block w-14 md:w-24 h-[2px] bg-[#a29142]/70" aria-hidden />
          <div className="bg-white/95 px-7 sm:px-11 py-2 sm:py-2.5 shadow-[0_10px_28px_rgba(17,18,60,0.12)] border-b-2 border-r-2 border-[#e9d319] -skew-x-12">
            <h2 className="skew-x-12 font-display italic font-black text-2xl sm:text-3xl md:text-[34px] uppercase tracking-tight leading-none flex items-baseline gap-2.5">
              <span className="text-[#11123c]">MEET THE</span>
              <span className="text-[#1B4193]">SQUAD</span>
            </h2>
          </div>
          <span className="hidden sm:block w-14 md:w-24 h-[2px] bg-[#a29142]/70" aria-hidden />
        </div>

        {/* 3-Player Card-Free Transparent Cutouts Stage */}
        <div className="relative z-10 container-site max-w-7xl mx-auto px-10 sm:px-16 pt-2 pb-5 flex items-end justify-center gap-4 sm:gap-8 lg:gap-14 flex-1">
          {/* LEFT FLANKING PLAYER CUTOUT */}
          {leftPlayer ? (
            <button
              type="button"
              onClick={prev}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-103 pb-1"
              title={`View ${leftPlayer.name}`}
            >
              <div className="relative w-40 md:w-48 lg:w-52 h-[230px] md:h-[270px] lg:h-[300px]">
                <Image
                  src={leftPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={leftPlayer.name}
                  fill
                  unoptimized
                  className="object-contain object-bottom drop-shadow-[0_12px_18px_rgba(17,18,60,0.28)]"
                  sizes="220px"
                />
              </div>
              {/* Subtle ground shadow */}
              <div className="w-32 h-3 rounded-full bg-black/15 blur-sm -mt-1.5 mb-1.5" aria-hidden />
              {/* Angled Dark Navy & Gold Nameplate */}
              <div className="-skew-x-12 bg-[#11123c] border-2 border-[#e9d319]/80 px-5 py-1.5 shadow-lg min-w-[170px] text-center">
                <p className="skew-x-12 font-display italic font-black text-xs sm:text-sm uppercase text-white tracking-wide truncate">
                  {leftPlayer.name}
                </p>
                <div className="skew-x-12 flex items-center justify-center gap-2 mt-0.5">
                  <span className="w-3 h-[1.5px] bg-[#e9d319]/70" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#e9d319]">
                    {leftPlayer.position || leftPlayer.squadTier}
                  </span>
                  <span className="w-3 h-[1.5px] bg-[#e9d319]/70" />
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-40 md:w-48 lg:w-52" />
          )}

          {/* CENTER HERO PLAYER CUTOUT */}
          <div
            key={centerPlayer.id}
            className="relative flex flex-col items-center z-20"
            style={{ animation: "heroFadeUp 0.35s ease forwards" }}
          >
            <div className="relative w-64 sm:w-72 md:w-[320px] lg:w-[360px] h-[330px] sm:h-[370px] md:h-[400px] lg:h-[430px]">
              <Image
                src={centerPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                alt={centerPlayer.name}
                fill
                priority
                unoptimized
                className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(17,18,60,0.34)]"
                sizes="380px"
              />
            </div>

            {/* Center Angled Nameplate overlapping bottom edge of cutout */}
            <div className="relative z-30 -mt-5 -skew-x-12 bg-[#11123c] border-2 border-[#e9d319] px-8 sm:px-12 py-2 sm:py-2.5 shadow-2xl min-w-[260px] sm:min-w-[320px] text-center">
              <h3 className="skew-x-12 font-display italic font-black text-lg sm:text-2xl uppercase tracking-wide text-white leading-tight">
                {centerPlayer.name || `Player #${centerPlayer.number}`}
              </h3>
              <div className="skew-x-12 flex items-center justify-center gap-2.5 mt-0.5">
                <span className="w-4 h-[1.5px] bg-[#e9d319]" />
                <p className="font-display font-bold text-[11px] sm:text-xs uppercase tracking-[2px] text-[#e9d319]">
                  {centerPlayer.position || centerPlayer.squadTier} · #{centerPlayer.number}
                </p>
                <span className="w-4 h-[1.5px] bg-[#e9d319]" />
              </div>
              <div className="skew-x-12 mt-1 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-wider text-white/75">
                <span>{centerPlayer.squadTier}</span>
                <span>•</span>
                <Link href="/contact" className="text-[#00B8E0] hover:text-[#e9d319]">
                  BOOK FREE TRIAL →
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT FLANKING PLAYER CUTOUT */}
          {rightPlayer ? (
            <button
              type="button"
              onClick={next}
              className="hidden sm:flex flex-col items-center group cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-103 pb-1"
              title={`View ${rightPlayer.name}`}
            >
              <div className="relative w-40 md:w-48 lg:w-52 h-[230px] md:h-[270px] lg:h-[300px]">
                <Image
                  src={rightPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={rightPlayer.name}
                  fill
                  unoptimized
                  className="object-contain object-bottom drop-shadow-[0_12px_18px_rgba(17,18,60,0.28)]"
                  sizes="220px"
                />
              </div>
              <div className="w-36 h-3 rounded-full bg-black/15 blur-sm -mt-1.5 mb-1.5" aria-hidden />
              <div className="-skew-x-12 bg-[#11123c] border-2 border-[#e9d319]/80 px-5 py-1.5 shadow-lg min-w-[175px] text-center">
                <p className="skew-x-12 font-display italic font-black text-xs sm:text-sm uppercase text-white tracking-wide truncate">
                  {rightPlayer.name}
                </p>
                <div className="skew-x-12 flex items-center justify-center gap-2 mt-0.5">
                  <span className="w-3 h-[1.5px] bg-[#e9d319]/70" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#e9d319]">
                    {rightPlayer.position || rightPlayer.squadTier}
                  </span>
                  <span className="w-3 h-[1.5px] bg-[#e9d319]/70" />
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block w-44 md:w-52 lg:w-60" />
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

        {/* Bottom Player Selector Dots & Counter */}
        <div className="relative z-20 pb-4 flex flex-col items-center gap-2">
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
