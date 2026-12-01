"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import initialPlayersData from "@/content/players.json";
import SquadShowcaseCarousel from "@/components/players/SquadShowcaseCarousel";
import {
  getPositionCategory,
  POSITION_CATEGORIES,
  PositionCategory,
} from "@/lib/positions";

type Cohort = "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
type PositionFilter = "ALL" | PositionCategory;

export interface PlayerItem {
  id: number;
  name: string;
  number: string;
  isCaptain?: boolean;
  squadTier: string;
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  position?: string;
  bio?: string;
  nationality?: string;
  image: string;
}

const SQUAD_TABS: Cohort[] = ["SENIOR SQUAD", "DEVELOPMENT SQUAD", "YOUTH ACADEMY"];

export default function PlayersPage() {
  const [selectedCohort, setSelectedCohort] = useState<Cohort>("SENIOR SQUAD");
  const [selectedPosition, setSelectedPosition] = useState<PositionFilter>("ALL");
  const [playersList, setPlayersList] = useState<PlayerItem[]>(
    initialPlayersData as PlayerItem[]
  );

  useEffect(() => {
    async function fetchFreshPlayers() {
      try {
        const resP = await fetch("/api/admin/players");
        if (resP.ok) {
          const pData = await resP.json();
          if (Array.isArray(pData) && pData.length > 0) {
            setPlayersList(pData);
          }
        }
      } catch {
        // Fallback to initial static JSON
      }
    }
    fetchFreshPlayers();
  }, []);

  const cohortCounts = useMemo(
    () => ({
      "SENIOR SQUAD": playersList.filter((p) => p.category === "SENIOR SQUAD").length,
      "DEVELOPMENT SQUAD": playersList.filter((p) => p.category === "DEVELOPMENT SQUAD")
        .length,
      "YOUTH ACADEMY": playersList.filter((p) => p.category === "YOUTH ACADEMY").length,
    }),
    [playersList]
  );

  const showcasePlayers = useMemo(() => {
    return playersList.filter((p) => {
      const matchCohort = p.category === selectedCohort;
      const matchPos =
        selectedPosition === "ALL" || getPositionCategory(p.position) === selectedPosition;
      return matchCohort && matchPos;
    });
  }, [playersList, selectedCohort, selectedPosition]);

  return (
    <>
      {/* Full-Page Squad Section directly clearing fixed header */}
      <section
        className="pt-[142px] sm:pt-[150px] bg-white min-h-screen flex flex-col justify-between overflow-x-hidden"
        aria-label="Teams Squad Showcase"
      >
        {/* Top Centered Squad Batch Tabs + Position Filter */}
        <div className="container-site max-w-6xl mx-auto px-3 sm:px-6 text-center mb-3 sm:mb-5">
          {/* Line + Wordings Header */}
          <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3 mb-2 sm:mb-3">
            <span className="w-6 sm:w-8 h-[2px] bg-[#e9d319]" aria-hidden />
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[2px] sm:tracking-[2.5px] text-[#11123c] font-sans">
              BANGALORE SUPER STRIKERS FC
            </span>
          </div>

          {/* Underlined Team Batch Tabs (NO "All Squads") */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-10 mb-3 sm:mb-4">
            {SQUAD_TABS.map((tab) => {
              const isActive = selectedCohort === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCohort(tab)}
                  className={`pb-1.5 sm:pb-2 font-display font-black text-xs sm:text-xl md:text-2xl uppercase tracking-wide transition-all duration-200 cursor-pointer border-b-2 ${
                    isActive
                      ? "text-[#1B4193] border-[#1B4193]"
                      : "text-gray-500 border-transparent hover:text-[#11123c]"
                  }`}
                >
                  {tab}
                  <span className="ml-1 text-[10px] sm:text-xs font-bold align-middle text-gray-400">
                    ({cohortCounts[tab]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Position Filter Bar (All Positions / Strikers / Midfielders / Defenders / Goalkeepers) */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-7">
            <button
              type="button"
              onClick={() => setSelectedPosition("ALL")}
              className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer py-1 ${
                selectedPosition === "ALL"
                  ? "text-[#11123c]"
                  : "text-gray-400 hover:text-[#11123c]"
              }`}
            >
              <span
                className={`w-4 h-[2px] ${
                  selectedPosition === "ALL" ? "bg-[#e9d319]" : "bg-transparent"
                }`}
              />
              All Positions
            </button>
            {POSITION_CATEGORIES.map((cat) => {
              const active = selectedPosition === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedPosition(cat.key)}
                  className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer py-1 ${
                    active ? "text-[#11123c]" : "text-gray-400 hover:text-[#11123c]"
                  }`}
                >
                  <span
                    className={`w-4 h-[2px] ${
                      active ? "bg-[#e9d319]" : "bg-transparent"
                    }`}
                  />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Page Football Stadium Squad Showcase */}
        <SquadShowcaseCarousel
          players={showcasePlayers}
          activeBatchLabel={selectedCohort}
        />

        {/* Compact Trials CTA Strip at Bottom */}
        <div className="bg-[#11123c] text-white py-10 px-4 text-center">
          <div className="container-site max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2.5 mb-1">
                <span className="w-6 h-[2px] bg-[#e9d319]" aria-hidden />
                <span className="text-[10px] font-black uppercase tracking-[2.5px] text-[#e9d319]">
                  TRIALS &amp; SCOUTING
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight">
                Want to Join a BSSFC Squad?
              </h3>
            </div>
            <Link
              href="/contact"
              className="px-7 py-3 bg-[#e9d319] hover:bg-white text-[#11123c] font-black text-xs uppercase tracking-widest rounded-sm transition-colors shrink-0"
            >
              Book Free Trial →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
