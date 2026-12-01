"use client";

import Link from "next/link";
import { GraduationCap, ArrowRight, TrendingUp } from "lucide-react";
import programsData from "@/content/programs.json";

const ageProgression =
  programsData.find((p) => p.slug === "agewise_progression")?.ageGroups || [];

export default function PlayerPathway() {
  return (
    <section
      id="player-pathway"
      className="py-14 sm:py-20 bg-white border-b border-gray-200/80"
      aria-label="Player pathway from U7 to Senior"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-subheading mb-1.5">AGE-WISE DEVELOPMENT</p>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c]">
              PLAYER PATHWAY (U7 TO SENIOR)
            </h2>
          </div>
          <Link
            href="/agewise_progression"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1B4193] hover:text-[#11123c]"
          >
            <TrendingUp size={15} />
            <span>Full Age-Wise Curriculum</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 8-Stage Progression Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {ageProgression.map((stage, idx) => (
            <div
              key={stage.band}
              className="rounded-xl p-4 sm:p-5 border border-gray-200 bg-[#F8F9FC] hover:border-[#1B4193] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-display text-sm sm:text-base font-black uppercase text-[#11123c]">
                    {stage.band}
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#11123c] text-[#e9d319]">
                    {stage.age}
                  </span>
                </div>
                <p className="text-xs text-[#696484] leading-relaxed">{stage.focus}</p>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#00B8E0] mt-3">
                Stage 0{idx + 1}
              </p>
            </div>
          ))}
        </div>

        {/* School & University Scholarship Banner */}
        <div className="rounded-2xl bg-[#11123c] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-xl bg-[#e9d319] text-[#11123c] flex items-center justify-center shrink-0">
              <GraduationCap size={26} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[2px] text-[#e9d319] mb-1">
                20+ Partner Campuses &amp; Residential Tie-Ups
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white mb-2">
                School &amp; University Football Scholarships
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Dedicated merit and need-based football scholarships with partner institutions including MIRS, MGS, and BGS — allowing athletes to combine full academics with state and national competition.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/school_university"
              className="px-6 py-3 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123c] font-black text-xs uppercase tracking-wider transition-all"
            >
              Scholarship Program
            </Link>
            <Link
              href="/contact#book-trial"
              className="px-5 py-3 rounded-sm border border-white/30 hover:border-[#e9d319] text-white hover:text-[#e9d319] font-black text-xs uppercase tracking-wider transition-all"
            >
              Apply for Trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
