import type { Metadata } from "next";
import HeroCarousel from "@/components/home/HeroCarousel";
import BatchFinder from "@/components/home/BatchFinder";
import WhyParentsChoose from "@/components/home/WhyParentsChoose";
import PlayerPathway from "@/components/home/PlayerPathway";
import MatchStrip from "@/components/home/MatchStrip";
import NewsAndVideoSection from "@/components/home/NewsAndVideoSection";
import ProofSection from "@/components/home/ProofSection";
import CommunityAndClubs from "@/components/home/CommunityAndClubs";
import PartnersSection from "@/components/home/PartnersSection";

export const metadata: Metadata = {
  title: "Bangalore Super Strikers FC | Football Training in Bangalore (Ages 5–25)",
  description:
    "Football training in Bangalore for ages 5–25. AFC/AIFF licensed coaches, KSFA pathways, school & university scholarships, and free academy trials across Bangalore.",
  alternates: { canonical: "https://www.bangaloresuperstrikersfc.com/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — Real photo/video, "Football training in Bangalore, ages 5–25", Book free trial & WhatsApp */}
      <HeroCarousel />

      {/* 2. Find your batch — Age and centre selector leading to timings and fees */}
      <BatchFinder />

      {/* 3. Why parents choose BSSFC — Coach licences, KSFA affiliation, safety, competitions */}
      <WhyParentsChoose />

      {/* 4. Player pathway — U7 to Senior, with school and university scholarships */}
      <PlayerPathway />

      {/* 5. Match centre — Next fixture and latest result, only when current */}
      <MatchStrip />

      {/* 6. News and video — Three stories and one featured video */}
      <NewsAndVideoSection />

      {/* 7. Proof — Verified parent and player quotes, real honours */}
      <ProofSection />

      {/* 8. Community and clubs — Foundation, Chennai, Pondicherry, International */}
      <CommunityAndClubs />

      {/* 9. Sponsors strip (+ Footer rendered globally in RootLayout) */}
      <PartnersSection />
    </>
  );
}
