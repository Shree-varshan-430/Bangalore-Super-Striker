"use client";

import Link from "next/link";
import { Award, ShieldCheck, HeartPulse, Trophy, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Award,
    eyebrow: "AFC / AIFF Certified",
    title: "Verified Coach Licences",
    desc: "Every cohort from U7 to Senior is led by certified coaches following structured AIFF & KSFA training methodology with quarterly player reviews.",
    href: "/technical_team",
    cta: "Meet Our Coaches",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Official Member Club",
    title: "KSFA Affiliation",
    desc: "Registered Karnataka State Football Association club competing across official state divisions and federation-aligned youth development pathways.",
    href: "/about",
    cta: "About BSSFC",
  },
  {
    icon: HeartPulse,
    eyebrow: "On-Pitch Care",
    title: "Player Safety & Physio",
    desc: "Dedicated team physiotherapist, age-matched training groups, hydration protocols, and safe enclosed floodlit training venues.",
    href: "/academy_training",
    cta: "Training Standards",
  },
  {
    icon: Trophy,
    eyebrow: "Real Match Exposure",
    title: "Competitions Played",
    desc: "Regular competitive fixtures in KSFA Super & Youth Premier Leagues, DPDL, JFL, Thancos' Trophy, and I-League 3rd Division pathways.",
    href: "/achievements",
    cta: "View 36 Records",
  },
];

export default function WhyParentsChoose() {
  return (
    <section
      id="why-bssfc"
      className="py-14 sm:py-20 bg-[#F8F9FC] border-b border-gray-200/80"
      aria-label="Why parents choose BSSFC"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="section-subheading mb-1.5">STANDARDS &amp; CREDENTIALS</p>
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#11123c]">
            WHY PARENTS CHOOSE BSSFC
          </h2>
          <p className="text-sm text-[#696484] mt-2 font-sans">
            Verified coaching qualifications, official federation pathways, and match exposure built around safety and holistic discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#11123c] text-[#e9d319] flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#00B8E0] mb-1">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-display text-lg font-black uppercase text-[#11123c] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#696484] leading-relaxed mb-5">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1B4193] hover:text-[#11123c] transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
