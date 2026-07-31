import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOCK_USERS, User } from '@/constants/mockData';

type AuthState = 'loading' | 'onboarding' | 'auth' | 'authenticated';

type AuthContextType = {
  authState: AuthState;
  currentUser: User | null;
  login: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
  completeOnboarding: () => void;
  completeProfile: () => void;
};

const AuthContext = createContext<AuthContextType>({
  authState: 'loading',
  currentUser: null,
  login: async () => {},
  logout: async () => {},
  completeOnboarding: () => {},
  completeProfile: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const onboarded = await AsyncStorage.getItem('tb_onboarded');
      const userId = await AsyncStorage.getItem('tb_user_id');
      if (userId) {
        const user = MOCK_USERS.find((u) => u.id === userId) ?? MOCK_USERS[5];
        setCurrentUser(user);
        setAuthState('authenticated');
      } else if (onboarded) {
        setAuthState('auth');
      } else {
        setAuthState('onboarding');
      }
    } catch {
      setAuthState('onboarding');
    }
  }

  function completeOnboarding() {
    AsyncStorage.setItem('tb_onboarded', 'true');
    setAuthState('auth');
  }

  async function login(_phone: string) {
    // Simulate OTP verification & login
    await AsyncStorage.setItem('tb_user_id', 'me');
    setCurrentUser(MOCK_USERS[5]);
    setAuthState('authenticated');
  }

  async function logout() {
    await AsyncStorage.removeItem('tb_user_id');
    setCurrentUser(null);
    setAuthState('auth');
  }

  function completeProfile() {
    setAuthState('authenticated');
  }

  return (
    <AuthContext.Provider value={{ authState, currentUser, login, logout, completeOnboarding, completeProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
