import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import { AuthContext } from '../context/AuthContext.jsx';

export default function CheckoutView() {
  const { items, totalAmount, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleConfirmPayment = () => {
    window.alert('¡Pedido realizado con éxito! Gracias por comprar en Relatos de Papel.');
    clearCart();
    navigate('/home');
  };

  return (
    <section className="container checkout-section">
      <h1>Resumen y Pago del Pedido</h1>
      <p className="checkout-user">
        Comprador: <strong>{user.name}</strong> ({user.email}) · Envío a: {user.address}
      </p>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>Tu carrito está vacío en este momento.</p>
          <Link to="/home" className="btn btn--primary">
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <div className="checkout-card">
          <ul className="checkout-list">
            {items.map((item) => (
              <li key={item.id} className="checkout-list__row">
                <span>
                  {item.title} <em>(×{item.quantity})</em>
                </span>
                <strong>{(item.price * item.quantity).toFixed(2)} €</strong>
              </li>
            ))}
          </ul>

          <div className="checkout-total">
            <span>Total a pagar:</span>
            <strong>{totalAmount.toFixed(2)} €</strong>
          </div>

          <div className="checkout-actions">
            <Link to="/home" className="btn btn--outline">
              Seguir comprando
            </Link>
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleConfirmPayment}
            >
              Confirmar y pagar pedido
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
