interface PaginationControlsProps {
  page: number;
  pageCount: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  /** Additional wrapper classes */
  className?: string;
  /** Button size variant */
  size?: 'sm' | 'lg';
}

/**
 * Pagination arrows + page indicator.
 * Used in both desktop (sm) and mobile (lg) variants.
 */
export default function PaginationControls({
  page,
  pageCount,
  canPrev,
  canNext,
  onPrev,
  onNext,
  className = '',
  size = 'sm',
}: PaginationControlsProps) {
  const btnSize = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const iconSize = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous page"
        className={`flex items-center justify-center ${btnSize} rounded-full disabled:opacity-40 transition-all`}
        style={{ background: !canPrev ? 'rgba(15,23,42,0.6)' : undefined }}
      >
        <svg className={`${iconSize} text-white`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="text-zinc-400 text-sm">
        {page + 1} / {pageCount}
      </div>

      <button
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next page"
        className={`flex items-center justify-center ${btnSize} rounded-full disabled:opacity-40 transition-all`}
        style={{ background: !canNext ? 'rgba(15,23,42,0.6)' : undefined }}
      >
        <svg className={`${iconSize} text-white`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
