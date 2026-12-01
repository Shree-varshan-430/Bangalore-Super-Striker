import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Navigation,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "@/components/icons/SocialIcons";

const leftLinks = [
  { label: "Academy", href: "/academy_training" },
  { label: "Teams", href: "/players" },
  { label: "Fixtures", href: "/#fixtures" },
  { label: "News", href: "/blogs" },
  { label: "About", href: "/about" },
];

const rightLinks = [
  { label: "Coaches", href: "/technical_team" },
  { label: "Achievements", href: "/achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Programs", href: "/programs" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { href: "https://www.instagram.com/bangaloresuperstrikersfc/", Icon: InstagramIcon, label: "Instagram" },
  { href: "https://www.facebook.com/Bangalore-Super-Strikers-Football-Club-103692111889893", Icon: FacebookIcon, label: "Facebook" },
  { href: "https://twitter.com/bangalore_super", Icon: TwitterIcon, label: "X / Twitter" },
  { href: "https://www.youtube.com/channel/UC1hf_p-XBtiIO3QyI5U43dQ", Icon: YoutubeIcon, label: "YouTube" },
  { href: "https://wa.me/+919739869535", Icon: WhatsAppIcon, label: "WhatsApp" },
  { href: "https://www.linkedin.com/in/bssfc-bangalore-2021", Icon: LinkedinIcon, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="relative font-sans text-white overflow-hidden"
      style={{ background: "#070b19" }}
    >
      {/* Top Curved White/Light Arch Dipping Into Deep Navy */}
      <div className="relative w-full leading-none pointer-events-none select-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative z-10 w-full h-14 sm:h-24 md:h-28 block"
          aria-hidden
        >
          <path
            d="M0,0 L1440,0 L1440,8 Q720,125 0,8 Z"
            fill="#F8F9FC"
          />
        </svg>

        {/* Center Vertical Club Ribbon (#11123C & #e9d319 from BSSFC Crest) */}
        <div className="hidden md:flex flex-col items-center relative z-0 -mt-14">
          <div className="w-9 h-32 grid grid-cols-3 shadow-md border-x border-white/10">
            <div className="bg-[#11123C]" />
            <div className="bg-[#e9d319]" />
            <div className="bg-[#11123C]" />
          </div>
        </div>
      </div>

      {/* Main 3-Column Symmetrical Content */}
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6 pt-4 md:pt-2 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center text-center">
          {/* Left Column: Headquarters & Ground */}
          <div className="md:col-span-4 flex flex-col items-center gap-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[2.5px] text-[#a29142] mb-1 font-display">
              HEADQUARTERS &amp; GROUND
            </h3>
            <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed max-w-xs">
              Thirumagondanahalli Rd, Attibele
              <br />
              <strong className="text-white font-bold">Bangalore, Karnataka 562107</strong>
            </p>
            <a
              href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#e9d319] hover:text-white uppercase tracking-wider mt-1 transition-colors"
            >
              <Navigation size={11} aria-hidden />
              <span>Get Directions →</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 mt-4 pt-3 border-t border-white/10 text-[11px] font-semibold text-white/65">
              {leftLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#e9d319] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Center Column: Glowing BSSFC Crest Logo */}
          <div className="md:col-span-4 flex flex-col items-center justify-center relative py-2 order-first md:order-none">
            {/* Soft radial glow behind crest */}
            <div
              className="w-36 h-36 rounded-full bg-[#11123C]/70 blur-2xl absolute pointer-events-none"
              aria-hidden
            />
            <Link
              href="/"
              aria-label="Bangalore Super Strikers FC Home"
              className="relative w-24 h-24 sm:w-28 sm:h-28 transition-transform duration-300 hover:scale-105"
            >
              <Image
                src="/assets/imgs/crests/bangalore-crest.png"
                alt="Bangalore Super Strikers FC Crest"
                fill
                className="object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                sizes="112px"
              />
            </Link>
            <p className="font-display font-black text-[11px] uppercase tracking-[3px] text-[#e9d319] mt-3">
              BANGALORE SUPER STRIKERS FC
            </p>
            <Link
              href="/contact"
              className="mt-3 px-5 py-2 rounded-sm bg-[#e9d319] hover:bg-white text-[#11123c] font-black text-[11px] uppercase tracking-widest transition-colors shadow-md"
            >
              Book Free Trial
            </Link>
          </div>

          {/* Right Column: Centre of Excellence & Direct Contact */}
          <div className="md:col-span-4 flex flex-col items-center gap-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[2.5px] text-[#a29142] mb-1 font-display">
              CENTRE OF EXCELLENCE
            </h3>
            <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
              Tuesday – Sunday · 6:00 AM – 8:30 PM
            </p>
            <a
              href="tel:+919591069293"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-white hover:text-[#e9d319] transition-colors"
            >
              <Phone size={12} className="text-[#e9d319]" aria-hidden />
              (+91) 95910 69293
            </a>
            <a
              href="mailto:ram@bssfc.in"
              className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-[#e9d319] transition-colors"
            >
              <Mail size={12} className="text-[#e9d319]" aria-hidden />
              ram@bssfc.in
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 mt-4 pt-3 border-t border-white/10 text-[11px] font-semibold text-white/65">
              {rightLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#e9d319] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Social Icons Row (Right-aligned on desktop like reference) */}
        <div
          className="mt-10 pb-5 border-b border-white/15 flex items-center justify-center md:justify-end gap-2.5 flex-wrap"
          role="list"
          aria-label="Social media links"
        >
          {socials.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              role="listitem"
              className="w-8 h-8 rounded bg-white/10 hover:bg-[#e9d319] text-white/85 hover:text-[#11123c] flex items-center justify-center transition-all duration-200"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7ea6d9]">
          <p className="text-center sm:text-left">
            © 2021–2026 Bangalore Super Strikers FC &nbsp;|&nbsp;
            <Link href="/privacy_policy" className="hover:text-[#e9d319] transition-colors">
              Privacy Policy
            </Link>
            &nbsp;|&nbsp;
            <Link href="/refund_policy" className="hover:text-[#e9d319] transition-colors">
              Refund Policy
            </Link>
            &nbsp;|&nbsp;
            <Link href="/terms_and_conditions" className="hover:text-[#e9d319] transition-colors">
              Terms
            </Link>
          </p>
          <p className="text-white/65">
            Designed &amp; developed by{" "}
            <a
              href="https://aibuildinfra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e9d319] hover:text-white font-bold transition-colors"
            >
              AI BuildInfra
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
