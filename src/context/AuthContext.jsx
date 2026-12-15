import React, { createContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mockUser.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('rdp_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('rdp_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('rdp_user');
    }
  }, [user]);

  const login = (email, password) => {
    if (
      email.trim().toLowerCase() === mockUser.email.toLowerCase() &&
      password === mockUser.password
    ) {
      const { password: _, ...safeUser } = mockUser;
      setUser(safeUser);
      return { ok: true };
    }
    return {
      ok: false,
      message: 'Credenciales inválidas. Usa lector@relatosdepapel.com / 123456'
    };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
