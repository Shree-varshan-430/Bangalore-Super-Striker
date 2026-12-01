import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Navigation,
  MessageCircle,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "@/components/icons/SocialIcons";
import batchesData from "@/content/batches.json";

const clubMenuLinks = [
  { label: "Academy", href: "/academy_training" },
  { label: "Teams & Players", href: "/players" },
  { label: "Fixtures & Match Centre", href: "/#match-centre" },
  { label: "News & BSSFC TV", href: "/blogs" },
  { label: "About The Club", href: "/about" },
  { label: "Coaches & Staff", href: "/technical_team" },
  { label: "Achievements", href: "/achievements" },
  { label: "Gallery", href: "/gallery" },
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
    <footer aria-label="Site footer" className="font-sans">
      {/* Pre-footer social band */}
      <div
        className="py-8 text-white text-center"
        style={{ background: "#25265e" }}
      >
        <p className="text-xs font-extrabold uppercase tracking-[4px] mb-4 text-[#e9d319]">
          FOLLOW THE STRIKERS
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap" role="list" aria-label="Social media links">
          {socials.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              role="listitem"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#e9d319] hover:border-[#e9d319] hover:text-[#11123c] transition-all duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div
        className="py-14"
        style={{ background: "#11123c" }}
      >
        <div className="container-site grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Book Free Trial */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[3px] mb-5 pb-3 border-b border-white/20 font-display">
              Free Football Trials
            </h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              Structured coaching for boys and girls aged 5–25 in Bangalore. Book a free assessment session at a ground near you.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/contact#book-trial"
                className="btn-cyan text-xs py-2.5 px-5 justify-center font-black uppercase tracking-wider"
              >
                Book free trial
              </Link>
              <a
                href="https://wa.me/919739869535?text=Hello%20BSSFC,%20I%20want%20to%20book%20a%20free%20trial."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-sm bg-[#25D366] text-white text-xs font-black uppercase tracking-wider hover:bg-[#1ebe5b] transition-colors"
              >
                <MessageCircle size={14} />
                <span>WhatsApp Academy</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore BSSFC */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[3px] mb-5 pb-3 border-b border-white/20 font-display">
              Explore BSSFC
            </h3>
            <ul className="flex flex-col gap-2">
              {clubMenuLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-gray-300 text-sm hover:text-[#e9d319] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Bangalore Centres */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[3px] mb-5 pb-3 border-b border-white/20 font-display">
              Bangalore Centres
            </h3>
            <ul className="flex flex-col gap-3">
              {batchesData.centres.map((centre) => (
                <li key={centre.id} className="text-xs">
                  <p className="font-bold text-white">{centre.shortName}</p>
                  <p className="text-gray-400">{centre.area}</p>
                </li>
              ))}
            </ul>
            <a
              href="https://maps.app.goo.gl/4ozrhvkpGEaU4ZKV7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-4 text-[11px] font-bold text-[#e9d319] hover:text-white uppercase tracking-wider transition-colors"
            >
              <Navigation size={12} aria-hidden />
              <span>Attibele HQ Directions →</span>
            </a>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[3px] mb-5 pb-3 border-b border-white/20 font-display">
              Contact &amp; Updates
            </h3>
            <a
              href="tel:+919591069293"
              className="flex items-center gap-2 text-gray-200 text-sm hover:text-[#e9d319] transition-colors mb-2"
            >
              <Phone size={14} className="text-[#e9d319] shrink-0" aria-hidden />
              (+91) 95910 69293
            </a>
            <a
              href="mailto:ram@bssfc.in"
              className="flex items-start gap-2 text-gray-300 text-sm hover:text-[#e9d319] transition-colors mb-3"
            >
              <Mail size={14} className="mt-0.5 text-[#e9d319] shrink-0" aria-hidden />
              ram@bssfc.in
            </a>
            <p className="flex items-start gap-2 text-gray-400 text-xs leading-relaxed mb-5">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#e9d319]" aria-hidden />
              <span>Thirumagondanahalli Rd, Attibele, Bangalore, Karnataka 562107</span>
            </p>

            <form
              action="/api/subscribe"
              method="POST"
              className="flex gap-0"
              aria-label="Newsletter subscription"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Parent / player email"
                className="flex-1 px-3 py-2 text-xs bg-white/10 text-white placeholder:text-gray-400 border border-white/20 focus:outline-none focus:border-[#e9d319]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-[11px] font-extrabold uppercase bg-[#e9d319] text-[#11123c] hover:bg-[#00B8E0] transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="py-4 px-4"
        style={{ background: "#070b19" }}
      >
        <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-400 text-xs">
          <p>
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
          <p className="text-gray-400">
            Designed &amp; developed by{" "}
            <a
              href="https://aibuildinfra.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e9d319] hover:text-white font-bold transition-colors underline decoration-[#e9d319]/40 hover:decoration-white"
            >
              AI BuildInfra
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
