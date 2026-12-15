import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LandingView from './views/LandingView.jsx';
import LoginView from './views/LoginView.jsx';
import HomeView from './views/HomeView.jsx';
import BookDetailView from './views/BookDetailView.jsx';
import CheckoutView from './views/CheckoutView.jsx';
import ProfileView from './views/ProfileView.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <CartDrawer />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/login" element={<LoginView />} />
          <Route path="/home" element={<HomeView />} />
          <Route path="/book/:id" element={<BookDetailView />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <CheckoutView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileView />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
