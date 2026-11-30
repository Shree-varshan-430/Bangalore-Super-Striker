import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

interface PageHeroProps {
  title: string;
  backgroundImage?: string;
  crumbs?: Crumb[];
}

export default function PageHero({
  title,
  backgroundImage = "/assets/imgs/index1.jpg",
  crumbs = [],
}: PageHeroProps) {
  return (
    <section
      className="relative flex items-center pt-[135px] sm:pt-[155px] md:pt-[170px] pb-12 sm:pb-16 overflow-hidden min-h-[260px] sm:min-h-[300px] md:min-h-[340px]"
      aria-label={`Page header: ${title}`}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover scale-105"
          priority
          sizes="100vw"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#11123c]/90 via-[#11123c]/85 to-[#11123c]/95"
          aria-hidden
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-site w-full">
        {/* Subtle gold eyebrow indicator */}
        <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full bg-[#11123c]/70 border border-[#e9d319]/40 backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e9d319]" aria-hidden />
          <span className="text-[10px] font-black uppercase tracking-[2px] text-[#e9d319] font-sans">
            BSSFC OFFICIAL
          </span>
        </div>

        <h1
          className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase text-white leading-tight mb-3 tracking-tight drop-shadow-md"
        >
          {title}
        </h1>

        {/* Breadcrumb */}
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-white/75 flex-wrap">
              <li>
                <Link href="/" className="hover:text-[#e9d319] transition-colors">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight size={13} className="text-[#e9d319]" aria-hidden />
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-[#e9d319] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#e9d319] font-bold" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}
