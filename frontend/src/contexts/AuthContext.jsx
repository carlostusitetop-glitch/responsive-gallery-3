import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(!!user);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem('user');
      setIsAuthenticated(false);
    }
  }, [user]);

  const login = (credentials) => {
    // Simulación de login - en producción esto sería una llamada a API
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      const adminUser = {
        id: 1,
        username: 'admin',
        role: 'admin',
        name: 'Administrador'
      };
      setUser(adminUser);
      return { success: true, user: adminUser };
    }
    return { success: false, error: 'Credenciales inválidas' };
  };

  const logout = () => {
    setUser(null);
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const canUpload = () => {
    return isAuthenticated && user?.role === 'admin';
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      isAdmin,
      canUpload
    }}>
      {children}
    </AuthContext.Provider>
  );
};