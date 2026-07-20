import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { EQ_BANDS, HEADPHONES, SOUND_PROFILES, type Headphone, type SoundProfile } from "../data/audioData";
import { DAC_DEVICES, type DacDevice } from "../data/dacData";

type FlowState = {
  connected: boolean;
  selectedDacId: string | null;
  selectedHeadphoneId: string | null;
  selectedPresetId: string | null;
  eqBands: number[];
  lastSavedAt: string | null;
  connectedDeviceName: string | null;
};

type MvpFlowContextValue = FlowState & {
  selectedDac: DacDevice;
  selectedHeadphone: Headphone;
  selectedPreset: SoundProfile;
  connectDac: (id?: string, name?: string) => void;
  selectDac: (id: string) => void;
  selectHeadphone: (id: string) => void;
  selectPreset: (id: string) => void;
  setEqBand: (index: number, value: number) => void;
  resetEq: () => void;
  saveToDac: () => Promise<{ ok: boolean; error?: string }>;
};

const STORAGE_KEY = "dac-amp-mvp-flow";

const getDacById = (id: string | null) =>
  DAC_DEVICES.find((dac) => dac.id === id) ?? DAC_DEVICES[0];

const getPresetById = (id: string | null) =>
  SOUND_PROFILES.find((preset) => preset.id === id) ?? SOUND_PROFILES[0];

const clonePresetEq = (id: string | null) => [...getPresetById(id).eqShape];

const DEFAULT_STATE: FlowState = {
  connected: false,
  selectedDacId: null,
  selectedHeadphoneId: null,
  selectedPresetId: null,
  eqBands: clonePresetEq(null),
  lastSavedAt: null,
  connectedDeviceName: null,
};

function normalizeState(raw: Partial<FlowState> | null | undefined): FlowState {
  if (!raw) {
    return DEFAULT_STATE;
  }

  const selectedDacId =
    typeof raw.selectedDacId === "string" &&
    DAC_DEVICES.some((dac) => dac.id === raw.selectedDacId)
      ? raw.selectedDacId
      : DEFAULT_STATE.selectedDacId;
  const selectedPresetId =
    typeof raw.selectedPresetId === "string" ? raw.selectedPresetId : null;
  const selectedHeadphoneId =
    typeof raw.selectedHeadphoneId === "string" ? raw.selectedHeadphoneId : null;
  const eqBands =
    Array.isArray(raw.eqBands) &&
    raw.eqBands.length === EQ_BANDS.length &&
    raw.eqBands.every((value) => typeof value === "number")
      ? raw.eqBands
      : clonePresetEq(selectedPresetId);

  return {
    connected: Boolean(raw.connected),
    selectedDacId,
    selectedHeadphoneId,
    selectedPresetId,
    eqBands,
    lastSavedAt: typeof raw.lastSavedAt === "string" ? raw.lastSavedAt : null,
    connectedDeviceName: typeof raw.connectedDeviceName === "string" ? raw.connectedDeviceName : null,
  };
}

function loadState(): FlowState {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATE;
    }

    return normalizeState(JSON.parse(raw) as Partial<FlowState>);
  } catch {
    return DEFAULT_STATE;
  }
}

const MvpFlowContext = createContext<MvpFlowContextValue | null>(null);

export function MvpFlowProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FlowState>(() => loadState());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const selectedDac = getDacById(state.selectedDacId);
  const selectedHeadphone =
    HEADPHONES.find((headphone) => headphone.id === state.selectedHeadphoneId) ??
    HEADPHONES[0];
  const selectedPreset = getPresetById(state.selectedPresetId);

  const selectDac = (id: string) => {
    setState((prev) => ({
      ...prev,
      selectedDacId: id,
      connected: false,
      lastSavedAt: null,
    }));
  };

  const connectDac = (id?: string, name?: string) => {
    setState((prev) => {
      const nextDacId = id ?? prev.selectedDacId ?? DEFAULT_STATE.selectedDacId;
      return {
        ...prev,
        selectedDacId: nextDacId,
        connectedDeviceName: name ?? prev.connectedDeviceName,
        connected: true,
      };
    });
  };

  const selectHeadphone = (id: string) => {
    setState((prev) => ({ ...prev, selectedHeadphoneId: id }));
  };

  const selectPreset = (id: string) => {
    setState((prev) => ({
      ...prev,
      selectedPresetId: id,
      eqBands: clonePresetEq(id),
    }));
  };

  const setEqBand = (index: number, value: number) => {
    setState((prev) => {
      const next = [...prev.eqBands];
      next[index] = value;
      return { ...prev, eqBands: next };
    });
  };

  const resetEq = () => {
    setState((prev) => ({
      ...prev,
      eqBands: clonePresetEq(prev.selectedPresetId),
    }));
  };

  const saveToDac = async () => {
    const { sendEqToDevice } = await import("../utils/walkplayHid");
    const result = await sendEqToDevice(state.eqBands);
    if (result.ok) {
      setState((prev) => ({ ...prev, connected: true, lastSavedAt: new Date().toISOString() }));
    }
    return result;
  };

  return (
    <MvpFlowContext.Provider
      value={{
        ...state,
        selectedDac,
        selectedHeadphone,
        selectedPreset,
        connectDac,
        selectDac,
        selectHeadphone,
        selectPreset,
        setEqBand,
        resetEq,
        saveToDac,
      }}
    >
      {children}
    </MvpFlowContext.Provider>
  );
}

export function useMvpFlow() {
  const context = useContext(MvpFlowContext);

  if (!context) {
    throw new Error("useMvpFlow must be used within MvpFlowProvider");
  }

  return context;
}
