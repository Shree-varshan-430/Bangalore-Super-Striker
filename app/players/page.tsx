"use client";

import { useState, useEffect, useMemo } from "react";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import initialPlayersData from "@/content/players.json";
import initialCoachesData from "@/content/coaches.json";
import SquadShowcaseCarousel from "@/components/players/SquadShowcaseCarousel";
import {
  getPositionCategory,
  POSITION_CATEGORIES,
  PositionCategory,
} from "@/lib/positions";

type Cohort = "ALL" | "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
type PositionFilter = "ALL" | PositionCategory;

export interface PlayerItem {
  id: number;
  name: string;
  number: string;
  squadTier: string;
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  position?: string;
  bio?: string;
  nationality?: string;
  image: string;
}

export interface CoachItem {
  id: number;
  name: string;
  role: string;
  department?: string;
  credential?: string;
  image: string;
  bio?: string;
  order?: number;
}

const tierColors: Record<string, string> = {
  "Senior First Team": "#1B4193",
  "Development Squad": "#16a34a",
  "Youth Academy": "#b45309",
};

const BATCH_CONFIG: {
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  label: string;
  subtitle: string;
}[] = [
  {
    category: "SENIOR SQUAD",
    label: "SENIOR SQUAD",
    subtitle: "Senior State Leagues & Elite Tier",
  },
  {
    category: "DEVELOPMENT SQUAD",
    label: "DEVELOPMENT SQUAD",
    subtitle: "U19 - U21 Competitive Match Circuits",
  },
  {
    category: "YOUTH ACADEMY",
    label: "YOUTH ACADEMY",
    subtitle: "Grassroots & AIFF Youth League Pathways",
  },
];

export default function PlayersPage() {
  const [selectedCohort, setSelectedCohort] = useState<Cohort>("ALL");
  const [selectedPosition, setSelectedPosition] = useState<PositionFilter>("ALL");
  const [playersList, setPlayersList] = useState<PlayerItem[]>(initialPlayersData as PlayerItem[]);
  const [coachesList, setCoachesList] = useState<CoachItem[]>(initialCoachesData as CoachItem[]);

  useEffect(() => {
    async function fetchFreshData() {
      try {
        const [resP, resC] = await Promise.all([
          fetch("/api/admin/players"),
          fetch("/api/admin/coaches"),
        ]);
        if (resP.ok) {
          const pData = await resP.json();
          if (Array.isArray(pData) && pData.length > 0) {
            setPlayersList(pData);
          }
        }
        if (resC.ok) {
          const cData = await resC.json();
          if (Array.isArray(cData) && cData.length > 0) {
            setCoachesList(cData.sort((a: CoachItem, b: CoachItem) => (a.order || 0) - (b.order || 0)));
          }
        }
      } catch (err) {
        // Fallback to initial static JSON
      }
    }
    fetchFreshData();
  }, []);

  // Filter batches to display
  const batchesToDisplay = useMemo(() => {
    if (selectedCohort === "ALL") return BATCH_CONFIG;
    return BATCH_CONFIG.filter((b) => b.category === selectedCohort);
  }, [selectedCohort]);

  // Positions to display based on filter
  const positionsToDisplay = useMemo(() => {
    if (selectedPosition === "ALL") return POSITION_CATEGORIES;
    return POSITION_CATEGORIES.filter((p) => p.key === selectedPosition);
  }, [selectedPosition]);

  // Cohort total counts
  const cohortCounts = useMemo(() => ({
    ALL: playersList.length,
    "SENIOR SQUAD": playersList.filter((p) => p.category === "SENIOR SQUAD").length,
    "DEVELOPMENT SQUAD": playersList.filter((p) => p.category === "DEVELOPMENT SQUAD").length,
    "YOUTH ACADEMY": playersList.filter((p) => p.category === "YOUTH ACADEMY").length,
  }), [playersList]);

  // Filtered players for the RCB-style Spotlight Carousel
  const showcasePlayers = useMemo(() => {
    return playersList.filter((p) => {
      const matchCohort = selectedCohort === "ALL" || p.category === selectedCohort;
      const matchPos =
        selectedPosition === "ALL" || getPositionCategory(p.position) === selectedPosition;
      return matchCohort && matchPos;
    });
  }, [playersList, selectedCohort, selectedPosition]);

  return (
    <>
      <PageHero
        title="Players Roster"
        backgroundImage="/assets/imgs/clubs/team-2.jpg"
        crumbs={[{ label: "Teams & Squad" }]}
      />

      {/* Top Underlined Batch Tabs + Position Filter + RCB-Style Squad Showcase */}
      <section className="pt-10 sm:pt-14 bg-white" aria-label="Featured Squad Showcase">
        <div className="container-site max-w-6xl mx-auto px-4 sm:px-6 text-center mb-6">
          {/* Underlined Team Category Tabs (RCB MEN | WOMEN style) */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-5">
            {(["ALL", "SENIOR SQUAD", "DEVELOPMENT SQUAD", "YOUTH ACADEMY"] as Cohort[]).map((tab) => {
              const isActive = selectedCohort === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setSelectedCohort(tab)}
                  className={`pb-2 font-display font-black text-sm sm:text-xl md:text-2xl uppercase tracking-wide transition-all duration-200 cursor-pointer border-b-2 ${
                    isActive
                      ? "text-[#1B4193] border-[#1B4193]"
                      : "text-gray-500 border-transparent hover:text-[#11123c]"
                  }`}
                >
                  {tab === "ALL" ? "ALL SQUADS" : tab}
                  <span className="ml-1.5 text-xs font-bold align-middle text-gray-400">
                    ({cohortCounts[tab]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Clean Line + Wordings Position Filters */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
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

        {/* Full-Bleed RCB-Inspired Squad Spotlight Arena */}
        <SquadShowcaseCarousel
          players={showcasePlayers}
          activeBatchLabel={selectedCohort === "ALL" ? "ALL SQUADS" : selectedCohort}
        />
      </section>

      <section className="py-14 sm:py-20 bg-white" aria-label="Full Players Roster">
        <div className="container-site max-w-7xl mx-auto px-4 sm:px-6">

          {/* Full Roster Header with Line + Wordings */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span className="w-8 h-[2px] bg-[#e9d319]" aria-hidden />
              <span className="text-[11px] font-black uppercase tracking-[2.5px] text-[#11123c] font-sans">
                BANGALORE SUPER STRIKERS FC
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c] mb-2">
              FULL BATCH &amp; POSITION DIRECTORY
            </h2>
            <p className="text-sm text-gray-600 font-sans">
              Browse all registered players per batch organized across Strikers, Midfielders, Defenders, and Goalkeepers.
            </p>
          </div>

          {/* BATCH-WISE DISPLAY */}
          <div className="space-y-16 sm:space-y-24">
            {batchesToDisplay.map((batch) => {
              const batchPlayers = playersList.filter((p) => p.category === batch.category);

              return (
                <div key={batch.category} className="space-y-10 sm:space-y-12">
                  {/* Batch Header (only show when All Batches is selected or as section title) */}
                  <div className="border-b-2 border-[#11123c] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#1B4193] font-sans">
                        SQUAD BATCH
                      </span>
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-[#11123c]">
                        {batch.label}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-gray-500 font-sans">
                      {batchPlayers.length} Registered Players • {batch.subtitle}
                    </span>
                  </div>

                  {/* Positions for this Batch */}
                  <div className="space-y-10 sm:space-y-12 pl-0 sm:pl-2">
                    {positionsToDisplay.map((posMeta) => {
                      const playersInPos = batchPlayers.filter(
                        (p) => getPositionCategory(p.position) === posMeta.key
                      );

                      if (playersInPos.length === 0) return null;

                      return (
                        <div key={posMeta.key}>
                          {/* Heading Alone (No card wrapper, No icon, No subheading) */}
                          <div className="mb-5 flex items-center gap-3">
                            <h4 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#11123c]">
                              {posMeta.label}
                            </h4>
                            <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded bg-gray-100 text-[#11123c] font-sans">
                              {playersInPos.length}
                            </span>
                          </div>

                          {/* Players Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
                            {playersInPos.map((player) => (
                              <PlayerCard key={player.id} player={player} />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===== COACHES SECTION ===== */}
          <div className="mt-20 sm:mt-28 pt-16 border-t border-gray-200" id="coaches">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <span
                className="text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1 rounded-md shadow-xs mb-3 inline-block font-sans"
                style={{ background: "#e9d319", color: "#11123c" }}
              >
                TECHNICAL TEAM &amp; MENTORS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#11123c] mb-4">
                COACHES
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-sans">
                Our certified coaching staff guides player development with specialized training in tactical mastery, athletic conditioning, and game temperament.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {coachesList.map((coach) => (
                <div
                  key={coach.id}
                  className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-200 hover:border-[#1B4193] transition-all duration-300 bg-white flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-gray-50/80 via-white to-gray-100/60 flex items-end justify-center">
                    <Image
                      src={coach.image}
                      alt={coach.name}
                      fill
                      className="object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-black/60 backdrop-blur-md border-t border-white/10 group-hover:bg-[#1B4193] transition-colors duration-300 flex flex-col justify-end text-center">
                      <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[2px] text-[#e9d319] group-hover:text-white/90 transition-colors mb-1 font-sans">
                        {coach.role}
                      </span>
                      <h3 className="font-display font-black text-lg sm:text-xl uppercase text-white tracking-wide transition-colors">
                        {coach.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 sm:mt-24 bg-gradient-to-r from-[#11123c] to-[#1B4193] text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
            <div className="max-w-2xl mx-auto relative z-10">
              <p className="text-[#e9d319] text-xs font-black uppercase tracking-[3px] mb-2 font-sans">
                TRIALS &amp; SCOUTING
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight mb-4">
                WANT TO JOIN THE SUPERSTRIKER SQUAD?
              </h3>
              <p className="text-sm text-white/90 leading-relaxed font-sans mb-8">
                Official trials for Senior Men's, Women's, and Youth academy squads take place periodically across Bangalore, Pondicherry, Chennai, and the Nilgiris.
              </p>
              <Link
                href="/contact"
                className="bg-[#e9d319] text-[#11123c] hover:bg-white font-black text-xs uppercase px-8 py-3.5 transition-all duration-200 tracking-widest shadow-md inline-block rounded-xl"
              >
                REGISTER FOR TRIALS
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

// Subcomponent: Player Card
function PlayerCard({ player }: { player: PlayerItem }) {
  const posCat = getPositionCategory(player.position);
  const catMeta = POSITION_CATEGORIES.find((c) => c.key === posCat);

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#1B4193]/50 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Image — portrait card */}
        <div className="relative aspect-[3/3.8] w-full overflow-hidden bg-gray-100">
          <Image
            src={player.image || "/assets/imgs/clubs/Player1.jpeg"}
            alt={player.name || `BSSFC Player #${player.number}`}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 17vw"
          />

          {/* Dark gradient at bottom */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#11123c]/90 via-transparent to-transparent"
            aria-hidden
          />

          {/* Position Badge Top Left */}
          {catMeta && (
            <div className="absolute top-2 left-2">
              <span
                className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-sm inline-block font-sans text-white"
                style={{
                  backgroundColor: catMeta.accentColor,
                }}
              >
                {catMeta.badgeCode}
              </span>
            </div>
          )}

          {/* Jersey number — top right */}
          <div className="absolute top-2 right-2 font-display font-black text-2xl text-white/90 drop-shadow-md leading-none">
            #{player.number}
          </div>

          {/* Squad tier pill — bottom */}
          <div className="absolute bottom-2 left-2 right-2">
            <span
              className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded inline-block font-sans text-white"
              style={{
                background: tierColors[player.squadTier] ?? "#1B4193",
              }}
            >
              {player.squadTier}
            </span>
          </div>
        </div>

        {/* Player Name & Position */}
        <div className="p-2.5 pb-1">
          <h3 className="font-display font-black text-xs sm:text-sm uppercase text-[#11123c] truncate group-hover:text-[#1B4193] transition-colors">
            {player.name || `Player #${player.number}`}
          </h3>
          {player.position && (
            <p className="text-[10px] font-bold text-[#1B4193] uppercase tracking-wider truncate font-sans">
              {player.position}
            </p>
          )}
        </div>
      </div>

      {/* Card footer */}
      <div className="px-2.5 py-2 flex items-center justify-between border-t border-gray-100 mt-1">
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider font-sans">
          {player.nationality || "India"}
        </span>
        <Link
          href="/contact"
          className="text-[9px] font-black uppercase tracking-wider text-[#1B4193] hover:text-[#e9d319] transition-colors font-sans"
        >
          TRIALS →
        </Link>
      </div>
    </div>
  );
}
