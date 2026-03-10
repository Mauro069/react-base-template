import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// ─── Types ────────────────────────────────────────────────────────────────────

export type Theme = 'light' | 'dark' | 'system';

interface AppState {
  // UI State
  theme: Theme;
  isSidebarOpen: boolean;

  // User State (replace with your own)
  isAuthenticated: boolean;
  user: { id: string; name: string; email: string } | null;

  // Actions
  setTheme: (theme: Theme) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: AppState['user']) => void;
  logout: () => void;
  reset: () => void;
}

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState = {
  theme: 'system' as Theme,
  isSidebarOpen: true,
  isAuthenticated: false,
  user: null,
};

// ─── Store ────────────────────────────────────────────────────────────────────

/**
 * Global application store using Zustand.
 *
 * - `devtools`: Enables Redux DevTools integration in development.
 * - `persist`: Persists selected state slices to localStorage.
 *
 * Usage:
 *   const theme = useAppStore((state) => state.theme);
 *   const setTheme = useAppStore((state) => state.setTheme);
 */
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setTheme: (theme) => set({ theme }, false, 'setTheme'),

        toggleSidebar: () =>
          set((state) => ({ isSidebarOpen: !state.isSidebarOpen }), false, 'toggleSidebar'),

        setSidebarOpen: (open) => set({ isSidebarOpen: open }, false, 'setSidebarOpen'),

        setAuthenticated: (isAuthenticated) => set({ isAuthenticated }, false, 'setAuthenticated'),

        setUser: (user) => set({ user, isAuthenticated: !!user }, false, 'setUser'),

        logout: () => set({ user: null, isAuthenticated: false }, false, 'logout'),

        reset: () => set(initialState, false, 'reset'),
      }),
      {
        name: 'app-storage', // localStorage key
        partialize: (state) => ({
          // Only persist these fields:
          theme: state.theme,
          isSidebarOpen: state.isSidebarOpen,
        }),
      },
    ),
    { name: 'AppStore' },
  ),
);
