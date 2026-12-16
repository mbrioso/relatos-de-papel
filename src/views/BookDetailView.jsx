import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockBooks } from '../data/mockBooks.js';
import { CartContext } from '../context/CartContext.jsx';

export default function BookDetailView() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const found = mockBooks.find((item) => item.id === id) || null;
    setBook(found);
  }, [id]);

  if (!book) {
    return (
      <section className="container empty-state">
        <h2>Libro no encontrado</h2>
        <Link to="/home" className="btn btn--primary">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="container">
      <Link to="/home" className="back-link">
        ← Volver al catálogo
      </Link>

      <div className="book-detail">
        <div
          className="book-detail__cover"
          style={{ backgroundColor: book.coverColor || '#17365d' }}
          aria-hidden="true"
        >
          <span>{book.genre || book.category}</span>
          <h2>{book.title}</h2>
          <p>{book.author}</p>
        </div>

        <div className="book-detail__info">
          <span className="badge">{book.genre || book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-detail__author">Por {book.author}</p>
          <p className="book-detail__synopsis">{book.synopsis}</p>

          <ul className="book-detail__specs">
            <li><strong>ISBN:</strong> {book.isbn || 'N/D'}</li>
            <li><strong>Formato:</strong> {book.format || 'Tapa blanda'}</li>
            <li><strong>Páginas:</strong> {book.pages || 'N/D'}</li>
            <li><strong>Año:</strong> {book.year || 'N/D'}</li>
            <li><strong>Disponibilidad:</strong> {book.stock} unidades en stock</li>
          </ul>

          <div className="book-detail__purchase">
            <span className="book-detail__price">{book.price.toFixed(2)} €</span>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => addToCart(book)}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
