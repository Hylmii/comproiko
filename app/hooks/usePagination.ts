'use client';

import { useState, useCallback, useMemo } from 'react';

interface UsePaginationOptions {
  /** Total number of items */
  totalItems: number;
  /** How many items to show per page */
  itemsPerPage: number;
}

/**
 * Generic pagination hook.
 *
 * Usage:
 * ```tsx
 * const { page, pageCount, canPrev, canNext, prev, next, setPage, startIndex, endIndex } =
 *   usePagination({ totalItems: projects.length, itemsPerPage: 9 });
 *
 * const visibleItems = projects.slice(startIndex, endIndex);
 * ```
 */
export function usePagination({ totalItems, itemsPerPage }: UsePaginationOptions) {
  const [page, setPage] = useState(0);

  const pageCount = useMemo(
    () => Math.max(1, Math.ceil(totalItems / itemsPerPage)),
    [totalItems, itemsPerPage],
  );

  // Clamp page to valid range when data changes
  const safePage = Math.min(page, pageCount - 1);

  const canPrev = safePage > 0;
  const canNext = safePage < pageCount - 1;

  const prev = useCallback(() => setPage((p) => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage((p) => Math.min(pageCount - 1, p + 1)), [pageCount]);

  const startIndex = safePage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return {
    page: safePage,
    pageCount,
    canPrev,
    canNext,
    prev,
    next,
    setPage,
    startIndex,
    endIndex,
  };
}
