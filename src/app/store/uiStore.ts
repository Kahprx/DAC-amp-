import { create } from "zustand";

export type ActiveView = "dashboard" | "profiles" | "eq" | "simple" | "spectrum" | "visualization" | "community" | "marketplace" | "settings" | "firmware" | "ai" | "device" | "auth";

type UIState = {
  activeView: ActiveView;
  isMobileMenuOpen: boolean;
  isAIAssistantOpen: boolean;
  isDevicePanelOpen: boolean;
  notifications: number;
  setActiveView: (view: ActiveView) => void;
  toggleMobileMenu: () => void;
  toggleAIAssistant: () => void;
  toggleDevicePanel: () => void;
  setNotifications: (n: number) => void;
};

export const useUIStore = create<UIState>()((set) => ({
  activeView: "dashboard",
  isMobileMenuOpen: false,
  isAIAssistantOpen: false,
  isDevicePanelOpen: false,
  notifications: 3,

  setActiveView: (activeView: ActiveView) => set({ activeView, isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),
  toggleAIAssistant: () => set((s) => ({ isAIAssistantOpen: !s.isAIAssistantOpen })),
  toggleDevicePanel: () => set((s) => ({ isDevicePanelOpen: !s.isDevicePanelOpen })),
  setNotifications: (notifications: number) => set({ notifications }),
}));
