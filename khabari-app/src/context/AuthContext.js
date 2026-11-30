import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import { Storage } from '../utils/storage';
import { MOCK_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const restoreSession = async () => {
      try {
        const saved = await Storage.get('khabari_user');

        if (mounted && saved) {
          setUser(saved);
        }
      } catch (error) {
        console.error('Session restore error:', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (phone, password) => {
    const found = MOCK_USERS.find(
      (item) =>
        item.phone === phone.trim() &&
        item.password === password.trim()
    );

    if (!found) {
      return {
        success: false,
        message: 'Invalid phone number or password',
      };
    }

    setUser(found);
    await Storage.set('khabari_user', found);

    return {
      success: true,
      user: found,
    };
  };

  const quickLogin = async (role) => {
    const found = MOCK_USERS.find((item) => item.role === role);

    if (!found) {
      return;
    }

    setUser(found);
    await Storage.set('khabari_user', found);
  };

  const logout = async () => {
    setUser(null);
    await Storage.remove('khabari_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        quickLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}

