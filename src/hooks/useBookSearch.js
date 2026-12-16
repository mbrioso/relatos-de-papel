import { useState, useMemo, useEffect } from 'react';

export function useBookSearch(books, pageSize = 12) {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter((book) => book.title.toLowerCase().includes(q));
  }, [books, query]);

  // Reiniciar a la página 1 cuando cambian búsqueda o categoría
  useEffect(() => {
    setCurrentPage(1);
  }, [query, pageSize]);

  const totalItems = filteredBooks.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedBooks = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize;
    return filteredBooks.slice(startIndex, startIndex + pageSize);
  }, [filteredBooks, safePage, pageSize]);

  const goToPage = (page) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    query,
    setQuery,
    filteredBooks,
    paginatedBooks,
    currentPage: safePage,
    totalPages,
    totalItems,
    pageSize,
    goToPage
  };
}
