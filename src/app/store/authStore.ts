import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 800));
        set({
          user: { id: "1", name: "kaqua", email },
          token: "mock-jwt-token",
          isAuthenticated: true,
          isLoading: false,
        });
      },

      loginWithGoogle: async () => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1000));
        set({
          user: { id: "2", name: "Google User", email: "user@gmail.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=google" },
          token: "mock-google-token",
          isAuthenticated: true,
          isLoading: false,
        });
      },

      loginWithApple: async () => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1000));
        set({
          user: { id: "3", name: "Apple User", email: "user@icloud.com" },
          token: "mock-apple-token",
          isAuthenticated: true,
          isLoading: false,
        });
      },

      register: async (name: string, email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 800));
        set({
          user: { id: "1", name, email },
          token: "mock-jwt-token",
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },

      setUser: (user: User) => set({ user }),
    }),
    { name: "dac-studio-auth" },
  ),
);
