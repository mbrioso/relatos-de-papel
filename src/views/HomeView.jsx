import React from 'react';
import { mockBooks } from '../data/mockBooks.js';
import { useBookSearch } from '../hooks/useBookSearch.js';
import SearchBar from '../components/SearchBar.jsx';
import BookCard from '../components/BookCard.jsx';

export default function HomeView() {
  const { query, setQuery, filteredBooks } = useBookSearch(mockBooks);

  return (
    <section className="container">
      <div className="home-header">
        <div>
          <h1>Catálogo de Libros</h1>
          <p>Selecciona un libro para consultar su ficha detallada y añadirlo al carrito.</p>
        </div>
        <SearchBar query={query} onQueryChange={setQuery} />
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron libros cuyo título coincida con «{query}».</p>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}
