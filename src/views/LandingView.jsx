import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingView() {
  return (
    <section className="landing">
      <div className="landing__card">
        <span className="badge">Librería Independiente · Desde 1998</span>
        <h1 className="landing__title">Relatos de Papel</h1>
        <p className="landing__subtitle">
          Historias seleccionadas con mimo, ahora disponibles desde cualquier lugar en formato
          físico y digital. Explora nuestro catálogo y encuentra tu próxima lectura.
        </p>
        <div className="landing__actions">
          <Link to="/home" className="btn btn--primary">
            Explorar catálogo
          </Link>
          <Link to="/login" className="btn btn--outline">
            Iniciar sesión
          </Link>
        </div>
      </div>
    </section>
  );
}
