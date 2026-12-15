import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';

export default function CartDrawer() {
  const { items, isOpen, totalAmount, removeFromCart, closeCart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const isVisibleOnRoute =
    location.pathname === '/home' || location.pathname.startsWith('/book/');

  if (!isVisibleOnRoute || !isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Carrito de compra"
      >
        <div className="cart-drawer__header">
          <h2>Tu Carrito</h2>
          <button type="button" className="btn-icon" onClick={closeCart} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="cart-drawer__empty">
            Aún no has añadido libros al carrito. Entra en la ficha de un libro para añadirlo.
          </p>
        ) : (
          <>
            <ul className="cart-drawer__list">
              {items.map((item) => (
                <li key={item.id} className="cart-drawer__item">
                  <div>
                    <strong>{item.title}</strong>
                    <p className="cart-drawer__item-meta">
                      {item.quantity} × {item.price.toFixed(2)} €
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__total">
                <span>Total estimado:</span>
                <strong>{totalAmount.toFixed(2)} €</strong>
              </div>
              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={handleCheckout}
              >
                Proceder al checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
