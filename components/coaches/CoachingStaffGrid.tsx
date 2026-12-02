"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award } from "lucide-react";

export interface CoachRecord {
  id: number;
  name: string;
  role: string;
  department: string;
  credential: string;
  image: string;
  bio: string;
  order: number;
}

interface CoachingStaffGridProps {
  initialCoaches: CoachRecord[];
}

export default function CoachingStaffGrid({ initialCoaches }: CoachingStaffGridProps) {
  const [coaches, setCoaches] = useState<CoachRecord[]>(initialCoaches);

  useEffect(() => {
    async function loadFreshCoaches() {
      try {
        const res = await fetch("/api/admin/coaches", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setCoaches(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
          }
        }
      } catch (err) {
        // Fallback to initial
      }
    }
    loadFreshCoaches();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
      {coaches.map((coach) => (
        <div
          key={coach.id}
          className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-200 hover:border-[#1B4193] transition-all duration-300 bg-white flex flex-col justify-between"
        >
          {/* Image Container with Aspect Ratio */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-gray-50/80 via-white to-gray-100/60 flex items-end justify-center">
            <Image
              src={coach.image}
              alt={`${coach.name} - ${coach.role}`}
              fill
              className="object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />

            {/* Transparent bar for name with blue color on hover */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-black/60 backdrop-blur-md border-t border-white/10 group-hover:bg-[#1B4193] transition-colors duration-300 flex flex-col justify-end text-center">
              <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[2px] text-[#e9d319] group-hover:text-white/90 transition-colors mb-1 font-sans">
                {coach.role}
              </span>
              <h3 className="font-display font-black text-lg sm:text-xl uppercase text-white tracking-wide transition-colors">
                {coach.name}
              </h3>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 flex flex-col flex-1 justify-between bg-white border-t border-gray-100">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#8c7800] mb-3 font-black font-sans">
                <Award size={15} className="shrink-0 text-[#e9d319]" />
                <span>{coach.credential || "AIFF Certified Coach"}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 font-sans">
                {coach.bio}
              </p>
            </div>

            <Link
              href="/contact"
              className="btn-dark text-[11px] w-full justify-center py-2.5 font-sans"
            >
              TRAIN WITH US
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
