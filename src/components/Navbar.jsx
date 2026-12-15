import React, { useContext } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { CartContext } from '../context/CartContext.jsx';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const { totalItems, toggleCart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const showCartButton =
    location.pathname === '/home' || location.pathname.startsWith('/book/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo-mark">RP</span>
          <span>Relatos de Papel</span>
        </Link>

        <nav className="navbar__links" aria-label="Navegación principal">
          <NavLink to="/home" className={({ isActive }) => (isActive ? 'active' : '')}>
            Catálogo
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
                Mi Perfil ({user.name.split(' ')[0]})
              </NavLink>
              <button type="button" className="btn-link" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Iniciar sesión
            </NavLink>
          )}
        </nav>

        {showCartButton && (
          <button
            type="button"
            className="btn btn--secondary navbar__cart-btn"
            onClick={toggleCart}
            aria-label="Abrir carrito de compra"
          >
            Carrito ({totalItems})
          </button>
        )}
      </div>
    </header>
  );
}
