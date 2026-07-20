import { getDevice } from "./deviceStore";

const EQ_BAND_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const SAMPLE_RATE = 48000;
const Q = 0.707;

let _cachedDev: any = null;
let _cachedSend: ((pkt: Uint8Array) => Promise<void>) | null = null;

function float32ToBytes(value: number): Uint8Array {
  const buf = new ArrayBuffer(4);
  new DataView(buf).setFloat32(0, value, true);
  return new Uint8Array(buf);
}

function computePeakingCoeffs(freq: number, gainDb: number, q: number, fs: number) {
  if (Math.abs(gainDb) < 0.1) return { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0 };
  const A = Math.pow(10, gainDb / 40);
  const w0 = 2 * Math.PI * freq / fs;
  const cosW0 = Math.cos(w0);
  const sinW0 = Math.sin(w0);
  const alpha = sinW0 / (2 * q);
  const b0 = 1 + alpha * A;
  const b1 = -2 * cosW0;
  const b2 = 1 - alpha * A;
  const a0 = 1 + alpha / A;
  const a1 = -2 * cosW0;
  const a2 = 1 - alpha / A;
  return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
}

function buildReport(band: number, coeffIdx: number, value: number): Uint8Array {
  const buf = new Uint8Array(64);
  buf[0] = 0x4B; buf[1] = band; buf[2] = coeffIdx;
  buf.set(float32ToBytes(value), 3);
  return buf;
}

function buildCommitReport(): Uint8Array {
  const buf = new Uint8Array(64);
  buf[0] = 0x4B; buf[1] = 0xFF;
  return buf;
}

async function setupUsbSend(dev: any): Promise<(pkt: Uint8Array) => Promise<void>> {
  if (dev.opened === false) await dev.open();

  console.log("[walkplayHid] USB device:", dev.productName);

  // Vendor device-level control transfer (no config/claim needed)
  return async (pkt) => {
    const coeffBytes = float32ToBytes(new DataView(pkt.buffer, pkt.byteOffset + 3, 4).getFloat32(0, true));
    try {
      await dev.controlTransferOut({
        requestType: "vendor",
        recipient: "device",
        request: 0x4B,
        value: (pkt[1] << 8) | pkt[2],
        index: 0,
      }, coeffBytes);
    } catch {
      // Fallback: send full 64-byte report
      await dev.controlTransferOut({
        requestType: "vendor",
        recipient: "device",
        request: 0x4B,
        value: 0,
        index: 0,
      }, pkt);
    }
  };
}

async function setupHidSend(dev: any): Promise<(pkt: Uint8Array) => Promise<void>> {
  if (dev.opened === false) await dev.open();
  console.log("[walkplayHid] HID device:", dev.productName);

  if (typeof dev.sendReport === "function") {
    return async (pkt) => {
      try { await dev.sendReport(0x4B, pkt.slice(1)); } catch { await dev.sendReport(0x4B, pkt); }
    };
  }
  if (typeof dev.sendFeatureReport === "function") {
    return async (pkt) => {
      try { await dev.sendFeatureReport(0x4B, pkt.slice(1)); } catch { await dev.sendFeatureReport(0x4B, pkt); }
    };
  }
  throw new Error("HID device has neither sendReport nor sendFeatureReport");
}

export function clearEqCache() {
  _cachedDev = null;
  _cachedSend = null;
}

export async function sendEqToDevice(eqBands: number[]): Promise<{ ok: boolean; error?: string }> {
  const dev = getDevice();
  if (!dev) return { ok: false, error: "No device connected. Go to Connect page first." };

  const isUsb = typeof dev.controlTransferOut === "function" || typeof dev.transferOut === "function";
  const isHid = typeof dev.sendFeatureReport === "function" || typeof dev.sendReport === "function";

  if (!isUsb && !isHid) return { ok: false, error: "Device doesn't support HID or USB transfer." };

  try {
    if (!_cachedSend || _cachedDev !== dev) {
      _cachedDev = dev;
      _cachedSend = isUsb ? await setupUsbSend(dev) : await setupHidSend(dev);
    }
    const send = _cachedSend;

    const bands = Math.min(eqBands.length, 10);
    const packets: Uint8Array[] = [];
    for (let b = 0; b < bands; b++) {
      const coeffs = computePeakingCoeffs(EQ_BAND_FREQS[b], eqBands[b], Q, SAMPLE_RATE);
      const vals = [coeffs.b0, coeffs.b1, coeffs.b2, coeffs.a1, coeffs.a2];
      for (let c = 0; c < 5; c++) packets.push(buildReport(b, c, vals[c]));
    }
    packets.push(buildCommitReport());

    for (const pkt of packets) {
      await send(pkt);
    }

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: `Send failed: ${err?.message || err}` };
  }
}