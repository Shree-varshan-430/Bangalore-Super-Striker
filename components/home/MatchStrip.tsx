"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, X } from "lucide-react";
import initialFixtures from "@/content/fixtures.json";

interface FixturesState {
  lastResult: {
    competition: string;
    date: string;
    homeTeam: string;
    homeScore: number;
    awayTeam: string;
    awayScore: number;
  };
  nextMatch?: {
    opponent?: string;
    date?: string;
    competition?: string;
  };
  broadcast?: {
    venue?: string;
    channel?: string;
    poster?: string;
  };
}

export default function MatchStrip() {
  const [fixtures, setFixtures] = useState<FixturesState>(initialFixtures as FixturesState);
  const [posterModalOpen, setPosterModalOpen] = useState(false);

  useEffect(() => {
    async function loadFreshFixtures() {
      try {
        const res = await fetch("/api/admin/results");
        if (res.ok) {
          const data = await res.json();
          if (data && data.lastResult) {
            setFixtures(data);
          }
        }
      } catch {
        // Fallback to static JSON
      }
    }
    loadFreshFixtures();
  }, []);

  useEffect(() => {
    if (!posterModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPosterModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [posterModalOpen]);

  const { lastResult, nextMatch, broadcast } = fixtures;
  const posterUrl = broadcast?.poster?.trim() || "";

  return (
    <>
      <section
        className="relative z-30 max-w-5xl mx-auto px-4 -mt-14 sm:-mt-20 mb-8"
        aria-label="Match strip — Latest result and next match"
      >
        <div className="bg-white rounded-none shadow-[0_15px_40px_rgba(0,0,0,0.18)] grid grid-cols-1 md:grid-cols-12 overflow-hidden border border-gray-100">
          {/* Left Column: LATEST RESULTS */}
          <div className="md:col-span-4 p-6 sm:p-7 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200">
            <h3 className="text-xs sm:text-sm font-black uppercase tracking-[2px] text-[#11123c] mb-4 font-display">
              LATEST RESULTS
            </h3>

            <div className="flex items-center justify-center gap-4 my-1">
              <div className="relative w-10 h-10 shrink-0">
                <Image
                  src="/assets/imgs/crests/bangalore-crest.png"
                  alt={lastResult.homeTeam}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="font-display text-2xl sm:text-3xl font-black text-[#11123c] tracking-tight">
                {lastResult.homeScore} - {lastResult.awayScore}
              </div>

              <div className="relative w-10 h-10 shrink-0 flex items-center justify-center bg-gray-100 rounded-full text-xs font-black text-[#11123c] border border-gray-300">
                {lastResult.awayTeam ? lastResult.awayTeam.slice(0, 2).toUpperCase() : "OP"}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-150 w-full flex flex-col items-center">
              <span className="text-[11px] font-bold text-[#D0202A] tracking-wider">
                {lastResult.date}
              </span>
              <span className="text-[10px] font-semibold text-[#696484] uppercase tracking-wider mt-0.5 line-clamp-1">
                {lastResult.competition}
              </span>
            </div>
          </div>

          {/* Center Column: NEXT MATCH */}
          <div className="md:col-span-4 p-6 sm:p-7 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200 bg-white">
            <h3 className="text-xs sm:text-sm font-black uppercase tracking-[2px] text-[#11123c] mb-4 font-display">
              NEXT MATCH
            </h3>

            <div className="font-display text-lg sm:text-xl font-black text-[#11123c] tracking-wider my-auto uppercase">
              {nextMatch?.opponent || "TBA"}
            </div>

            <p className="text-[10px] font-semibold text-[#696484] tracking-wider mt-4 uppercase">
              {nextMatch?.date || "FIXTURE TO BE ANNOUNCED"}
            </p>
          </div>

          {/* Right Column: UPLOADED POSTER (WITH CORNER EYE ICON & POPUP) OR TBA FALLBACK */}
          {posterUrl ? (
            <button
              type="button"
              onClick={() => setPosterModalOpen(true)}
              aria-label="View matchday poster"
              className="md:col-span-4 relative min-h-[190px] sm:min-h-[210px] bg-[#11123C] overflow-hidden group cursor-pointer focus:outline-none"
            >
              <Image
                src={posterUrl}
                alt="Matchday Poster"
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 350px"
              />
              {/* Subtle top-right corner Eye icon */}
              <span
                className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#11123C]/85 group-hover:bg-[#e9d319] text-[#e9d319] group-hover:text-[#11123C] border border-white/20 flex items-center justify-center shadow-lg transition-colors"
                aria-hidden
              >
                <Eye size={16} />
              </span>
            </button>
          ) : (
            <div
              className="md:col-span-4 p-6 sm:p-7 flex flex-col items-center justify-center text-center text-white"
              style={{ background: "#25265e" }}
            >
              <span className="font-display text-xl sm:text-2xl font-black tracking-widest text-white uppercase select-none">
                {broadcast?.venue || "TBA"}
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-white/70 uppercase mt-2">
                {broadcast?.channel || "STADIUM & BROADCAST"}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Poster Lightbox Modal */}
      {posterModalOpen && posterUrl && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPosterModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Matchday Poster Preview"
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#11123C] rounded-2xl overflow-hidden shadow-2xl border border-white/15 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterModalOpen(false)}
              aria-label="Close poster popup"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-[#e9d319] text-white hover:text-[#11123C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="relative w-full h-[75vh] bg-black">
              <Image
                src={posterUrl}
                alt="Matchday Poster Full View"
                fill
                unoptimized
                className="object-contain"
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
