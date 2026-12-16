import React from 'react';
import { mockBooks } from '../data/mockBooks.js';
import { useBookSearch } from '../hooks/useBookSearch.js';
import SearchBar from '../components/SearchBar.jsx';
import BookCard from '../components/BookCard.jsx';
import Pagination from '../components/Pagination.jsx';

export default function HomeView() {
  const {
    query,
    setQuery,
    paginatedBooks,
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    goToPage
  } = useBookSearch(mockBooks, 12);

  return (
    <section className="container">
      <div className="home-header">
        <h1>Catálogo de Libros</h1>
        <p>Selecciona un libro para consultar su ficha detallada y añadirlo al carrito.</p>

        <SearchBar
          query={query}
          onQueryChange={setQuery}
        />
      </div>

      {paginatedBooks.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron libros que coincidan con tu búsqueda.</p>
          {query && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setQuery('')}
              style={{ marginTop: '1rem' }}
            >
              Limpiar búsqueda
            </button>
          )}
        </div>
      ) : (
        <div className="books-grid">
          {paginatedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={goToPage}
      />
    </section>
  );
}
