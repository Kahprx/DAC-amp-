import { create } from "zustand";
import type { EQBand } from "./profileStore";

export type EqState = {
  bands: EQBand[];
  globalGain: number;
  isEnabled: boolean;
  isSending: boolean;
  lastSentAt: string | null;
  setBands: (bands: EQBand[]) => void;
  updateBand: (id: string, data: Partial<EQBand>) => void;
  toggleBand: (id: string) => void;
  setGlobalGain: (gain: number) => void;
  setEnabled: (enabled: boolean) => void;
  setSending: (sending: boolean) => void;
  resetToFlat: () => void;
};

const createFlatBands = (): EQBand[] =>
  [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000].map((freq, i) => ({
    id: `band-${i}`,
    frequency: freq,
    gain: 0,
    q: 0.7,
    filterType: "peak" as const,
    enabled: true,
  }));

export const useEqStore = create<EqState>()((set) => ({
  bands: createFlatBands(),
  globalGain: 0,
  isEnabled: true,
  isSending: false,
  lastSentAt: null,

  setBands: (bands: EQBand[]) => set({ bands }),

  updateBand: (id: string, data: Partial<EQBand>) =>
    set((state) => ({
      bands: state.bands.map((b) => (b.id === id ? { ...b, ...data } : b)),
    })),

  toggleBand: (id: string) =>
    set((state) => ({
      bands: state.bands.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b)),
    })),

  setGlobalGain: (globalGain: number) => set({ globalGain }),

  setEnabled: (isEnabled: boolean) => set({ isEnabled }),

  setSending: (isSending: boolean) => set({ isSending }),

  resetToFlat: () => set({ bands: createFlatBands(), globalGain: 0 }),
}));
