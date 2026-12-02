"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
}

export default function PaginationControls({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  itemLabel = "items",
}: PaginationControlsProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const start = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  const handleSelect = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 220, behavior: "smooth" });
    }
  };

  return (
    <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
        Showing {start}–{end} of {totalItems} {itemLabel} (Page {currentPage} of {totalPages})
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5" role="navigation" aria-label="Pagination">
          <button
            type="button"
            onClick={() => handleSelect(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="px-3 py-2 rounded-full bg-[#E8EBF4] text-[#11123C] hover:bg-[#11123C] hover:text-white disabled:opacity-40 disabled:pointer-events-none text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const active = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handleSelect(page)}
                aria-current={active ? "page" : undefined}
                className={`w-9 h-9 rounded-full text-xs font-black transition-all cursor-pointer ${
                  active
                    ? "bg-[#11123C] text-[#e9d319] shadow-md"
                    : "bg-[#E8EBF4] text-[#11123C] hover:bg-[#dce1ee]"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleSelect(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="px-3 py-2 rounded-full bg-[#E8EBF4] text-[#11123C] hover:bg-[#11123C] hover:text-white disabled:opacity-40 disabled:pointer-events-none text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
