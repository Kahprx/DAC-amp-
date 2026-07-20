import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FilterType = "peak" | "lowshelf" | "highshelf" | "lowpass" | "highpass" | "notch";

export type EQBand = {
  id: string;
  frequency: number;
  gain: number;
  q: number;
  filterType: FilterType;
  enabled: boolean;
};

export type AudioProfile = {
  id: string;
  name: string;
  description: string;
  type: "music" | "gaming" | "movie" | "vocal" | "studio" | "bass" | "classical" | "custom";
  eqBands: EQBand[];
  gain: number;
  filters: string[];
  dspParameters: Record<string, number>;
  visualizationPreset: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

const DEFAULT_BANDS: EQBand[] = [
  { id: "1", frequency: 31, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "2", frequency: 62, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "3", frequency: 125, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "4", frequency: 250, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "5", frequency: 500, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "6", frequency: 1000, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "7", frequency: 2000, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "8", frequency: 4000, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "9", frequency: 8000, gain: 0, q: 0.7, filterType: "peak", enabled: true },
  { id: "10", frequency: 16000, gain: 0, q: 0.7, filterType: "peak", enabled: true },
];

const BUILTIN_PROFILES: AudioProfile[] = [
  {
    id: "flat", name: "Flat", description: "Neutral reference profile", type: "studio",
    eqBands: DEFAULT_BANDS.map((b) => ({ ...b })), gain: 0, filters: [], dspParameters: {},
    visualizationPreset: "spectrum", createdAt: "2024-01-01", updatedAt: "2024-01-01", isActive: true,
  },
  {
    id: "bass", name: "Bass Boost", description: "Enhanced low-end response", type: "bass",
    eqBands: DEFAULT_BANDS.map((b, i) => ({ ...b, gain: i < 3 ? 4 : i < 5 ? 2 : 0 })),
    gain: 0, filters: [], dspParameters: {}, visualizationPreset: "spectrum",
    createdAt: "2024-01-01", updatedAt: "2024-01-01", isActive: false,
  },
  {
    id: "vocal", name: "Vocal", description: "Enhanced vocal presence", type: "vocal",
    eqBands: DEFAULT_BANDS.map((b, i) => ({
      ...b, gain: i >= 4 && i <= 7 ? 3 : i === 8 ? 1.5 : 0,
    })),
    gain: 0, filters: [], dspParameters: {}, visualizationPreset: "waveform",
    createdAt: "2024-01-01", updatedAt: "2024-01-01", isActive: false,
  },
];

type ProfileState = {
  profiles: AudioProfile[];
  activeProfileId: string | null;
  isLoading: boolean;
  simpleMode: { bass: number; mid: number; treble: number; width: number; clarity: number; warmth: number };
  addProfile: (profile: AudioProfile) => void;
  updateProfile: (id: string, data: Partial<AudioProfile>) => void;
  deleteProfile: (id: string) => void;
  duplicateProfile: (id: string) => void;
  setActiveProfile: (id: string) => void;
  setSimpleMode: (key: string, value: number) => void;
  importProfile: (profile: AudioProfile) => void;
  exportProfile: (id: string) => AudioProfile | undefined;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profiles: BUILTIN_PROFILES,
      activeProfileId: "flat",
      isLoading: false,
      simpleMode: { bass: 50, mid: 50, treble: 50, width: 50, clarity: 50, warmth: 50 },

      addProfile: (profile: AudioProfile) =>
        set((state) => ({ profiles: [...state.profiles, profile] })),

      updateProfile: (id: string, data: Partial<AudioProfile>) =>
        set((state) => ({
          profiles: state.profiles.map((p) => (p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p)),
        })),

      deleteProfile: (id: string) =>
        set((state) => ({
          profiles: state.profiles.filter((p) => p.id !== id),
          activeProfileId: state.activeProfileId === id ? null : state.activeProfileId,
        })),

      duplicateProfile: (id: string) => {
        const profile = get().profiles.find((p) => p.id === id);
        if (!profile) return;
        const clone: AudioProfile = {
          ...profile,
          id: `${profile.id}-copy-${Date.now()}`,
          name: `${profile.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: false,
        };
        set((state) => ({ profiles: [...state.profiles, clone] }));
      },

      setActiveProfile: (id: string) =>
        set((state) => ({
          activeProfileId: id,
          profiles: state.profiles.map((p) => ({ ...p, isActive: p.id === id })),
        })),

      setSimpleMode: (key: string, value: number) =>
        set((state) => ({ simpleMode: { ...state.simpleMode, [key]: value } })),

      importProfile: (profile: AudioProfile) =>
        set((state) => ({ profiles: [...state.profiles, profile] })),

      exportProfile: (id: string) => get().profiles.find((p) => p.id === id),
    }),
    { name: "dac-studio-profiles" },
  ),
);

export function getActiveProfile(): AudioProfile | null {
  const state = useProfileStore.getState();
  return state.profiles.find((p) => p.id === state.activeProfileId) ?? null;
}
