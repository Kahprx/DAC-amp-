import { useDeviceStore } from "../store/deviceStore";
import { useProfileStore } from "../store/profileStore";
import { useUIStore } from "../store/uiStore";

export default function Dashboard() {
  const { isConnected, device } = useDeviceStore();
  const profiles = useProfileStore((s) => s.profiles);
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const setActiveView = useUIStore((s) => s.setActiveView);
  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  const widgets = [
    { label: "Status", value: isConnected ? "Connected" : "Disconnected", sub: isConnected ? "USB Audio" : "No device", color: isConnected ? "var(--success)" : "var(--error)" },
    { label: "Sample Rate", value: device?.sampleRate ? `${(device.sampleRate / 1000).toFixed(1)} kHz` : "—", sub: "PCM", color: "var(--text-primary)" },
    { label: "Bit Depth", value: device?.bitDepth ? `${device.bitDepth}-bit` : "—", sub: "Lossless", color: "var(--text-primary)" },
    { label: "Output Gain", value: device?.outputGain ? `${device.outputGain} dB` : "—", sub: "Line out", color: "var(--text-primary)" },
  ];

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>System overview and quick controls</p>
      </div>

      {/* Alert */}
      {!isConnected && (
        <div style={{
          display: "flex", alignItems: "center", gap: 14,
          background: "rgba(255,152,0,0.06)", border: "1px solid rgba(255,152,0,0.12)",
          borderRadius: 14, padding: "14px 20px", marginBottom: 24,
          animation: "slideDown 0.3s ease-out",
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(255,152,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--warning)" }}>No device connected</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 1 }}>Connect your DAC via USB to start controlling your audio.</div>
          </div>
          <button onClick={() => setActiveView("device")} className="btn btn-primary" style={{ fontSize: 12, padding: "7px 16px" }}>
            Connect
          </button>
        </div>
      )}

      {/* Widgets grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 12, marginBottom: 24,
      }}>
        {widgets.map((w, i) => (
          <div key={w.label} className="card" style={{
            padding: 18, animation: `slideUp 0.35s ease-out ${0.05 * i}s both`,
          }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>{w.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: w.color, marginBottom: 2 }}>{w.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{w.sub}</div>
            {isConnected && w.label === "Status" && (
              <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                <span className="badge" style={{ background: "rgba(0,200,83,0.1)", color: "var(--success)" }}>
                  <span className="badge-dot" style={{ background: "var(--success)", animation: "breathe 2s ease-in-out infinite" }} />
                  Active
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Active Profile */}
        <div className="card" style={{
          padding: 20,
          background: activeProfile ? "linear-gradient(135deg, rgba(79,140,255,0.04), transparent)" : undefined,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Active Profile</div>
            <button onClick={() => setActiveView("profiles")} className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }}>
              Change
            </button>
          </div>
          {activeProfile ? (
            <div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#EDEDED", marginBottom: 4 }}>{activeProfile.name}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{activeProfile.description}</div>
              <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
                <span className="badge" style={{ background: "rgba(79,140,255,0.1)", color: "#4F8CFF" }}>{activeProfile.type}</span>
                <span className="badge" style={{ background: "rgba(0,212,255,0.1)", color: "var(--accent)" }}>{activeProfile.eqBands.length} bands</span>
              </div>
            </div>
          ) : (
            <div style={{ color: "var(--text-muted)", fontSize: 13 }}>No profile selected</div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 14 }}>Quick Actions</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { label: "Equalizer", view: "eq" as const, icon: "🎛️" },
              { label: "Profiles", view: "profiles" as const, icon: "📋" },
              { label: "AI Assistant", view: "ai" as const, icon: "🤖" },
              { label: "Firmware", view: "firmware" as const, icon: "🔧" },
            ].map((a) => (
              <button key={a.label} onClick={() => setActiveView(a.view)}
                className="btn btn-ghost"
                style={{ flexDirection: "column", padding: "14px 8px", gap: 6, fontSize: 12, height: "100%" }}>
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Diagnostics */}
      {isConnected && (
        <div className="card" style={{ marginTop: 16, padding: 20, animation: "slideUp 0.35s ease-out" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 14 }}>Device Diagnostics</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16 }}>
            {[
              { label: "Temperature", value: `${device?.temperature || "--"}°C` },
              { label: "CPU Usage", value: `${device?.cpuUsage || "--"}%` },
              { label: "Signal", value: "Active" },
              { label: "Latency", value: "< 10ms" },
            ].map((d) => (
              <div key={d.label}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{d.label}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#EDEDED" }}>{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
