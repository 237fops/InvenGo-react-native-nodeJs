import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRealm } from '@realm/react';
import axios from 'axios';
import  API_URL  from '../services/api';
import { User } from '../models/User';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const realm = useRealm();

  useEffect(() => {
    const savedUsers = realm.objects('User');
    if (savedUsers.length > 0) {
      const savedUser = savedUsers[0] as any;
      setUser(savedUser as User);
      setToken(savedUser.token);
    }
  }, [realm]);

  const login = async (username: string, password: string) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { username, password });
      const { user: userData, token: tokenData } = response.data as { user: User; token: string };
      setUser(userData);
      setToken(tokenData);
      realm.write(() => {
        realm.delete(realm.objects('User'));
        realm.create('User', { ...userData, token: tokenData });
      });
    } catch (error) {
      throw new Error('Login failed');
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    realm.write(() => {
      realm.delete(realm.objects('User'));
    });
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
