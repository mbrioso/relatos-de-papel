import { useState, useEffect } from 'react';

export function useBookSearch(books, initialQuery = '') {
  const [query, setQuery] = useState(initialQuery);
  const [filteredBooks, setFilteredBooks] = useState(books);

  useEffect(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      setFilteredBooks(books);
      return;
    }
    const matches = books.filter((book) =>
      book.title.toLowerCase().includes(normalized)
    );
    setFilteredBooks(matches);
  }, [books, query]);

  return {
    query,
    setQuery,
    filteredBooks
  };
}
