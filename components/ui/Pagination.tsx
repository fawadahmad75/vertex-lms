"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

type PaginationProps = {
  totalPages: number;
  initialPage?: number;
};

export function Pagination({ totalPages, initialPage = 1 }: PaginationProps) {
  const [page, setPage] = useState(initialPage);

  const pagesToShow = [1, 2, 3];

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className="flex h-8 w-8 items-center justify-center rounded-sm text-neutral-500 hover:text-primary-500 disabled:text-neutral-300"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} strokeWidth={2} />
      </button>

      {pagesToShow.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => setPage(p)}
          className={`flex h-8 w-8 items-center justify-center rounded-sm font-sans text-sm ${
            page === p
              ? "border border-primary-500 text-primary-500"
              : "text-neutral-700 hover:text-primary-500"
          }`}
        >
          {p}
        </button>
      ))}

      <span className="px-1 font-sans text-sm text-neutral-500">&hellip;</span>

      <button
        type="button"
        onClick={() => setPage(totalPages)}
        className={`flex h-8 w-8 items-center justify-center rounded-sm font-sans text-sm ${
          page === totalPages
            ? "border border-primary-500 text-primary-500"
            : "text-neutral-700 hover:text-primary-500"
        }`}
      >
        {totalPages}
      </button>

      <button
        type="button"
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className="flex h-8 w-8 items-center justify-center rounded-sm text-neutral-500 hover:text-primary-500 disabled:text-neutral-300"
        aria-label="Next page"
      >
        <ChevronRight size={16} strokeWidth={2} />
      </button>
    </div>
  );
}
