"use client";

import { useState } from "react";
import Image from "next/image";
import { Handshake, ArrowRight, Plus, X, CheckCircle2, MessageCircle, Mail, Loader2 } from "lucide-react";

interface PartnerLogo {
  name: string;
  src: string;
  tag: string;
}

const collaborativePartners: PartnerLogo[] = [
  { name: "Anthem Biosciences", src: "/assets/imgs/partners/sponsor-anthem-biosciences.jpg", tag: "Title Sponsor" },
  { name: "FITON 24/7 Sports", src: "/assets/imgs/partners/venue-fiton-sports.jpg", tag: "Venue Partner" },
  { name: "DLFA Football Arena", src: "/assets/imgs/partners/venue-dlf.png", tag: "Venue Partner" },
  { name: "Community Sports Arena", src: "/assets/imgs/partners/venue-community-arena.jpg", tag: "Venue Partner" },
  { name: "MIRS International Residential", src: "/assets/imgs/partners/residential-mirs.jpg", tag: "Residential School" },
  { name: "BGS International Residential", src: "/assets/imgs/partners/residential-bgs.png", tag: "Residential School" },
  { name: "MGS Residential School", src: "/assets/imgs/partners/residential-mgs.jpg", tag: "Residential School" },
  { name: "Pondicherry Broadcast", src: "/assets/imgs/partners/media-pb.jpg", tag: "Media Partner" },
  { name: "Advaith Soccer School", src: "/assets/imgs/partners/soccer-advaith.webp", tag: "Soccer School" },
  { name: "BS International School", src: "/assets/imgs/partners/soccer-bs-international.webp", tag: "Soccer School" },
  { name: "Crescent Castle Public School", src: "/assets/imgs/partners/soccer-crescent-castle.jpg", tag: "Soccer School" },
  { name: "Hillfort Public School", src: "/assets/imgs/partners/soccer-hillfort.png", tag: "Soccer School" },
  { name: "ICS Soccer Academy", src: "/assets/imgs/partners/soccer-ics.png", tag: "Soccer School" },
  { name: "Mount Litera Zee School", src: "/assets/imgs/partners/soccer-mount-litera.jpg", tag: "Soccer School" },
  { name: "SV Media & News", src: "/assets/imgs/partners/media-sv.jpg", tag: "Media Partner" },
];

export default function PartnersSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Club / Jersey Sponsorship");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSponsorSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: brandName.trim(),
          phone: phone.trim(),
          email: email.trim() || "ram@bssfc.in",
          program: "Sponsorship Enquiry",
          message: `Sponsorship Interest: ${interest}. ${notes}`.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not submit enquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to send. Please email ram@bssfc.in"
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setModalOpen(false);
    setSubmitted(false);
    setError(null);
  }

  return (
    <>
      <section
        id="partners"
        className="py-12 sm:py-16 bg-[#F8F9FC] border-b border-gray-200/80 select-none"
        aria-label="Our Collaborative Network"
      >
        <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header Row matching reference strip + Sponsor CTA */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="section-subheading mb-1">CLUB SPONSORS &amp; PARTNERS</p>
              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#11123c]">
                OUR COLLABORATIVE NETWORK
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#11123c] hover:bg-[#1B4193] text-[#e9d319] font-black text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer shrink-0"
            >
              <Handshake size={15} />
              <span>Become a Sponsor</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Clean Compact Logo Grid (15 partners + 1 Become a Sponsor slot) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {collaborativePartners.map((partner) => (
              <div
                key={partner.name}
                title={`${partner.name} — ${partner.tag}`}
                className="h-20 rounded-xl border border-gray-200 bg-white p-2.5 flex items-center justify-center shadow-xs hover:border-[#1B4193] hover:shadow-md transition-all group"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    fill
                    className="object-contain p-1 group-hover:scale-105 transition-transform duration-200"
                    sizes="140px"
                  />
                </div>
              </div>
            ))}

            {/* 16th Card: Direct Invite Tile for Willing Sponsors */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="h-20 rounded-xl border-2 border-dashed border-[#1B4193]/40 hover:border-[#11123c] bg-white hover:bg-[#11123c] text-[#11123c] hover:text-[#e9d319] p-2.5 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group"
              title="Partner or Sponsor BSSFC"
            >
              <Plus size={18} className="text-[#1B4193] group-hover:text-[#e9d319]" />
              <span className="font-display font-black text-[10px] uppercase tracking-wider text-center leading-tight">
                Sponsor BSSFC
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Sponsor Enquiry Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={resetAndClose}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close sponsor enquiry"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-[#11123c] hover:bg-gray-100 cursor-pointer"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={26} />
                </div>
                <p className="text-xs font-black uppercase tracking-wider text-emerald-700 mb-1">
                  Enquiry Sent
                </p>
                <h3 className="font-display text-2xl font-black uppercase text-[#11123c] mb-2">
                  Thank You for Supporting BSSFC
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  Our leadership team will reach out within 24 hours to discuss sponsorship &amp; partnership opportunities.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href="https://wa.me/919739869535?text=Hello%20BSSFC,%20we%20submitted%20a%20sponsorship%20enquiry."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#25D366] text-white font-black text-xs uppercase tracking-wider"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-2.5 rounded-sm border border-gray-300 text-[#11123c] font-black text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#e9d319] text-[#11123c] text-[10px] font-black uppercase tracking-wider mb-2">
                    <Handshake size={12} />
                    <span>Partnership &amp; Sponsorship</span>
                  </span>
                  <h3 className="font-display text-2xl font-black uppercase text-[#11123c]">
                    Partner With BSSFC
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Support grassroots football across Bangalore, Chennai &amp; Pondicherry through kit, tournament, or scholarship sponsorships.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSponsorSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Contact Name / Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="Your name or organization"
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="brand@company.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Partnership Area
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-sm bg-white focus:outline-none focus:border-[#1B4193]"
                    >
                      <option value="Club / Jersey Sponsorship">Club / Jersey Sponsorship</option>
                      <option value="Title / Tournament Partner">Title / Tournament Partner</option>
                      <option value="Scholarship & Foundation Patron">Scholarship &amp; Foundation Patron</option>
                      <option value="School / Venue Partnership">School / Venue Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Brief details about your sponsorship goals..."
                      className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-sm bg-[#11123c] hover:bg-[#1B4193] disabled:opacity-60 text-[#e9d319] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <span>Submit Sponsor Enquiry</span>
                    )}
                  </button>
                </form>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 flex-wrap gap-2">
                  <a
                    href="mailto:ram@bssfc.in?subject=BSSFC%20Sponsorship%20Enquiry"
                    className="inline-flex items-center gap-1.5 hover:text-[#11123c] font-semibold"
                  >
                    <Mail size={13} />
                    <span>ram@bssfc.in</span>
                  </a>
                  <a
                    href="https://wa.me/919739869535?text=Hello%20BSSFC,%20I%20would%20like%20to%20discuss%20sponsoring%20the%20club."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-700 font-bold hover:underline"
                  >
                    <MessageCircle size={13} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
