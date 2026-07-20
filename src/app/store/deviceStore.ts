import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DeviceInfo = {
  id: string;
  name: string;
  productName: string;
  vendorId?: string;
  productId?: string;
  serialNumber?: string;
  transport: "webusb" | "webhid" | "none";
  sampleRate?: number;
  bitDepth?: number;
  outputGain?: number;
  temperature?: number;
  cpuUsage?: number;
  firmwareVersion?: string;
  connectedAt: string;
};

type DeviceState = {
  device: DeviceInfo | null;
  isConnected: boolean;
  isScanning: boolean;
  pairedDevices: DeviceInfo[];
  connect: (device: DeviceInfo) => void;
  disconnect: () => void;
  setScanning: (scanning: boolean) => void;
  updateDeviceInfo: (info: Partial<DeviceInfo>) => void;
  addPairedDevice: (device: DeviceInfo) => void;
  removePairedDevice: (id: string) => void;
};

export const useDeviceStore = create<DeviceState>()(
  persist(
    (set) => ({
      device: null,
      isConnected: false,
      isScanning: false,
      pairedDevices: [],

      connect: (device: DeviceInfo) =>
        set({
          device,
          isConnected: true,
          pairedDevices: (prev) => {
            const existing = useDeviceStore.getState().pairedDevices;
            if (existing.some((d) => d.id === device.id)) return existing;
            return [...existing, device];
          },
        }),

      disconnect: () =>
        set({ device: null, isConnected: false }),

      setScanning: (isScanning: boolean) => set({ isScanning }),

      updateDeviceInfo: (info: Partial<DeviceInfo>) =>
        set((state) => ({
          device: state.device ? { ...state.device, ...info } : null,
        })),

      addPairedDevice: (device: DeviceInfo) =>
        set((state) => ({
          pairedDevices: state.pairedDevices.some((d) => d.id === device.id)
            ? state.pairedDevices
            : [...state.pairedDevices, device],
        })),

      removePairedDevice: (id: string) =>
        set((state) => ({
          pairedDevices: state.pairedDevices.filter((d) => d.id !== id),
        })),
    }),
    { name: "dac-studio-device" },
  ),
);
