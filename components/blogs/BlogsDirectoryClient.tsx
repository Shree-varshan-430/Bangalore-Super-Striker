"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import PaginationControls from "@/components/common/PaginationControls";
import { sortByDateDesc } from "@/lib/sortByDate";

export interface NewsArticleItem {
  id: number | string;
  title: string;
  source: string;
  date: string;
  tag: string;
  excerpt: string;
  image: string;
  imageAlt?: string;
}

const ITEMS_PER_PAGE = 18; // 6 rows x 3 columns

export default function BlogsDirectoryClient({
  initialArticles,
}: {
  initialArticles: NewsArticleItem[];
}) {
  const [articles, setArticles] = useState<NewsArticleItem[]>(initialArticles);
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    async function loadFreshNews() {
      try {
        const res = await fetch("/api/admin/news", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setArticles(data);
          }
        }
      } catch {
        // Fallback to initial articles
      }
    }
    loadFreshNews();
  }, []);

  // Build rounded filter pills dynamically from club news tags
  const filterTags = useMemo(() => {
    const unique = Array.from(
      new Set(articles.map((a) => (a.tag || "").trim()).filter(Boolean))
    );
    return ["ALL", ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const sorted = sortByDateDesc(articles);
    if (selectedTag === "ALL") return sorted;
    return sorted.filter(
      (a) => (a.tag || "").trim().toLowerCase() === selectedTag.toLowerCase()
    );
  }, [articles, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedArticles = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArticles, safePage]);

  function handleSelectTag(tag: string) {
    setSelectedTag(tag);
    setCurrentPage(1);
  }

  return (
    <section className="section-py">
      <div className="container-site">
        <div className="text-center mb-8">
          <p className="section-subheading">Latest Stories &amp; Match Archives</p>
          <h2 className="section-heading">BSSFC NEWS &amp; MATCH REPORTS</h2>
          <p className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-wider">
            Showing All {articles.length} Club Publications
          </p>
        </div>

        {/* Rounded Category Filter Pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label="Filter news by category"
        >
          {filterTags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTag(tag)}
                className={`px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#11123C] text-[#e9d319] shadow-sm"
                    : "bg-[#E8EBF4] text-[#11123C] hover:bg-[#dce1ee]"
                }`}
              >
                {tag === "ALL" ? "All News" : tag}
              </button>
            );
          })}
        </div>

        {/* 6x3 Grid (up to 18 cards per page) */}
        {paginatedArticles.length === 0 ? (
          <div className="py-16 text-center bg-gray-50 rounded-2xl border border-gray-200">
            <p className="text-sm font-bold text-gray-500">
              No stories found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedArticles.map((item) => (
              <article
                key={item.id}
                className="card-hover bg-white shadow-sm flex flex-col group overflow-hidden border border-gray-100"
              >
                <div className="card-img relative aspect-[16/9] overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.title || "BSSFC Article"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span
                    className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-3 py-1 flex items-center gap-1"
                    style={{ background: "var(--bssfc-gold)", color: "var(--bssfc-navy)" }}
                  >
                    <Tag size={10} aria-hidden />
                    {item.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    <Calendar size={12} aria-hidden />
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="font-semibold">{item.source}</span>
                  </div>

                  <h3
                    className="text-lg font-bold leading-snug mb-3 flex-1"
                    style={{
                      fontFamily: "var(--font-montserrat, Montserrat, sans-serif)",
                      color: "var(--bssfc-navy)",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {item.excerpt}
                  </p>

                  <Link
                    href={`/blogs/${item.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1B4193] hover:text-[#e9d319] hover:underline transition-colors mt-auto"
                  >
                    Read full article <ArrowRight size={13} aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 6x3 Pagination */}
        <PaginationControls
          currentPage={safePage}
          totalItems={filteredArticles.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          itemLabel="articles"
        />
      </div>
    </section>
  );
}
