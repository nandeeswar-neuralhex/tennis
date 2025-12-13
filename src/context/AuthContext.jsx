import { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mockUser';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedAuth = localStorage.getItem('tennis_auth');
    if (storedAuth) {
      const authData = JSON.parse(storedAuth);
      setUser(authData.user);
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login - any email/password works
    const userData = { ...mockUser, email };
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('tennis_auth', JSON.stringify({ user: userData }));
    return Promise.resolve(userData);
  };

  const signup = (name, email, password) => {
    // Mock signup - any data works
    const userData = { ...mockUser, name, email };
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('tennis_auth', JSON.stringify({ user: userData }));
    return Promise.resolve(userData);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('tennis_auth');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
