"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, IndianRupee, ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import batchesData from "@/content/batches.json";

export default function BatchFinder() {
  const { centres, ageGroups } = batchesData;
  const [selectedAge, setSelectedAge] = useState(ageGroups[1]?.id || "U9");
  const [selectedCentre, setSelectedCentre] = useState(centres[0]?.id || "attibele");

  const activeAge = ageGroups.find((a) => a.id === selectedAge) || ageGroups[0];
  const activeCentre = centres.find((c) => c.id === selectedCentre) || centres[0];

  const whatsappMsg = encodeURIComponent(
    `Hello BSSFC, I'm looking for batch timings and fee details for ${activeAge.label} at ${activeCentre.name}.`
  );

  return (
    <section
      id="find-batch"
      className="py-14 sm:py-20 bg-white border-b border-gray-200/80"
      aria-label="Find your batch"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="section-subheading mb-1.5">TIMINGS &amp; FEES BY CENTRE</p>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c]">
              FIND YOUR BATCH
            </h2>
          </div>
          <p className="text-sm text-[#696484] max-w-md font-sans">
            Pick your child&apos;s age group and preferred Bangalore ground to check weekly timings, curriculum focus, and fee plans.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Age & Centre Selectors */}
          <div className="lg:col-span-6 bg-[#F8F9FC] border border-gray-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6">
            {/* Step 1: Age group */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#11123c] mb-3">
                1. Select Age Group
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ageGroups.map((age) => {
                  const active = age.id === selectedAge;
                  return (
                    <button
                      key={age.id}
                      type="button"
                      onClick={() => setSelectedAge(age.id)}
                      className={`px-3 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer border text-center ${
                        active
                          ? "bg-[#11123c] text-[#e9d319] border-[#11123c] shadow-md"
                          : "bg-white text-[#11123c] border-gray-200 hover:border-[#1B4193]"
                      }`}
                    >
                      {age.id}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs font-semibold text-[#1B4193] mt-2.5">
                {activeAge.label}
              </p>
            </div>

            {/* Step 2: Centre */}
            <div>
              <label
                htmlFor="batch-centre-select"
                className="block text-xs font-black uppercase tracking-wider text-[#11123c] mb-3"
              >
                2. Select Bangalore Centre
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {centres.map((centre) => {
                  const active = centre.id === selectedCentre;
                  return (
                    <button
                      key={centre.id}
                      type="button"
                      onClick={() => setSelectedCentre(centre.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9d319] ${
                        active
                          ? "bg-[#1B4193] text-white border-[#1B4193] shadow-md"
                          : "bg-white text-[#11123c] border-gray-200 hover:border-[#1B4193]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-black text-xs uppercase tracking-wide">
                          {centre.shortName}
                        </span>
                        {active && <CheckCircle2 size={14} className="text-[#e9d319] shrink-0" />}
                      </div>
                      <p
                        className={`text-[11px] mt-1 line-clamp-1 ${
                          active ? "text-white/80" : "text-gray-500"
                        }`}
                      >
                        {centre.area}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Matching Timings, Fees & Trial CTA */}
          <div className="lg:col-span-6 bg-[#11123c] text-white rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9d319] text-[#11123c] text-[10px] font-black uppercase tracking-wider mb-4">
                <span>{activeAge.label}</span>
                <span>•</span>
                <span>{activeCentre.shortName}</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-2">
                {activeCentre.name}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mb-5 leading-relaxed">
                {activeAge.focus}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="bg-white/10 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-[#e9d319] text-[10px] font-black uppercase tracking-wider mb-1">
                    <Calendar size={13} />
                    <span>Training Days</span>
                  </div>
                  <p className="text-xs font-semibold text-white">{activeAge.days}</p>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-[#e9d319] text-[10px] font-black uppercase tracking-wider mb-1">
                    <Clock size={13} />
                    <span>Session Timings</span>
                  </div>
                  <p className="text-xs font-semibold text-white">{activeAge.timings}</p>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-[#00B8E0] text-[10px] font-black uppercase tracking-wider mb-1">
                    <MapPin size={13} />
                    <span>Ground &amp; Surface</span>
                  </div>
                  <p className="text-xs font-semibold text-white">{activeCentre.surface}</p>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-[#00B8E0] text-[10px] font-black uppercase tracking-wider mb-1">
                    <IndianRupee size={13} />
                    <span>Fees &amp; Trial</span>
                  </div>
                  <p className="text-xs font-semibold text-white">{activeAge.feeSummary}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/15">
              <Link
                href={`/contact?age=${encodeURIComponent(activeAge.id)}&centre=${encodeURIComponent(
                  activeCentre.id
                )}#book-trial`}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123c] font-black text-xs uppercase tracking-wider transition-all"
              >
                <span>Book free trial ({activeAge.id})</span>
                <ArrowRight size={15} />
              </Link>

              <a
                href={`https://wa.me/919739869535?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-sm bg-[#25D366] hover:bg-[#1ebe5b] text-white font-black text-xs uppercase tracking-wider transition-all"
              >
                <MessageCircle size={15} />
                <span>Timings &amp; Fee Card</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
