import { useState, useMemo, useEffect } from 'react';

export function useBookSearch(books, pageSize = 12) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const unique = new Set(books.map((b) => b.category));
    return ['Todas', ...Array.from(unique)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        selectedCategory === 'Todas' || book.category === selectedCategory;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.id.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [books, query, selectedCategory]);

  // Reiniciar a la página 1 cuando cambian búsqueda o categoría
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategory, pageSize]);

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
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredBooks,
    paginatedBooks,
    currentPage: safePage,
    totalPages,
    totalItems,
    pageSize,
    goToPage
  };
}
