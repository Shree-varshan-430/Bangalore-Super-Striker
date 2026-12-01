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
  const [dismissed, setDismissed] = useState(false);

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
    if (!ad.enabled || !ad.image?.trim() || dismissed) return;

    const onScroll = () => {
      if (window.scrollY > 540) {
        setOpen(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [ad.enabled, ad.image, dismissed]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleClose() {
    setOpen(false);
    setDismissed(true);
  }

  if (!ad.enabled || !ad.image?.trim() || !open) return null;

  const hasCta = Boolean(ad.ctaHref?.trim());
  const isExternal = ad.ctaHref?.startsWith("http");

  return (
    <div
      className="fixed inset-0 z-[1050] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={ad.title || "Club Announcement"}
    >
      {/* Colorful Brand Gradient Border Frame (Gold -> Cyan -> Navy) */}
      <div
        className="relative max-w-md sm:max-w-lg w-full p-[3px] rounded-2xl bg-gradient-to-br from-[#e9d319] via-[#00B8E0] to-[#1B4193] shadow-[0_24px_65px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "heroFadeUp 0.3s ease forwards" }}
      >
        <div className="relative w-full bg-[#11123C] rounded-[13px] overflow-hidden">
          {/* Prominent Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close advertisement"
            className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#e9d319] text-white hover:text-[#11123C] border border-[#e9d319]/60 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <X size={17} strokeWidth={2.5} />
          </button>

          {/* Compact Ad Poster Image */}
          <div className="relative w-full aspect-[3/2] bg-[#070b19]">
            <Image
              src={ad.image}
              alt={ad.title || "BSSFC Advertisement"}
              fill
              unoptimized
              className="object-contain"
              sizes="(max-width: 640px) 100vw, 520px"
            />
          </div>

          {/* Compact Action Footer */}
          {(ad.title || hasCta) && (
            <div className="px-4 py-3 bg-[#11123C] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              {ad.title && (
                <p className="font-display font-black text-xs uppercase tracking-wide text-white text-center sm:text-left">
                  {ad.title}
                </p>
              )}
              <div className="flex items-center gap-2 ml-auto shrink-0">
                {hasCta &&
                  (isExternal ? (
                    <a
                      href={ad.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleClose}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123C] font-black text-[11px] uppercase tracking-wider transition-colors"
                    >
                      <span>{ad.ctaLabel || "Learn More"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <Link
                      href={ad.ctaHref!}
                      onClick={handleClose}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123C] font-black text-[11px] uppercase tracking-wider transition-colors"
                    >
                      <span>{ad.ctaLabel || "Learn More"}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  ))}
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-3 py-1.5 rounded-sm border border-white/20 text-white/80 hover:text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
