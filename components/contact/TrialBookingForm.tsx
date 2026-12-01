"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, MessageCircle, Loader2, PhoneCall } from "lucide-react";
import batchesData from "@/content/batches.json";

export default function TrialBookingForm() {
  const searchParams = useSearchParams();
  const urlAge = searchParams.get("age");
  const urlCentre = searchParams.get("centre");
  const urlType = searchParams.get("type");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ageGroup, setAgeGroup] = useState(
    urlAge && batchesData.ageGroups.some((a) => a.id === urlAge)
      ? urlAge
      : batchesData.ageGroups[1]?.id || "U9"
  );
  const [centre, setCentre] = useState(
    urlCentre && batchesData.centres.some((c) => c.id === urlCentre)
      ? urlCentre
      : batchesData.centres[0]?.id || "attibele"
  );
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    urlType === "sponsor" ? "Interested in club / academy sponsorship enquiry." : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    name: string;
    phone: string;
    ageLabel: string;
    centreName: string;
    callbackWindow: string;
  } | null>(null);

  useEffect(() => {
    if (urlAge && batchesData.ageGroups.some((a) => a.id === urlAge)) {
      setAgeGroup(urlAge);
    }
    if (urlCentre && batchesData.centres.some((c) => c.id === urlCentre)) {
      setCentre(urlCentre);
    }
    if (urlType === "sponsor") {
      setMessage((prev) => prev || "Interested in club / academy sponsorship enquiry.");
    }
  }, [urlAge, urlCentre, urlType]);

  const selectedAgeObj =
    batchesData.ageGroups.find((a) => a.id === ageGroup) || batchesData.ageGroups[0];
  const selectedCentreObj =
    batchesData.centres.find((c) => c.id === centre) || batchesData.centres[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          ageGroup,
          centre,
          email: email.trim() || undefined,
          message: message.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit right now. Please call us directly.");
      }

      setConfirmation({
        name: name.trim(),
        phone: phone.trim(),
        ageLabel: selectedAgeObj.label,
        centreName: selectedCentreObj.name,
        callbackWindow:
          data.expectedCallback ||
          "Within 4 working hours (9:00 AM – 7:00 PM IST, Mon–Sat)",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call (+91) 95910 69293."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    const waText = encodeURIComponent(
      `Hello BSSFC, I just submitted a trial booking for ${confirmation.name} (${confirmation.ageLabel}) at ${confirmation.centreName}. Phone: ${confirmation.phone}.`
    );

    return (
      <div className="bg-[#F8F9FC] border-2 border-emerald-500/40 rounded-2xl p-6 sm:p-8 text-[#11123c]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
              Trial Request Confirmed
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-[#11123c]">
              Thank you, {confirmation.name}
            </h3>
          </div>
        </div>

        {/* Highlighted Expected Callback Time */}
        <div className="bg-[#11123c] text-white rounded-xl p-4 sm:p-5 mb-5 flex items-start gap-3">
          <Clock size={20} className="text-[#e9d319] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-[#e9d319]">
              Expected Callback Time
            </p>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              {confirmation.callbackWindow}
            </p>
            <p className="text-xs text-white/75 mt-1">
              Our academy coordinator will call you on {confirmation.phone} to confirm your free trial slot and share batch timings &amp; fees.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-gray-200 rounded-xl p-4 mb-6">
          <div>
            <span className="text-gray-400 uppercase font-bold block">Age Group</span>
            <span className="font-bold text-[#11123c]">{confirmation.ageLabel}</span>
          </div>
          <div>
            <span className="text-gray-400 uppercase font-bold block">Selected Centre</span>
            <span className="font-bold text-[#11123c]">{confirmation.centreName}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/919739869535?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#25D366] hover:bg-[#1ebe5b] text-white font-black text-xs uppercase tracking-wider transition-colors"
          >
            <MessageCircle size={15} />
            <span>Message on WhatsApp</span>
          </a>

          <a
            href="tel:+919591069293"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-sm border border-gray-300 hover:border-[#11123c] text-[#11123c] font-black text-xs uppercase tracking-wider transition-colors"
          >
            <PhoneCall size={14} />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setName("");
              setPhone("");
              setEmail("");
              setMessage("");
            }}
            className="ml-auto text-xs font-bold text-[#1B4193] hover:underline cursor-pointer"
          >
            Book another trial →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {error && (
        <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Player or Parent Name <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Phone / WhatsApp Number <span className="text-rose-600">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 95910 69293"
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Age Group <span className="text-rose-600">*</span>
          </label>
          <select
            name="ageGroup"
            required
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] bg-white transition-colors"
          >
            {batchesData.ageGroups.map((age) => (
              <option key={age.id} value={age.id}>
                {age.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Training Centre <span className="text-rose-600">*</span>
          </label>
          <select
            name="centre"
            required
            value={centre}
            onChange={(e) => setCentre(e.target.value)}
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] bg-white transition-colors"
          >
            {batchesData.centres.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 pt-1 border-t border-gray-100">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
            Email Address <span className="text-gray-400 font-normal lowercase">(optional)</span>
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
            Message / Notes <span className="text-gray-400 font-normal lowercase">(optional)</span>
          </label>
          <textarea
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Preferred timing, school inquiry, or sponsorship note..."
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-[#1B4193] transition-colors resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 px-6 rounded-sm bg-[#11123c] hover:bg-[#1B4193] disabled:opacity-60 text-[#e9d319] font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            <span>Booking Free Trial...</span>
          </>
        ) : (
          <span>BOOK FREE TRIAL</span>
        )}
      </button>

      <p className="text-[11px] text-center text-gray-500 flex items-center justify-center gap-1.5">
        <Clock size={12} className="text-[#1B4193]" />
        <span>Expected callback within 4 working hours (9:00 AM – 7:00 PM IST)</span>
      </p>
    </form>
  );
}
