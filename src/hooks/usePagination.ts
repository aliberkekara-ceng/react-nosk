import { useMemo } from "react";

interface UsePaginationProps<T> {
  items: T[];
  itemsPerPage: number;
  currentPage: number;
}

export const usePagination = <T,>({ 
  items, 
  itemsPerPage, 
  currentPage 
}: UsePaginationProps<T>) => {
  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return items.slice(startIndex, startIndex + itemsPerPage);
  }, [items, currentPage, itemsPerPage]);

  return {
    totalPages,
    paginatedItems,
  };
};
