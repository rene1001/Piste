import { create } from 'zustand';
import { User } from '../types';
import { mockUsers } from '../mocks/users';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email: string) => {
    // Mock login logic
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      set({ user, isAuthenticated: true });
      localStorage.setItem('piste_user', JSON.stringify(user));
      return true;
    }
    return false;
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('piste_user');
  }
}));
