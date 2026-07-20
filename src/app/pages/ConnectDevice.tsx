import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { Loader, Monitor, RefreshCw } from "lucide-react";
import { useMvpFlow } from "../state/mvpFlow";
import { setDevice } from "../utils/deviceStore";
import { clearEqCache } from "../utils/walkplayHid";

function detectType(label: string): "Built-in" | "External" {
  const builtIn = [
    "realtek", "nvidia", "intel", "amd", "hd audio", "high definition",
    "hdmi", "displayport", "spdif", "s/pidf",
  ];
  const lower = label.toLowerCase();
  if (builtIn.some((kw) => lower.includes(kw))) return "Built-in";
  return "External";
}

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: "grid" },
  { label: "Devices", path: "/connect-device", icon: "monitor" },
  { label: "Firmware", path: "#", icon: "chip" },
  { label: "Settings", path: "/settings", icon: "settings" },
];

export default function ConnectDevice() {
  const navigate = useNavigate();
  const { connectDac, selectDac, connected, connectedDeviceName } = useMvpFlow();
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [scanning, setScanning] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [pairingId, setPairingId] = useState<string | null>(null);

  const fetchDevices = useCallback(async () => {
    setScanning(true);
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      const ext = all.filter(
        (d) => d.kind === "audiooutput" && detectType(d.label) === "External",
      );
      setAudioDevices(ext);
    } catch {
      setAudioDevices([]);
    } finally {
      setScanning(false);
    }
  }, []);

  useEffect(() => {
    fetchDevices();
    navigator.mediaDevices.addEventListener("devicechange", fetchDevices);
    return () => navigator.mediaDevices.removeEventListener("devicechange", fetchDevices);
  }, [fetchDevices]);

  async function handleConnectClick(devLabel: string) {
    setPairingId(devLabel);
    clearEqCache();
    const browser = navigator as any;
    let dev: any = null;
    if (browser.usb?.getDevices) {
      try { const arr = await browser.usb.getDevices(); if (arr.length > 0) dev = arr[0]; } catch {}
    }
    if (!dev && browser.usb?.requestDevice) {
      try { dev = await browser.usb.requestDevice({ filters: [{ classCode: 0x01 }] }); } catch {}
    }
    if (dev) {
      setDevice(dev);
      connectDac(undefined, dev.productName || devLabel);
      setPairingId(null);
    } else {
      setPairingId(null);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f7", fontFamily: "'Segoe UI','Google Sans','Inter',system-ui,sans-serif", color: "#1d1d1f" }}>
      {/* HEADER — giống con người */}
      <div style={{ height: 64, background: "#fff", borderBottom: "1px solid #e8eaed", display: "flex", alignItems: "center", padding: "0 28px", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 200 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B6B,#ee5a24)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <svg viewBox="0 0 40 40" fill="none" style={{ width: 26, height: 26 }}>
              <circle cx="20" cy="14" r="7" fill="#fff" opacity="0.95"/>
              <path d="M8 38c0-6.627 5.373-12 12-12s12 5.373 12 12" fill="#fff" opacity="0.95"/>
              <circle cx="20" cy="38" r="12" fill="#fff" opacity="0.95"/>
            </svg>
          </div>
          <div style={{ lineHeight: 1.25 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1d1d1f" }}>Chào bạn, kaqua</div>
            <div style={{ fontSize: 11, color: "#9aa0a6" }}>Chúc bạn một ngày tốt lành ✨</div>
          </div>
        </div>
        <div style={{ flex: 1, textAlign: "center" }}>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.1px" }}>Kết nối thiết bị DAC</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 200, justifyContent: "flex-end" }}>
          <div style={{ textAlign: "right", lineHeight: 1.3 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "#3c4043" }}>kaqua</div>
            <div style={{ fontSize: 11, color: "#9aa0a6" }}>đang hoạt động</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B6B,#ee5a24)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", boxShadow: "0 2px 8px rgba(238,90,36,0.3)" }}>
            <svg viewBox="0 0 40 40" fill="none" style={{ width: 28, height: 28 }}>
              <circle cx="20" cy="14" r="7" fill="#fff" opacity="0.95"/>
              <path d="M8 38c0-6.627 5.373-12 12-12s12 5.373 12 12" fill="#fff" opacity="0.95"/>
              <circle cx="20" cy="38" r="12" fill="#fff" opacity="0.95"/>
            </svg>
          </div>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* SIDEBAR */}
        <div style={{ width: 220, minWidth: 220, background: "#fff", borderRight: "1px solid #e8eaed", padding: "20px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ textTransform: "uppercase", fontSize: 10, fontWeight: 600, letterSpacing: "0.6px", color: "#9aa0a6", padding: "16px 14px 6px" }}>Main</div>
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              onClick={() => item.path !== "#" && navigate(item.path)}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 8,
                fontSize: 14, fontWeight: item.path === "/connect-device" ? 500 : 450,
                color: item.path === "/connect-device" ? "#fff" : "#5f6368",
                background: item.path === "/connect-device" ? "#6C5CE7" : "transparent",
                cursor: item.path !== "#" ? "pointer" : "default",
              }}
            >
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* BREADCRUMB */}
          <div style={{ height: 44, background: "#fff", borderBottom: "1px solid #e8eaed", display: "flex", alignItems: "center", padding: "0 32px", gap: 8, fontSize: 12, color: "#5f6368" }}>
            <span>Home</span>
            <span style={{ color: "#dadce0" }}>/</span>
            <span>Devices</span>
            <span style={{ color: "#dadce0" }}>/</span>
            <span style={{ color: "#6C5CE7", fontWeight: 500 }}>Connect Device</span>
          </div>

          {/* CONTENT */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>

            {/* CONNECTION CARD */}
            <div style={{ width: 480, background: "#fff", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06),0 6px 24px rgba(0,0,0,0.08)", overflow: "hidden" }}>

              {/* HEADER */}
              <div style={{ padding: "24px 24px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 22, height: 22, flexShrink: 0 }}>
                    <svg viewBox="0 0 22 22" fill="none" style={{ width: 22, height: 22 }}>
                      <rect x="4.5" y="3" width="13" height="16" rx="2" stroke="#5f6368" strokeWidth="1.3"/>
                      <rect x="7" y="5.5" width="8" height="4" rx="0.6" stroke="#dadce0" strokeWidth="0.6" fill="#f1f3f4"/>
                      <rect x="7" y="10.5" width="8" height="1.5" rx="0.4" fill="#dadce0"/>
                      <rect x="7" y="13.5" width="5.5" height="1.5" rx="0.4" fill="#dadce0"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.2px" }}>Connect</div>
                    <div style={{ fontSize: 13, color: "#5f6368", marginTop: 1 }}>hub.atk.pro wants to connect to a HID device</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 7, padding: "10px 12px", background: "#f8f9fa", borderRadius: 6, fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>
                  <svg viewBox="0 0 14 14" fill="none" style={{ width: 14, height: 14, flexShrink: 0, marginTop: 2 }}>
                    <circle cx="7" cy="7" r="6" stroke="#9aa0a6" strokeWidth="1.1"/>
                    <path d="M7 4.5v3.5M7 9.5v.5" stroke="#9aa0a6" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                  <span>Only connect to devices you trust. This site will be able to see the device's vendor and product IDs.</span>
                </div>
              </div>

              <div style={{ height: 1, background: "#e8eaed" }} />

              {/* BODY */}
              <div style={{ padding: "20px 24px 24px" }}>
                {connected ? (
                  /* CONNECTED DAC CARD */
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#f0fdf4", borderRadius: 8, border: "1px solid #bbf7d0", marginBottom: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 700 }}>
                        {connectedDeviceName?.charAt(0) || "D"}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#16a34a" }}>Connected DAC</div>
                        <div style={{ fontSize: 14, color: "#1d1d1f" }}>{connectedDeviceName || "DAC Device"}</div>
                      </div>
                      <button
                        onClick={() => { selectDac(""); }}
                        style={{ padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 500, fontFamily: "inherit", border: "1px solid #e8eaed", background: "#fff", color: "#ef4444", cursor: "pointer", flexShrink: 0 }}
                      >
                        Disconnect
                      </button>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.3)" }} />
                    </div>
                    {/* TABLE DO */}
                    <div style={{ border: "1px solid #e8eaed", borderRadius: 8, overflow: "hidden" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                          <tr style={{ background: "#fafafa", borderBottom: "1px solid #e8eaed" }}>
                            <th style={{ textAlign: "left", padding: "10px 14px", fontWeight: 500, color: "#5f6368", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.4px" }}>Property</th>
                            <th style={{ textAlign: "left", padding: "10px 14px", fontWeight: 500, color: "#5f6368", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.4px" }}>Value</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ borderBottom: "1px solid #e8eaed" }}>
                            <td style={{ padding: "10px 14px", color: "#5f6368" }}>Device Name</td>
                            <td style={{ padding: "10px 14px", fontWeight: 500 }}>{connectedDeviceName || "—"}</td>
                          </tr>
                          <tr style={{ borderBottom: "1px solid #e8eaed" }}>
                            <td style={{ padding: "10px 14px", color: "#5f6368" }}>Status</td>
                            <td style={{ padding: "10px 14px", color: "#22c55e", fontWeight: 500 }}>Connected</td>
                          </tr>
                          <tr style={{ borderBottom: "1px solid #e8eaed" }}>
                            <td style={{ padding: "10px 14px", color: "#5f6368" }}>Connection</td>
                            <td style={{ padding: "10px 14px" }}>WebUSB</td>
                          </tr>
                          <tr>
                            <td style={{ padding: "10px 14px", color: "#5f6368" }}>Type</td>
                            <td style={{ padding: "10px 14px" }}>USB Audio</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.4px" }}>Devices</span>
                      <button onClick={fetchDevices} disabled={scanning} style={{ background: "none", border: "none", cursor: "pointer", color: "#9aa0a6", padding: 4, display: "flex" }}>
                        <RefreshCw style={{ width: 14, height: 14, animation: scanning ? "spin 1s linear infinite" : "none" }} />
                      </button>
                    </div>

                    {scanning ? (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "40px 0", color: "#9aa0a6", fontSize: 13 }}>
                        <Loader style={{ width: 16, height: 16, animation: "spin 1s linear infinite" }} />
                        Scanning for devices...
                      </div>
                    ) : audioDevices.length === 0 ? (
                      <div style={{ textAlign: "center", padding: "40px 0" }}>
                        <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#f0edff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                          <Monitor style={{ width: 24, height: 24, color: "#6C5CE7" }} />
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 500, color: "#3c4043", marginBottom: 4 }}>No compatible devices found.</div>
                        <div style={{ fontSize: 13, color: "#9aa0a6" }}>Connect a device to get started</div>
                      </div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {audioDevices.map((dev) => {
                          const isPairing = pairingId === dev.label;
                          const isConnected = connected && connectedDeviceName === dev.label;
                          return (
                            <button
                              key={dev.deviceId}
                              onClick={() => handleConnectClick(dev.label)}
                              disabled={isPairing || isConnected}
                              style={{
                                display: "flex", alignItems: "center", gap: 12, width: "100%",
                                padding: "12px 14px", borderRadius: 8, border: "1px solid #e8eaed",
                                background: isConnected ? "#f0fdf4" : isPairing ? "#f8f9fa" : "#fff",
                                cursor: isPairing || isConnected ? "default" : "pointer",
                                textAlign: "left", fontFamily: "inherit", fontSize: 13,
                                transition: "all 0.15s",
                              }}
                              onMouseEnter={(e) => { if (!isPairing && !isConnected) { e.currentTarget.style.borderColor = "#6C5CE7"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(108,92,231,0.1)"; } }}
                              onMouseLeave={(e) => { if (!isPairing && !isConnected) { e.currentTarget.style.borderColor = "#e8eaed"; e.currentTarget.style.boxShadow = "none"; } }}
                            >
                              <Monitor style={{ width: 18, height: 18, color: isConnected ? "#22c55e" : "#6C5CE7", flexShrink: 0 }} />
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 500, color: isConnected ? "#16a34a" : "#1d1d1f", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                  {isConnected && "✓ "}{dev.label || "Audio Device"}
                                </div>
                                <div style={{ fontSize: 11, color: "#9aa0a6", marginTop: 2 }}>Audio Output</div>
                              </div>
                              {isPairing && <Loader style={{ width: 14, height: 14, animation: "spin 1s linear infinite", color: "#6C5CE7" }} />}
                              {isConnected && <span style={{ fontSize: 11, fontWeight: 500, color: "#16a34a" }}>Connected</span>}
                              {!isPairing && !isConnected && <span style={{ fontSize: 11, color: "#6C5CE7", fontWeight: 500 }}>Connect</span>}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div style={{ height: 1, background: "#e8eaed" }} />

              {/* FOOTER */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px 16px", background: "#fafafa" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, cursor: "default" }}>
                  <svg viewBox="0 0 16 16" fill="none" style={{ width: 15, height: 15, opacity: 0.45 }}>
                    <circle cx="8" cy="8" r="7" stroke="#9aa0a6" strokeWidth="1.1"/>
                    <path d="M8 5v4M8 11v.5" stroke="#9aa0a6" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize: 11.5, color: "#9aa0a6" }}>Learn about HID devices</span>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button onClick={() => navigate("/dashboard")} style={{ padding: "8px 22px", borderRadius: 6, fontSize: 13, fontWeight: 500, fontFamily: "inherit", border: "1px solid #dadce0", background: "#fff", color: "#6C5CE7", cursor: "pointer" }}>Cancel</button>
                  <button disabled style={{ padding: "8px 22px", borderRadius: 6, fontSize: 13, fontWeight: 500, fontFamily: "inherit", border: "1px solid #e0e0e0", background: "#e0e0e0", color: "#a0a0a0", cursor: "not-allowed" }}>Connect</button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
