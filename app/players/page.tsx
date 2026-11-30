"use client";

import { useState, useEffect, useMemo } from "react";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import initialPlayersData from "@/content/players.json";
import initialCoachesData from "@/content/coaches.json";
import {
  getPositionCategory,
  POSITION_CATEGORIES,
  PositionCategory,
} from "@/lib/positions";
import { Shield, ShieldCheck, Compass, Flame, Users, Sparkles } from "lucide-react";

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

const positionIcons: Record<PositionCategory, typeof Shield> = {
  Goalkeeper: Shield,
  Defender: ShieldCheck,
  Midfielder: Compass,
  Striker: Flame,
};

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

  // Filter players by cohort
  const cohortPlayers = useMemo(() => {
    if (selectedCohort === "ALL") return playersList;
    return playersList.filter((p) => p.category === selectedCohort);
  }, [selectedCohort, playersList]);

  // Cohort total counts
  const cohortCounts = useMemo(() => ({
    ALL: playersList.length,
    "SENIOR SQUAD": playersList.filter((p) => p.category === "SENIOR SQUAD").length,
    "DEVELOPMENT SQUAD": playersList.filter((p) => p.category === "DEVELOPMENT SQUAD").length,
    "YOUTH ACADEMY": playersList.filter((p) => p.category === "YOUTH ACADEMY").length,
  }), [playersList]);

  // Position counts within active cohort
  const positionCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: cohortPlayers.length,
      Goalkeeper: 0,
      Defender: 0,
      Midfielder: 0,
      Striker: 0,
    };
    cohortPlayers.forEach((p) => {
      const posCat = getPositionCategory(p.position);
      counts[posCat] = (counts[posCat] || 0) + 1;
    });
    return counts;
  }, [cohortPlayers]);

  // Group active cohort players by canonical position
  const groupedByPosition = useMemo(() => {
    const groups: Record<PositionCategory, PlayerItem[]> = {
      Goalkeeper: [],
      Defender: [],
      Midfielder: [],
      Striker: [],
    };
    cohortPlayers.forEach((p) => {
      const posCat = getPositionCategory(p.position);
      groups[posCat].push(p);
    });
    return groups;
  }, [cohortPlayers]);

  return (
    <>
      <PageHero
        title="Players Roster"
        backgroundImage="/assets/imgs/clubs/team-2.jpg"
        crumbs={[{ label: "Players" }]}
      />

      <section className="py-14 sm:py-20 bg-gray-50/50" aria-label="Official Players Roster">
        <div className="container-site max-w-7xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] px-3.5 py-1 rounded-md mb-3 inline-block font-sans bg-[#e9d319] text-[#11123c]">
              BANGALORE SUPER STRIKERS FC
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#11123c] mb-3">
              OFFICIAL SQUAD ROSTER
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-sans">
              Our registered squad athletes represent BSSFC across senior state leagues, youth cup circuits, and national pathway tournaments categorized by tactical role.
            </p>
          </div>

          {/* Level 1: Squad Category Filter Tabs */}
          <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-gray-200 mb-6">
            <div className="flex items-center gap-2 mb-2.5 px-2">
              <Users className="w-4 h-4 text-[#1B4193]" />
              <span className="text-[11px] font-black uppercase tracking-widest text-gray-500 font-sans">
                Select Squad Category
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(["ALL", "SENIOR SQUAD", "DEVELOPMENT SQUAD", "YOUTH ACADEMY"] as Cohort[]).map((tab) => {
                const isActive = selectedCohort === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setSelectedCohort(tab);
                    }}
                    className={`py-3 px-3 rounded-xl text-center transition-all duration-200 font-sans cursor-pointer ${
                      isActive
                        ? "bg-[#11123c] text-white shadow-md ring-2 ring-[#e9d319]/40"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-150"
                    }`}
                  >
                    <div className="font-display font-black text-xs sm:text-sm uppercase tracking-wide">
                      {tab === "ALL" ? "All Squads" : tab}
                    </div>
                    <div className={`text-[10px] font-bold mt-0.5 ${isActive ? "text-[#e9d319]" : "text-gray-400"}`}>
                      {cohortCounts[tab]} Registered
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level 2: Tactical Position Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-14">
            <button
              onClick={() => setSelectedPosition("ALL")}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                selectedPosition === "ALL"
                  ? "bg-[#1B4193] text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-xs"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>All Positions</span>
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">
                {positionCounts["ALL"]}
              </span>
            </button>

            {POSITION_CATEGORIES.map((cat) => {
              const Icon = positionIcons[cat.key];
              const count = positionCounts[cat.key] || 0;
              const isActive = selectedPosition === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedPosition(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? "bg-[#1B4193] text-white shadow-md ring-2 ring-[#1B4193]/30"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-xs"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: isActive ? "#e9d319" : cat.accentColor }} />
                  <span>{cat.label}</span>
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Position Sections Display */}
          {selectedPosition === "ALL" ? (
            /* ALL POSITIONS: Grouped by Position Sections */
            <div className="space-y-12 sm:space-y-16">
              {POSITION_CATEGORIES.map((catMeta) => {
                const players = groupedByPosition[catMeta.key];
                if (players.length === 0) return null;
                const Icon = positionIcons[catMeta.key];

                return (
                  <div
                    key={catMeta.key}
                    id={`pos-${catMeta.key.toLowerCase()}`}
                    className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm transition-all"
                  >
                    {/* Position Section Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-gray-100 gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs"
                          style={{ backgroundColor: `${catMeta.accentColor}15`, color: catMeta.accentColor }}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#11123c]">
                              {catMeta.label}
                            </h3>
                            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-[#11123c] font-sans">
                              {players.length} {players.length === 1 ? "Athlete" : "Athletes"}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5 max-w-2xl">
                            {catMeta.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest font-sans">
                          {selectedCohort === "ALL" ? "All Cohorts" : selectedCohort}
                        </span>
                      </div>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
                      {players.map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* SINGLE POSITION FILTERED VIEW */
            (() => {
              const catMeta = POSITION_CATEGORIES.find((c) => c.key === selectedPosition)!;
              const players = groupedByPosition[selectedPosition];
              const Icon = positionIcons[selectedPosition];

              return (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
                  {/* Position Section Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-gray-100 gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs"
                        style={{ backgroundColor: `${catMeta.accentColor}15`, color: catMeta.accentColor }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#11123c]">
                            {catMeta.label}
                          </h3>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-[#11123c] font-sans">
                            {players.length} {players.length === 1 ? "Athlete" : "Athletes"}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 font-sans mt-0.5 max-w-2xl">
                          {catMeta.description}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedPosition("ALL")}
                      className="text-xs font-black uppercase tracking-wider text-[#1B4193] hover:underline self-start sm:self-center"
                    >
                      ← View All Positions
                    </button>
                  </div>

                  {players.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                      <Icon className="w-10 h-10 mx-auto mb-3 opacity-40" />
                      <p className="text-sm font-bold">No {catMeta.label} currently registered in this squad.</p>
                      <button
                        onClick={() => setSelectedCohort("ALL")}
                        className="mt-3 text-xs font-black text-[#1B4193] uppercase tracking-wider hover:underline"
                      >
                        Show across all squads
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
                      {players.map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })()
          )}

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
                className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-sm inline-block font-sans"
                style={{
                  backgroundColor: catMeta.accentColor,
                  color: "#ffffff",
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
              className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded inline-block font-sans"
              style={{
                background: tierColors[player.squadTier] ?? "#1B4193",
                color: "#fff",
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
