"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Plus,
  Trash2,
  Edit3,
  Upload,
  CheckCircle2,
  X,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowUp,
  ExternalLink,
  Megaphone,
} from "lucide-react";
import { HeroSlideRecord } from "@/app/api/admin/hero/route";

interface HeroBannersManagerProps {
  slides: HeroSlideRecord[];
  onRefresh: () => void;
  showStatus: (msg: string, type?: "success" | "error") => void;
}

export default function HeroBannersManager({
  slides,
  onRefresh,
  showStatus,
}: HeroBannersManagerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlideRecord | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<{
    image: string;
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    isAd: boolean;
    active: boolean;
  }>({
    image: "/assets/imgs/banner/youth-tournament-2026.jpg",
    eyebrow: "TOURNAMENT ALERT • DEC 2026",
    heading: "",
    body: "",
    ctaLabel: "Register Now",
    ctaHref: "/contact",
    secondaryCtaLabel: "",
    secondaryCtaHref: "",
    isAd: true,
    active: true,
  });

  const handleOpenAdd = () => {
    setEditingSlide(null);
    setForm({
      image: "/assets/imgs/banner/youth-tournament-2026.jpg",
      eyebrow: "MATCHDAY ALERT • 2026",
      heading: "UPCOMING FOOTBALL MATCHDAY",
      body: "Watch Bangalore Super Strikers FC in action! Entry open for fans, academy students, and scouting delegates.",
      ctaLabel: "Get Tickets / Register",
      ctaHref: "/contact",
      secondaryCtaLabel: "Call Us",
      secondaryCtaHref: "tel:+919655706282",
      isAd: true,
      active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (slide: HeroSlideRecord) => {
    setEditingSlide(slide);
    setForm({
      image: slide.image,
      eyebrow: slide.eyebrow,
      heading: slide.heading,
      body: slide.body,
      ctaLabel: slide.cta?.label || "Learn More",
      ctaHref: slide.cta?.href || "/contact",
      secondaryCtaLabel: slide.secondaryCta?.label || "",
      secondaryCtaHref: slide.secondaryCta?.href || "",
      isAd: slide.isAd ?? false,
      active: slide.active !== false,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setForm((prev) => ({ ...prev, image: data.url }));
      showStatus("Banner graphic uploaded successfully!");
    } catch (err: any) {
      showStatus(err.message || "Error uploading image", "error");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleToggleActive = async (slide: HeroSlideRecord) => {
    try {
      const nextActive = slide.active === false ? true : false;
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: slide.id,
          active: nextActive,
        }),
      });

      if (!res.ok) throw new Error("Failed to toggle status");
      showStatus(`Banner "${slide.heading.slice(0, 24)}..." is now ${nextActive ? "Active" : "Paused"}`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Failed to update banner status", "error");
    }
  };

  const handleMoveToTop = async (slide: HeroSlideRecord) => {
    try {
      const reordered = [slide, ...slides.filter((s) => s.id !== slide.id)];
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slidesOrder: reordered }),
      });

      if (!res.ok) throw new Error("Failed to reorder banners");
      showStatus(`"${slide.heading.slice(0, 24)}..." set as Slide #1 (Featured)`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Failed to reorder banners", "error");
    }
  };

  const handleDelete = async (slide: HeroSlideRecord) => {
    if (!confirm(`Are you sure you want to delete the banner "${slide.heading}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/hero?id=${encodeURIComponent(slide.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete banner");

      showStatus(`Banner removed successfully`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error deleting banner", "error");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        image: form.image,
        eyebrow: form.eyebrow,
        heading: form.heading,
        body: form.body,
        cta: {
          label: form.ctaLabel,
          href: form.ctaHref,
        },
        secondaryCta: form.secondaryCtaLabel
          ? {
              label: form.secondaryCtaLabel,
              href: form.secondaryCtaHref,
            }
          : undefined,
        isAd: form.isAd,
        active: form.active,
      };

      let res;
      if (editingSlide) {
        res = await fetch("/api/admin/hero", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingSlide.id,
            ...payload,
          }),
        });
      } else {
        res = await fetch("/api/admin/hero", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save banner");

      showStatus(
        editingSlide ? "Banner updated successfully!" : "New advertisement added as Slide #1!"
      );
      setModalOpen(false);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error saving banner", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Box */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#1B4193] text-white">
              HOMEPAGE HERO
            </span>
            <span className="text-xs text-gray-500 font-semibold">
              {slides.length} Total Slides &amp; Ads
            </span>
          </div>
          <h2 className="font-display font-black text-xl uppercase tracking-tight text-[#11123c]">
            Hero Advertisements &amp; Banners Manager
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">
            Manage upcoming matchday flyers, tournament ads, trials notices, and hero slider banners. Active banners appear directly on the homepage hero carousel.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#e9d319] text-[#11123c] hover:bg-[#1B4193] hover:text-white font-display font-black text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add Match / Ad Banner</span>
        </button>
      </div>

      {/* Banners List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {slides.map((s, idx) => {
          const isActive = s.active !== false;

          return (
            <div
              key={s.id}
              className={`group bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md ${
                isActive ? "border-gray-200" : "border-gray-300 opacity-60 bg-gray-50"
              }`}
            >
              <div>
                {/* Banner Image Preview */}
                <div className="relative aspect-[16/9] w-full bg-gray-900 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.heading}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Position number / priority */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="bg-black/70 backdrop-blur-xs text-white text-[10px] font-black px-2 py-0.5 rounded-md border border-white/10 font-sans">
                      #{idx + 1}
                    </span>
                    {s.isAd && (
                      <span className="bg-[#e9d319] text-[#11123c] text-[10px] font-black uppercase px-2 py-0.5 rounded-md font-sans">
                        AD / MATCH
                      </span>
                    )}
                  </div>

                  {/* Active status badge */}
                  <div className="absolute top-2.5 right-2.5">
                    <button
                      onClick={() => handleToggleActive(s)}
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full cursor-pointer transition-colors shadow-xs ${
                        isActive
                          ? "bg-emerald-500 text-white hover:bg-emerald-600"
                          : "bg-gray-600 text-gray-200 hover:bg-gray-700"
                      }`}
                      title={isActive ? "Click to Pause" : "Click to Activate"}
                    >
                      {isActive ? "ACTIVE" : "PAUSED"}
                    </button>
                  </div>

                  {/* Eyebrow tag overlay */}
                  <div className="absolute bottom-2 left-3 right-3">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#e9d319] truncate font-sans drop-shadow-sm">
                      {s.eyebrow}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-display font-black text-sm uppercase text-[#11123c] mb-1.5 line-clamp-1 group-hover:text-[#1B4193] transition-colors">
                    {s.heading}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3 font-sans">
                    {s.body}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100 text-[11px] font-bold text-gray-600">
                    <span className="text-[#1B4193] truncate max-w-[160px]">
                      CTA: {s.cta?.label || "Learn More"}
                    </span>
                    {s.secondaryCta?.label && (
                      <span className="text-gray-400 truncate max-w-[140px]">
                        • {s.secondaryCta.label}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {idx > 0 && (
                    <button
                      onClick={() => handleMoveToTop(s)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-[#1B4193] hover:bg-white transition-colors cursor-pointer text-[10px] font-bold flex items-center gap-1"
                      title="Move to Slide #1 (Featured)"
                    >
                      <ArrowUp size={13} />
                      <span>Top</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(s)}
                    className="p-1.5 rounded-lg text-gray-600 hover:text-[#1B4193] hover:bg-white transition-colors cursor-pointer"
                    title="Edit Banner"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(s)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                    title="Delete Banner"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= MODAL: ADD / EDIT BANNER ================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-150">
              <div className="flex items-center gap-2">
                <Megaphone className="text-[#1B4193] w-5 h-5" />
                <h3 className="font-display font-black text-lg uppercase text-[#11123c]">
                  {editingSlide ? "Edit Hero Banner / Ad" : "Add New Hero Advertisement"}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 pt-4">
              {/* Image Preview & Upload */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Banner Graphic / Flyer Image *
                </label>
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative w-24 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                    {form.image ? (
                      <Image
                        src={form.image}
                        alt="Preview"
                        fill
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-[10px] text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold cursor-pointer transition-colors mb-1">
                      <Upload size={14} />
                      <span>{uploadingImage ? "Uploading..." : "Upload New Poster/Flyer"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploadingImage}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-gray-400">
                      Recommended: High resolution landscape 1920x1080 or poster graphic.
                    </p>
                  </div>
                </div>
                <input
                  type="text"
                  required
                  placeholder="/assets/imgs/banner/youth-tournament-2026.jpg"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                />
              </div>

              {/* Eyebrow / Tag */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Eyebrow Tag *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. TOURNAMENT ALERT • 12 DEC 2026 or NEXT MATCH"
                  value={form.eyebrow}
                  onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                />
              </div>

              {/* Heading */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Main Title / Heading *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. YOUTH FOOTBALL TOURNAMENT 2026 or BSSFC vs OPPONENT"
                  value={form.heading}
                  onChange={(e) => setForm({ ...form, heading: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                />
              </div>

              {/* Body */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Description / Event Details
                </label>
                <textarea
                  rows={2}
                  placeholder="7-a-side tournament details, venue, entry fee, cash prizes, and registration deadline."
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                />
              </div>

              {/* Primary Button */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Primary Button Label *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Register Team (₹1,199)"
                    value={form.ctaLabel}
                    onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Primary Button Link *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="https://wa.me/919655706282 or /contact"
                    value={form.ctaHref}
                    onChange={(e) => setForm({ ...form, ctaHref: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
              </div>

              {/* Secondary Button (Optional) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Secondary Button Label (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Call: +91 9655706282"
                    value={form.secondaryCtaLabel}
                    onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Secondary Button Link
                  </label>
                  <input
                    type="text"
                    placeholder="tel:+919655706282"
                    value={form.secondaryCtaHref}
                    onChange={(e) => setForm({ ...form, secondaryCtaHref: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
              </div>

              {/* Checkboxes: isAd & active */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-150">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isAd}
                    onChange={(e) => setForm({ ...form, isAd: e.target.checked })}
                    className="rounded text-[#1B4193] focus:ring-[#1B4193] w-4 h-4 cursor-pointer"
                  />
                  <span>Mark as Match / Tournament Advertisement</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    className="rounded text-[#1B4193] focus:ring-[#1B4193] w-4 h-4 cursor-pointer"
                  />
                  <span>Active (Visible on Homepage)</span>
                </label>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-150">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 bg-[#1B4193] text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-[#11123c] transition-colors cursor-pointer shadow-md disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingSlide ? "Save Changes" : "Publish Banner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
