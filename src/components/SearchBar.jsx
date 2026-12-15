import React from 'react';

export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="book-search-input" className="sr-only">
        Buscar libro por título
      </label>
      <input
        id="book-search-input"
        type="search"
        className="search-bar__input"
        placeholder="Buscar libros por título (ej. La sombra del viento, Dune, Ficciones)..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      {query && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onQueryChange('')}
        >
          Limpiar
        </button>
      )}
    </div>
  );
}
