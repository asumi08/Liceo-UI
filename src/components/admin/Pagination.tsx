"use client";

interface PaginationProps {
  page: number;
  pages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  pages,
  total,
  pageSize,
  onPageChange,
}: PaginationProps) {
  if (pages <= 1) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-bone-100/50">
      <p>
        Showing {start}-{end} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-bone-100/10 px-3 py-1.5 font-semibold uppercase tracking-[0.12em] transition-colors hover:border-gold-500/30 hover:text-gold-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Prev
        </button>
        <span className="font-mono text-bone-100/70">
          {page} / {pages}
        </span>
        <button
          type="button"
          disabled={page >= pages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-bone-100/10 px-3 py-1.5 font-semibold uppercase tracking-[0.12em] transition-colors hover:border-gold-500/30 hover:text-gold-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
