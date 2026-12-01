"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, ArrowRight, Newspaper, Video } from "lucide-react";
import newsData from "@/content/news.json";
import videosData from "@/content/videos.json";

interface NewsStory {
  id: number | string;
  title: string;
  source: string;
  date: string;
  tag: string;
  excerpt: string;
  url: string;
  image: string;
  imageAlt?: string;
}

interface VideoItem {
  id: string;
  title: string;
  youtubeUrl: string;
  thumbnail: string;
  category?: string;
  duration?: string;
  featuredOnHome?: boolean;
}

const threeStories = (newsData as NewsStory[])
  .filter((n) => n.title && n.title !== "May i Come in")
  .slice(0, 3);

const featuredVideo =
  (videosData as VideoItem[]).find((v) => v.featuredOnHome) ||
  (videosData as VideoItem[])[0];

export default function NewsAndVideoSection() {
  const [playingVideo, setPlayingVideo] = useState(false);

  return (
    <section
      id="bssfc-tv"
      className="py-14 sm:py-20 bg-[#11123c] text-white"
      aria-label="News and featured video"
    >
      <div className="container-site max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-subheading mb-1.5">CLUB UPDATES &amp; BSSFC TV</p>
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              NEWS AND VIDEO
            </h2>
          </div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#e9d319] hover:text-white transition-colors"
          >
            <Newspaper size={14} />
            <span>All Club Stories</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left 7 Cols: 3 Stories */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {threeStories.map((story) => (
              <Link
                key={story.id}
                href={`/blogs/${story.id}`}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 transition-all"
              >
                <div className="relative w-full sm:w-40 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden shrink-0 bg-[#070b19]">
                  <Image
                    src={story.image}
                    alt={story.imageAlt || story.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 180px"
                  />
                </div>

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider mb-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#e9d319] text-[#11123c]">
                        {story.tag}
                      </span>
                      <span className="text-white/60">{story.date}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-white group-hover:text-[#e9d319] transition-colors leading-snug mb-1.5">
                      {story.title}
                    </h3>
                    <p className="text-xs text-white/75 line-clamp-2 leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#00B8E0] mt-2.5">
                    <span>Read Story</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Right 5 Cols: 1 Featured Video */}
          {featuredVideo && (
            <div className="lg:col-span-5 bg-[#070b19] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl">
              <div>
                <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#e9d319] text-[11px] font-black uppercase tracking-wider">
                    <Video size={14} />
                    <span>Featured BSSFC TV</span>
                  </div>
                  {featuredVideo.duration && (
                    <span className="text-[11px] font-bold text-white/60">
                      {featuredVideo.duration}
                    </span>
                  )}
                </div>

                <div className="relative aspect-video bg-black">
                  {playingVideo ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${featuredVideo.id}?autoplay=1`}
                      title={featuredVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(true)}
                      className="relative w-full h-full group cursor-pointer block"
                      aria-label={`Play ${featuredVideo.title}`}
                    >
                      <Image
                        src={featuredVideo.thumbnail}
                        alt={featuredVideo.title}
                        fill
                        className="object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                        sizes="(max-width: 1024px) 100vw, 480px"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-[#e9d319] text-[#11123c] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play size={26} fill="currentColor" className="ml-0.5" />
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#00B8E0]">
                    {featuredVideo.category || "Match Highlights"}
                  </span>
                  <h3 className="font-display text-lg font-black uppercase text-white mt-1 mb-3 leading-snug">
                    {featuredVideo.title}
                  </h3>
                </div>

                <a
                  href="https://www.youtube.com/channel/UC1hf_p-XBtiIO3QyI5U43dQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-sm border border-white/25 hover:border-[#e9d319] text-white hover:text-[#e9d319] font-black text-xs uppercase tracking-wider transition-all"
                >
                  <span>Watch More on YouTube</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
