import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

export default function ProfileView() {
  const { user } = useContext(AuthContext);
  const lastFiveOrders = user.recentOrders.slice(0, 5);

  return (
    <section className="container profile-section">
      <div className="profile-header">
        <div>
          <h1>Perfil del Lector</h1>
          <p>Información personal e historial reciente de compras.</p>
        </div>
        <Link to="/home" className="btn btn--primary">
          Explorar catálogo
        </Link>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h2>Datos de la cuenta</h2>
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Correo:</strong> {user.email}</p>
          <p><strong>Miembro desde:</strong> {user.memberSince}</p>
          <p><strong>Género favorito:</strong> {user.favoriteGenre}</p>
          <p><strong>Dirección de envío:</strong> {user.address}</p>
        </div>

        <div className="profile-card">
          <h2>Últimos 5 pedidos realizados</h2>
          <div className="orders-list">
            {lastFiveOrders.map((order) => (
              <div key={order.id} className="order-item">
                <div className="order-item__top">
                  <strong>{order.id}</strong>
                  <span className="order-badge">{order.status}</span>
                </div>
                <p className="order-item__books">{order.items.join(', ')}</p>
                <div className="order-item__bottom">
                  <span>Fecha: {order.date}</span>
                  <strong>{order.total.toFixed(2)} €</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
