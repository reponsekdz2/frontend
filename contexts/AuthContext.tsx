
import React, { createContext, useState, ReactNode, useMemo } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  tenant: string | null;
  login: (tenant: string, username: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [tenant, setTenant] = useState<string | null>(null);

  const login = (tenantId: string, username: string) => {
    // In a real app, you would make an API call here
    console.log(`Logging in with tenant: ${tenantId}, user: ${username}`);
    setIsAuthenticated(true);
    setTenant(tenantId);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setTenant(null);
  };

  const value = useMemo(() => ({
    isAuthenticated,
    tenant,
    login,
    logout,
  }), [isAuthenticated, tenant]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
