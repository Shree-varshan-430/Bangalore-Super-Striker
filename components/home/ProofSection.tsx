"use client";

import Link from "next/link";
import { Trophy, Quote, ArrowRight, Medal } from "lucide-react";
import testimonialsData from "@/content/testimonials.json";
import tournamentsData from "@/content/tournaments.json";

const verifiedHonours = tournamentsData
  .filter((t) =>
    /winner|champion|semi|3rd|podium/i.test(t.result)
  )
  .slice(0, 6);

export default function ProofSection() {
  return (
    <section
      id="proof"
      className="py-14 sm:py-20 bg-[#F8F9FC] border-b border-gray-200/80"
      aria-label="Verified quotes and club honours"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-subheading mb-1.5">PARENTS, PLAYERS &amp; PODIUMS</p>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c]">
              VERIFIED PROOF &amp; HONOURS
            </h2>
          </div>

          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1B4193] hover:text-[#11123c]"
          >
            <Trophy size={15} />
            <span>View All {tournamentsData.length} Tournament Records</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Verified Parent Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#11123c]/5 text-[#1B4193] flex items-center justify-center">
                    <Quote size={17} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded bg-[#e9d319]/25 text-[#11123c]">
                    Verified {item.relation}
                  </span>
                </div>
                <p className="text-sm text-[#374151] leading-relaxed mb-5">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="font-display font-black text-base uppercase text-[#11123c]">
                  {item.name}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#00B8E0]">
                  {item.relation} · BSSFC Academy
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Real Honours Strip from content/tournaments.json */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-5">
            <h3 className="font-display text-lg font-black uppercase text-[#11123c] flex items-center gap-2">
              <Medal size={20} className="text-[#e9d319]" />
              <span>Real Competitive Honours</span>
            </h3>
            <span className="text-xs font-bold text-[#696484]">
              KSFA, TN State &amp; Youth Circuits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {verifiedHonours.map((honour) => (
              <div
                key={honour.id}
                className="rounded-xl p-4 bg-[#F8F9FC] border border-gray-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#11123c] text-[#e9d319]">
                      {honour.year}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#696484]">
                      {honour.ageGroup} · {honour.location}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-black uppercase text-[#11123c] leading-snug">
                    {honour.title}
                  </h4>
                </div>
                <p className="text-xs font-extrabold text-[#1B4193] mt-2">
                  {honour.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
