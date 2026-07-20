import { useState, useCallback } from "react";
import { useDeviceStore } from "../../store/deviceStore";
import { useUIStore } from "../../store/uiStore";

function detectType(label: string): "Built-in" | "External" {
  const builtIn = ["realtek", "nvidia", "intel", "amd", "hd audio", "high definition", "hdmi", "displayport", "spdif", "s/pidf"];
  const lower = label.toLowerCase();
  if (builtIn.some((kw) => lower.includes(kw))) return "Built-in";
  return "External";
}

export default function DeviceSettings() {
  const { isConnected, device, connect, disconnect } = useDeviceStore();
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [scanning, setScanning] = useState(false);
  const [pairing, setPairing] = useState(false);

  const scanDevices = useCallback(async () => {
    setScanning(true);
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      setAudioDevices(all.filter((d) => d.kind === "audiooutput" && detectType(d.label) === "External"));
    } catch { setAudioDevices([]); }
    setScanning(false);
  }, []);

  const handleConnect = async (devLabel: string) => {
    setPairing(true);
    const browser = navigator as any;
    let dev: any = null;
    if (browser.usb?.getDevices) {
      try { const arr = await browser.usb.getDevices(); if (arr.length > 0) dev = arr[0]; } catch {}
    }
    if (!dev && browser.usb?.requestDevice) {
      try { dev = await browser.usb.requestDevice({ filters: [{ classCode: 0x01 }] }); } catch {}
    }
    if (dev) {
      connect({
        id: dev.productName || devLabel, name: devLabel,
        productName: dev.productName || devLabel,
        vendorId: dev.vendorId?.toString(16), productId: dev.productId?.toString(16),
        transport: "webusb", connectedAt: new Date().toISOString(),
      });
    }
    setPairing(false);
  };

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Device Management</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Connect and configure your DAC hardware</p>
      </div>

      {/* Connected */}
      {isConnected && device ? (
        <div className="card" style={{
          padding: 20, marginBottom: 16,
          borderColor: "rgba(0,200,83,0.2)",
          background: "linear-gradient(135deg, rgba(0,200,83,0.04), transparent)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: "rgba(0,200,83,0.1)", display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: 22, flexShrink: 0,
            }}>🎯</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#EDEDED" }}>{device.productName}</div>
              <div className="badge" style={{ background: "rgba(0,200,83,0.1)", color: "var(--success)", marginTop: 4, width: "fit-content" }}>
                <span className="badge-dot" style={{ background: "var(--success)", animation: "breathe 2s ease-in-out infinite" }} />
                Connected via {device.transport.toUpperCase()}
              </div>
            </div>
            <button onClick={disconnect} className="btn btn-ghost" style={{ color: "#FF5252", borderColor: "rgba(255,82,82,0.2)", background: "rgba(255,82,82,0.06)" }}>
              Disconnect
            </button>
          </div>

          {/* Info grid */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 12, marginTop: 16, paddingTop: 16,
            borderTop: "1px solid rgba(0,200,83,0.08)",
          }}>
            {[
              { label: "Sample Rate", value: device.sampleRate ? `${device.sampleRate / 1000} kHz` : "44.1 kHz" },
              { label: "Bit Depth", value: device.bitDepth ? `${device.bitDepth}-bit` : "24-bit" },
              { label: "Firmware", value: device.firmwareVersion || "v1.0.0" },
              { label: "Output Gain", value: device.outputGain ? `${device.outputGain} dB` : "0 dB" },
            ].map((info) => (
              <div key={info.label}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>{info.label}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#EDEDED" }}>{info.value}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: 32, marginBottom: 16, textAlign: "center" }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🔌</div>
          <div style={{ fontSize: 17, fontWeight: 600, color: "#EDEDED", marginBottom: 4 }}>No device connected</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 18 }}>Connect your DAC via USB to get started</div>
          <button onClick={scanDevices} className="btn btn-primary" style={{ fontSize: 13, padding: "10px 28px" }}>
            {scanning ? "Scanning..." : "Scan for Devices"}
          </button>
        </div>
      )}

      {/* Device list */}
      {audioDevices.length > 0 && !isConnected && (
        <div className="card" style={{ padding: 16, marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>
            Available Devices ({audioDevices.length})
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {audioDevices.map((dev) => (
              <div key={dev.deviceId} className="card" style={{
                padding: "10px 14px", display: "flex",
                alignItems: "center", justifyContent: "space-between",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 18 }}>🎧</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#EDEDED" }}>{dev.label || "Unknown Device"}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>USB Audio Device</div>
                  </div>
                </div>
                <button onClick={() => handleConnect(dev.label)} disabled={pairing}
                  className="btn btn-primary" style={{ fontSize: 11, padding: "5px 14px", opacity: pairing ? 0.5 : 1 }}>
                  {pairing ? "Pairing..." : "Connect"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audio Settings */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>
          Audio Settings
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Output Mode", options: ["USB", "SPDIF", "Bluetooth", "Analog"] },
            { label: "Gain Mode", options: ["Low", "High"] },
            { label: "Filter", options: ["Fast", "Slow", "Phase"] },
            { label: "Input Source", options: ["USB", "Optical", "Coaxial"] },
          ].map((setting) => (
            <div key={setting.label} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "6px 0",
            }}>
              <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{setting.label}</span>
              <select className="select">
                {setting.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
