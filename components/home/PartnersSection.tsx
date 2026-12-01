"use client";

import Image from "next/image";
import Link from "next/link";
import { Handshake, ArrowRight } from "lucide-react";

const sponsorLogos = [
  { name: "Anthem Biosciences", src: "/assets/imgs/partners/sponsor-anthem-biosciences.jpg", tag: "Official Sponsor" },
  { name: "FITON 24/7 Sports", src: "/assets/imgs/partners/venue-fiton-sports.jpg", tag: "Venue Partner" },
  { name: "DLFA Football Arena", src: "/assets/imgs/partners/venue-dlf.png", tag: "Venue Partner" },
  { name: "Community Sports Arena", src: "/assets/imgs/partners/venue-community-arena.jpg", tag: "Venue Partner" },
  { name: "MIRS Residential School", src: "/assets/imgs/partners/residential-mirs.jpg", tag: "Residential Partner" },
  { name: "BGS International Residential", src: "/assets/imgs/partners/residential-bgs.png", tag: "Residential Partner" },
  { name: "MGS Residential School", src: "/assets/imgs/partners/residential-mgs.jpg", tag: "Residential Partner" },
  { name: "Pondicherry Broadcast", src: "/assets/imgs/partners/media-pb.jpg", tag: "Media Partner" },
];

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="py-12 sm:py-16 bg-[#F8F9FC] border-b border-gray-200/80"
      aria-label="Sponsors and Partners"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="section-subheading mb-1">CLUB SPONSORS &amp; PARTNERS</p>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#11123c]">
              BACKED BY LEADING PARTNERS
            </h2>
          </div>

          <Link
            href="/contact?type=sponsor#book-trial"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#11123c] hover:bg-[#1B4193] text-[#e9d319] font-black text-xs uppercase tracking-wider transition-all shrink-0"
          >
            <Handshake size={15} />
            <span>Sponsor Enquiry</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Compact Logo Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {sponsorLogos.map((partner) => (
            <div
              key={partner.name}
              title={`${partner.name} — ${partner.tag}`}
              className="h-20 rounded-xl border border-gray-200 bg-white p-2.5 flex items-center justify-center shadow-xs hover:border-[#1B4193] transition-colors"
            >
              <div className="relative w-full h-full">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  className="object-contain p-1"
                  sizes="140px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
