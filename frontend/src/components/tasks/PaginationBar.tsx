'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Pagination } from '@/types';
import { cn } from '@/lib/utils';

interface PaginationBarProps {
  pagination: Pagination;
  onPageChange: (page: number) => void;
}

export default function PaginationBar({ pagination, onPageChange }: PaginationBarProps) {
  const { page, totalPages, total, limit, hasPrev, hasNext } = pagination;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  if (totalPages <= 1) return null;

  const pages = [];
  const delta = 1;
  const range: (number | '...')[] = [];

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
      range.push(i);
    }
  }

  let prev: number | null = null;
  for (const item of range) {
    if (prev !== null && typeof item === 'number' && item - prev > 1) {
      pages.push('...');
    }
    pages.push(item);
    prev = typeof item === 'number' ? item : prev;
  }

  return (
    <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
      <p className="text-xs text-slate-500">
        Showing {start}–{end} of {total} tasks
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(page - 1)} disabled={!hasPrev}
          className="btn-secondary px-2 py-1.5 disabled:opacity-40">
          <ChevronLeft size={14} />
        </button>
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-slate-400 text-sm">…</span>
          ) : (
            <button key={p} onClick={() => onPageChange(p as number)}
              className={cn(
                'min-w-[32px] h-8 rounded-lg text-xs font-medium transition-colors',
                p === page
                  ? 'bg-brand-600 text-white'
                  : 'btn-secondary'
              )}>
              {p}
            </button>
          )
        )}
        <button onClick={() => onPageChange(page + 1)} disabled={!hasNext}
          className="btn-secondary px-2 py-1.5 disabled:opacity-40">
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
