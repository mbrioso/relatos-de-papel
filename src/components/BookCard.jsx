import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link to={`/book/${book.id}`} className="book-card__link">
        <div
          className="book-card__cover"
          style={{ backgroundColor: book.coverColor }}
          aria-hidden="true"
        >
          <span className="book-card__cover-genre">{book.genre}</span>
          <h3 className="book-card__cover-title">{book.title}</h3>
          <span className="book-card__cover-author">{book.author}</span>
        </div>

        <div className="book-card__body">
          <h2 className="book-card__title">{book.title}</h2>
          <p className="book-card__author">{book.author}</p>
          <div className="book-card__footer">
            <span className="book-card__price">{book.price.toFixed(2)} €</span>
            <span className="book-card__cta">Ver detalles →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
