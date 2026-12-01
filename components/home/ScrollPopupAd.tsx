"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import initialPopupAd from "@/content/popup-ad.json";

interface PopupAdState {
  enabled: boolean;
  image: string;
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  updatedAt?: string;
}

export default function ScrollPopupAd() {
  const [ad, setAd] = useState<PopupAdState>(initialPopupAd as PopupAdState);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function loadAd() {
      try {
        const res = await fetch("/api/admin/popup-ad");
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.enabled === "boolean") {
            setAd(data);
          }
        }
      } catch {
        // Fallback to static JSON
      }
    }
    loadAd();
  }, []);

  useEffect(() => {
    if (!ad.enabled || !ad.image?.trim()) return;

    const dismissKey = `bssfc_popup_dismissed_${ad.updatedAt || "default"}`;
    if (typeof window !== "undefined" && sessionStorage.getItem(dismissKey) === "1") {
      return;
    }

    let triggered = false;
    const onScroll = () => {
      if (triggered) return;
      // Trigger once user scrolls past the Hero section (~540px)
      if (window.scrollY > 540) {
        triggered = true;
        setOpen(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Check immediately in case page loaded already scrolled
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [ad.enabled, ad.image, ad.updatedAt]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function handleClose() {
    setOpen(false);
    const dismissKey = `bssfc_popup_dismissed_${ad.updatedAt || "default"}`;
    if (typeof window !== "undefined") {
      sessionStorage.setItem(dismissKey, "1");
    }
  }

  if (!ad.enabled || !ad.image?.trim() || !open) return null;

  const hasCta = Boolean(ad.ctaHref?.trim());
  const isExternal = ad.ctaHref?.startsWith("http");

  return (
    <div
      className="fixed inset-0 z-[1050] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={ad.title || "Club Announcement"}
    >
      <div
        className="relative max-w-3xl w-full bg-[#11123C] rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.6)] border-2 border-[#e9d319]/70"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "heroFadeUp 0.3s ease forwards" }}
      >
        {/* Prominent Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close advertisement"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/75 hover:bg-[#e9d319] text-white hover:text-[#11123C] border border-white/25 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* Ad Poster Image */}
        <div className="relative w-full aspect-[3/2] bg-[#070b19]">
          <Image
            src={ad.image}
            alt={ad.title || "BSSFC Advertisement"}
            fill
            unoptimized
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>

        {/* Optional Action Footer */}
        {(ad.title || hasCta) && (
          <div className="px-5 py-3.5 bg-[#11123C] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            {ad.title && (
              <p className="font-display font-black text-xs sm:text-sm uppercase tracking-wide text-white text-center sm:text-left">
                {ad.title}
              </p>
            )}
            <div className="flex items-center gap-2.5 ml-auto">
              {hasCta &&
                (isExternal ? (
                  <a
                    href={ad.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123C] font-black text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>{ad.ctaLabel || "Learn More"}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <Link
                    href={ad.ctaHref!}
                    onClick={handleClose}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123C] font-black text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>{ad.ctaLabel || "Learn More"}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-sm border border-white/20 text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
