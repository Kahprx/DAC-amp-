import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OutputMode = "usb" | "bluetooth" | "spdif" | "analog";
export type GainMode = "low" | "high";
export type FilterPreset = "fast" | "slow" | "phase";

type UISettings = {
  sidebarCollapsed: boolean;
  theme: "dark" | "light";
  visualizationEnabled: boolean;
  spectrumFps: number;
};

type NotificationPrefs = {
  firmwareUpdates: boolean;
  deviceEvents: boolean;
  marketplaceOffers: boolean;
  communityActivity: boolean;
};

type SettingsState = {
  outputMode: OutputMode;
  gainMode: GainMode;
  filterPreset: FilterPreset;
  sampleRate: number;
  bitDepth: number;
  bufferSize: number;
  ui: UISettings;
  notifications: NotificationPrefs;
  cloudSync: boolean;
  setOutputMode: (mode: OutputMode) => void;
  setGainMode: (mode: GainMode) => void;
  setFilterPreset: (preset: FilterPreset) => void;
  setSampleRate: (rate: number) => void;
  setBitDepth: (depth: number) => void;
  setBufferSize: (size: number) => void;
  toggleSidebar: () => void;
  setTheme: (theme: "dark" | "light") => void;
  setVisualizationEnabled: (v: boolean) => void;
  setNotificationPref: (key: keyof NotificationPrefs, value: boolean) => void;
  setCloudSync: (v: boolean) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      outputMode: "usb" as OutputMode,
      gainMode: "low" as GainMode,
      filterPreset: "fast" as FilterPreset,
      sampleRate: 44100,
      bitDepth: 24,
      bufferSize: 256,
      ui: { sidebarCollapsed: false, theme: "dark", visualizationEnabled: true, spectrumFps: 60 },
      notifications: { firmwareUpdates: true, deviceEvents: true, marketplaceOffers: false, communityActivity: true },
      cloudSync: true,

      setOutputMode: (outputMode: OutputMode) => set({ outputMode }),
      setGainMode: (gainMode: GainMode) => set({ gainMode }),
      setFilterPreset: (filterPreset: FilterPreset) => set({ filterPreset }),
      setSampleRate: (sampleRate: number) => set({ sampleRate }),
      setBitDepth: (bitDepth: number) => set({ bitDepth }),
      setBufferSize: (bufferSize: number) => set({ bufferSize }),
      toggleSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarCollapsed: !s.ui.sidebarCollapsed } })),
      setTheme: (theme: "dark" | "light") => set((s) => ({ ui: { ...s.ui, theme } })),
      setVisualizationEnabled: (visualizationEnabled: boolean) => set((s) => ({ ui: { ...s.ui, visualizationEnabled } })),
      setNotificationPref: (key: keyof NotificationPrefs, value: boolean) =>
        set((s) => ({ notifications: { ...s.notifications, [key]: value } })),
      setCloudSync: (cloudSync: boolean) => set({ cloudSync }),
    }),
    { name: "dac-studio-settings" },
  ),
);
