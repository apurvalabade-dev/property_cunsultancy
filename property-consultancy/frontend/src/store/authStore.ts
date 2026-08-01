import { create } from 'zustand';

export type UserRole = 'ADMIN' | 'AGENT' | 'CUSTOMER';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed?.state || { user: null, token: null, isAuthenticated: false };
    }
  } catch (e) {}
  return { user: null, token: null, isAuthenticated: false };
};

const initial = loadFromStorage();

export const useAuthStore = create<AuthState>()((set) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: initial.isAuthenticated,
  setAuth: (user, token) => {
    const state = { user, token, isAuthenticated: true };
    localStorage.setItem('auth-storage', JSON.stringify({ state }));
    set(state);
  },
  clearAuth: () => {
    localStorage.removeItem('auth-storage');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
