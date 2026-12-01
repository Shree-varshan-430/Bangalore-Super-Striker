"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";

const sisterClubs = [
  {
    tier: "FOUNDER & HQ",
    name: "Bangalore Super Strikers FC",
    detail: "KSFA Super Division & I-League 3rd Div Pathway",
    crest: "/assets/imgs/crests/bangalore-crest.png",
    href: "/about",
    external: false,
  },
  {
    tier: "SISTER CLUB",
    name: "Chennai Super Strikers FC",
    detail: "Tamil Nadu State Division League Squad",
    crest: "/assets/imgs/crests/chennai-crest.png",
    href: "/contact",
    external: false,
  },
  {
    tier: "SISTER CLUB",
    name: "Pondicherry Super Strikers FC",
    detail: "Pondicherry Super Division & Residential Hub",
    crest: "/assets/imgs/crests/pondicherry-crest.png",
    href: "/contact",
    external: false,
  },
  {
    tier: "GLOBAL & OUTREACH",
    name: "Super Strikers International",
    detail: "BSSFC Foundation & Overseas Development Pathway",
    crest: "/assets/imgs/crests/international-crest.png",
    href: "https://superstrikersinternational.com/",
    external: true,
  },
];

export default function CommunityAndClubs() {
  return (
    <section
      id="community-clubs"
      className="py-14 sm:py-20 bg-white border-b border-gray-200/80"
      aria-label="Community, BSSFC Foundation and Sister Clubs"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="section-subheading mb-1.5">FOUNDATION &amp; CLUB NETWORK</p>
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c]">
            COMMUNITY AND CLUBS
          </h2>
        </div>

        {/* Foundation Banner */}
        <div
          id="foundation"
          className="relative rounded-2xl overflow-hidden bg-[#11123c] text-white p-6 sm:p-9 mb-8 shadow-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#e9d319] text-[#11123c] flex items-center justify-center shrink-0">
                <HeartHandshake size={25} />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[2px] text-[#e9d319] mb-1">
                  BSSFC FOUNDATION
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white mb-2">
                  USING FOOTBALL AS A FORCE FOR GOOD
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Our Foundation creates grassroots access, funded youth scholarships, and community football clinics across Karnataka, Tamil Nadu, and Pondicherry.
                </p>
              </div>
            </div>

            <a
              href="https://superstrikersinternational.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#00B8E0] hover:bg-white text-[#11123c] font-black text-xs uppercase tracking-wider transition-all shrink-0"
            >
              <span>Visit Foundation</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Sister Clubs Row */}
        <div
          id="sister-clubs"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {sisterClubs.map((club) => {
            const cardContent = (
              <div className="h-full rounded-2xl p-6 bg-[#F8F9FC] border border-gray-200 hover:border-[#1B4193] hover:shadow-md transition-all flex flex-col items-center text-center justify-between">
                <div>
                  <span className="inline-block text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#11123c] text-[#e9d319] mb-4">
                    {club.tier}
                  </span>
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src={club.crest}
                      alt={club.name}
                      fill
                      className="object-contain"
                      sizes="96px"
                    />
                  </div>
                  <h4 className="font-display text-base font-black uppercase text-[#11123c] mb-1.5">
                    {club.name}
                  </h4>
                  <p className="text-xs text-[#696484] leading-relaxed">
                    {club.detail}
                  </p>
                </div>

                <span className="mt-4 text-[11px] font-black uppercase tracking-wider text-[#1B4193] inline-flex items-center gap-1">
                  <span>{club.external ? "Explore" : "Connect"}</span>
                  <ArrowUpRight size={13} />
                </span>
              </div>
            );

            return club.external ? (
              <a
                key={club.name}
                href={club.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {cardContent}
              </a>
            ) : (
              <Link key={club.name} href={club.href} className="block h-full">
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
