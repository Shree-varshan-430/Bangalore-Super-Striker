import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import fixtures from "@/content/fixtures.json";

interface FixtureResult {
  isCurrent?: boolean;
  competition?: string;
  date?: string;
  homeTeam?: string;
  homeScore?: number;
  awayTeam?: string;
  awayScore?: number;
  resultBadge?: string;
  reportUrl?: string;
  location?: string;
}

interface NextMatchInfo {
  isCurrent?: boolean;
  opponent?: string;
  date?: string;
  competition?: string;
  venue?: string;
}

function isValidCurrentNextMatch(match?: NextMatchInfo | null): boolean {
  if (!match) return false;
  if (match.isCurrent === false) return false;
  const opp = (match.opponent || "").trim().toUpperCase();
  const dt = (match.date || "").trim().toUpperCase();
  if (!opp || opp === "TBA" || dt === "FIXTURE TO BE ANNOUNCED") return false;
  return true;
}

function isValidCurrentResult(result?: FixtureResult | null): boolean {
  if (!result) return false;
  if (result.isCurrent === true) return true;
  return false;
}

export default function MatchStrip() {
  const lastResult = fixtures.lastResult as FixtureResult | undefined;
  const nextMatch = fixtures.nextMatch as NextMatchInfo | undefined;

  const showResult = isValidCurrentResult(lastResult);
  const showNext = isValidCurrentNextMatch(nextMatch);

  // Render scroll anchor if neither fixture nor result is current
  if (!showResult && !showNext) {
    return <div id="match-centre" className="scroll-mt-36" aria-hidden="true" />;
  }

  return (
    <section
      id="match-centre"
      className="py-12 sm:py-16 bg-[#F8F9FC] border-b border-gray-200/80"
      aria-label="Match centre — Next fixture and latest result"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="section-subheading mb-1">MATCH CENTRE</p>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#11123c]">
              FIXTURES &amp; LATEST RESULT
            </h2>
          </div>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1B4193] hover:text-[#11123c]"
          >
            <span>All Match Reports</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div
          className={`grid grid-cols-1 ${
            showNext && showResult ? "md:grid-cols-2" : "md:grid-cols-1 max-w-2xl"
          } gap-6`}
        >
          {showNext && nextMatch && (
            <div className="bg-[#11123c] text-white rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded bg-[#e9d319] text-[#11123c] text-[10px] font-black uppercase tracking-widest mb-4">
                  NEXT FIXTURE
                </span>
                <p className="text-xs font-bold uppercase tracking-wider text-[#00B8E0] mb-1">
                  {nextMatch.competition || "KSFA Fixture"}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white mb-4">
                  BSSFC vs {nextMatch.opponent}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/15 text-xs text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#e9d319]" />
                  {nextMatch.date}
                </span>
                {nextMatch.venue && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#e9d319]" />
                    {nextMatch.venue}
                  </span>
                )}
              </div>
            </div>
          )}

          {showResult && lastResult && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded bg-[#11123c] text-white text-[10px] font-black uppercase tracking-widest">
                    LATEST RESULT
                  </span>
                  {lastResult.resultBadge && (
                    <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                      {lastResult.resultBadge}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 my-3">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-10 h-10 shrink-0">
                      <Image
                        src="/assets/imgs/crests/bangalore-crest.png"
                        alt={lastResult.homeTeam || "BSSFC"}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-display font-black text-sm uppercase text-[#11123c]">
                      {lastResult.homeTeam}
                    </span>
                  </div>

                  <div className="font-display text-2xl sm:text-3xl font-black text-[#11123c]">
                    {lastResult.homeScore} – {lastResult.awayScore}
                  </div>

                  <span className="font-display font-black text-sm uppercase text-[#11123c] text-right">
                    {lastResult.awayTeam}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100 text-xs text-gray-500">
                <span>
                  {lastResult.date} · {lastResult.competition}
                </span>
                {lastResult.reportUrl && (
                  <Link
                    href={lastResult.reportUrl}
                    className="font-black uppercase text-[#1B4193] hover:underline shrink-0"
                  >
                    Report →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
