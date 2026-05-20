import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
  email: string;
  id?: number;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (user: User) => void;
  loginAdmin: () => void;
  logout: () => void;
  logoutAdmin: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gamertech_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('gamertech_admin') === 'true';
  });

  const login = (userData: User) => {
    localStorage.setItem('gamertech_user', JSON.stringify(userData));
    setUser(userData);
  };

  const loginAdmin = () => {
    sessionStorage.setItem('gamertech_admin', 'true');
    setIsAdmin(true);
  };

  const logout = () => {
    localStorage.removeItem('gamertech_user');
    setUser(null);
  };

  const logoutAdmin = () => {
    sessionStorage.removeItem('gamertech_admin');
    setIsAdmin(false);
  };

  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('gamertech_user');
      setUser(saved ? JSON.parse(saved) : null);
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, loginAdmin, logout, logoutAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
