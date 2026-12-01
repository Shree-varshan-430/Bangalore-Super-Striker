"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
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
  // Always center the captain on initial load / refresh / batch switch
  const captainIndex = useMemo(() => {
    const idx = players.findIndex(
      (p) =>
        p.isCaptain ||
        /\(c\)/i.test(p.name) ||
        /captain/i.test(p.position || "")
    );
    return idx >= 0 ? idx : 0;
  }, [players]);

  const [activeIndex, setActiveIndex] = useState(captainIndex);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(captainIndex);
  }, [captainIndex, activeBatchLabel]);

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
      <div className="py-20 text-center bg-[#F8F9FC] border-t border-b border-gray-200 px-4">
        <p className="font-display font-bold uppercase text-sm text-gray-500">
          No players registered in this position for {activeBatchLabel} yet.
        </p>
      </div>
    );
  }

  const safeIndex = activeIndex % count;
  const centerPlayer = players[safeIndex];
  const prevIndex = (safeIndex - 1 + count) % count;
  const nextIndex = (safeIndex + 1) % count;
  const leftPlayer = count > 1 ? players[prevIndex] : null;
  const rightPlayer = count > 2 ? players[nextIndex] : null;

  const isCenterCaptain = Boolean(
    centerPlayer.isCaptain ||
      /\(c\)/i.test(centerPlayer.name) ||
      /captain/i.test(centerPlayer.position || "")
  );

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  }

  return (
    <div
      className="relative w-full overflow-hidden bg-white select-none"
      aria-label="Meet The Squad Cutout Showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Sketch Football Stadium Arena */}
      <div className="relative w-full min-h-[470px] sm:min-h-[580px] lg:min-h-[630px] flex flex-col justify-between overflow-hidden border-t border-b border-gray-200 bg-white">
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
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 via-white/25 to-transparent"
            aria-hidden
          />
        </div>

        {/* Top Angled Banner: —— MEET THE SQUAD —— */}
        <div className="relative z-20 pt-4 sm:pt-6 flex items-center justify-center gap-3 sm:gap-5 px-4">
          <span className="hidden sm:block w-14 md:w-24 h-[2px] bg-[#a29142]/70" aria-hidden />
          <div className="bg-white/95 px-6 sm:px-11 py-2 sm:py-2.5 shadow-[0_10px_28px_rgba(17,18,60,0.12)] border-b-2 border-r-2 border-[#e9d319] -skew-x-12">
            <h2 className="skew-x-12 font-display italic font-black text-xl sm:text-3xl md:text-[34px] uppercase tracking-tight leading-none flex items-baseline gap-2">
              <span className="text-[#11123c]">MEET THE</span>
              <span className="text-[#1B4193]">SQUAD</span>
            </h2>
          </div>
          <span className="hidden sm:block w-14 md:w-24 h-[2px] bg-[#a29142]/70" aria-hidden />
        </div>

        {/* 3-Player Stage: Small Distant Side Players Wide Apart + Large Focused Center Captain/Hero */}
        <div className="relative z-10 container-site max-w-7xl mx-auto px-12 sm:px-20 lg:px-24 pt-2 pb-4 sm:pb-5 flex items-end justify-center md:justify-between flex-1">
          {/* LEFT SIDE PLAYER (Smaller & Set Back on Pitch with Clear Gap) */}
          {leftPlayer ? (
            <button
              type="button"
              onClick={prev}
              className="hidden md:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-90 hover:opacity-100 -translate-y-16 lg:-translate-y-24 shrink-0"
              title={`${leftPlayer.name} — ${leftPlayer.position || leftPlayer.squadTier}`}
            >
              <div className="relative w-28 lg:w-36 h-[175px] lg:h-[225px] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={leftPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={leftPlayer.name}
                  fill
                  unoptimized
                  className="object-contain object-bottom drop-shadow-[0_10px_14px_rgba(17,18,60,0.22)]"
                  sizes="160px"
                />
              </div>
              <div className="w-20 h-2.5 rounded-full bg-black/15 blur-xs -mt-1" aria-hidden />
            </button>
          ) : (
            <div className="hidden md:block w-28 lg:w-36 shrink-0" />
          )}

          {/* CENTER HERO PLAYER (Large Focal Foreground) */}
          <div
            key={centerPlayer.id}
            className="relative flex flex-col items-center z-20 mx-auto"
            style={{ animation: "heroFadeUp 0.35s ease forwards" }}
          >
            <div className="relative w-60 sm:w-72 md:w-[330px] lg:w-[380px] h-[290px] sm:h-[360px] md:h-[410px] lg:h-[450px]">
              <Image
                src={centerPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                alt={centerPlayer.name}
                fill
                priority
                unoptimized
                className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(17,18,60,0.34)]"
                sizes="(max-width: 640px) 260px, 380px"
              />
            </div>

            {/* Center Angled Nameplate */}
            <div className="relative z-30 -mt-5 -skew-x-12 bg-[#11123c] border-2 border-[#e9d319] px-6 sm:px-11 py-2 sm:py-2.5 shadow-2xl min-w-[235px] sm:min-w-[320px] max-w-[88vw] text-center">
              <h3 className="skew-x-12 font-display italic font-black text-base sm:text-2xl uppercase tracking-wide text-white leading-tight truncate">
                {centerPlayer.name || `Player #${centerPlayer.number}`}
              </h3>
              <div className="skew-x-12 flex items-center justify-center gap-2 mt-0.5">
                <span className="w-3 sm:w-4 h-[1.5px] bg-[#e9d319]" />
                <p className="font-display font-bold text-[10px] sm:text-xs uppercase tracking-[1.5px] sm:tracking-[2px] text-[#e9d319]">
                  {centerPlayer.position || centerPlayer.squadTier}
                  {isCenterCaptain ? " ( C )" : ""} · #{centerPlayer.number}
                </p>
                <span className="w-3 sm:w-4 h-[1.5px] bg-[#e9d319]" />
              </div>
              <div className="skew-x-12 mt-1 flex items-center justify-center gap-2.5 sm:gap-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white/75">
                <span>{centerPlayer.squadTier}</span>
                <span>•</span>
                <Link href="/contact" className="text-[#00B8E0] hover:text-[#e9d319]">
                  BOOK FREE TRIAL →
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PLAYER (Smaller & Set Back on Pitch with Clear Gap) */}
          {rightPlayer ? (
            <button
              type="button"
              onClick={next}
              className="hidden md:flex flex-col items-center group cursor-pointer focus:outline-none transition-all duration-300 opacity-90 hover:opacity-100 -translate-y-16 lg:-translate-y-24 shrink-0"
              title={`${rightPlayer.name} — ${rightPlayer.position || rightPlayer.squadTier}`}
            >
              <div className="relative w-28 lg:w-36 h-[175px] lg:h-[225px] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={rightPlayer.image || "/assets/imgs/clubs/Player1.jpeg"}
                  alt={rightPlayer.name}
                  fill
                  unoptimized
                  className="object-contain object-bottom drop-shadow-[0_10px_14px_rgba(17,18,60,0.22)]"
                  sizes="160px"
                />
              </div>
              <div className="w-20 h-2.5 rounded-full bg-black/15 blur-xs -mt-1" aria-hidden />
            </button>
          ) : (
            <div className="hidden md:block w-28 lg:w-36 shrink-0" />
          )}
        </div>

        {/* Square Brand Navigation Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous player"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next player"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 bg-[#1B4193] hover:bg-[#e9d319] text-white hover:text-[#11123c] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ChevronRight size={20} strokeWidth={2.5} />
        </button>

        {/* Bottom Player Selector Dots & Counter */}
        <div className="relative z-20 pb-3.5 sm:pb-4 flex flex-col items-center gap-1.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 px-4 max-w-xl">
            {players.map((p, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${p.name}`}
                  title={`${p.name} — ${p.position || p.squadTier}`}
                  className={`transition-all cursor-pointer rounded-full ${
                    isCurrent
                      ? "w-6 sm:w-7 h-2 sm:h-2.5 bg-[#1B4193]"
                      : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#11123c]/25 hover:bg-[#1B4193]/70"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#11123c]/70">
            {safeIndex + 1} / {count} • {activeBatchLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
