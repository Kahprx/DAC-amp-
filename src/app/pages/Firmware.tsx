import { useState } from "react";
import { useDeviceStore } from "../store/deviceStore";

type FirmwareStatus = "idle" | "checking" | "available" | "downloading" | "flashing" | "verifying" | "completed" | "error";

export default function Firmware() {
  const device = useDeviceStore((s) => s.device);
  const [status, setStatus] = useState<FirmwareStatus>("idle");
  const [progress, setProgress] = useState(0);

  const handleCheckUpdate = async () => {
    setStatus("checking");
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("available");
  };

  const handleUpdate = async () => {
    setStatus("downloading");
    for (let i = 0; i <= 100; i += 5) { setProgress(i); await new Promise((r) => setTimeout(r, 80)); }
    setStatus("flashing"); await new Promise((r) => setTimeout(r, 2000));
    setStatus("verifying"); await new Promise((r) => setTimeout(r, 1000));
    setStatus("completed");
  };

  const STATUS_BADGE: Record<FirmwareStatus, { label: string; color: string }> = {
    idle: { label: "Up to date", color: "var(--success)" },
    checking: { label: "Checking...", color: "var(--warning)" },
    available: { label: "Update Available", color: "#4F8CFF" },
    downloading: { label: "Downloading...", color: "var(--warning)" },
    flashing: { label: "Flashing...", color: "var(--warning)" },
    verifying: { label: "Verifying...", color: "var(--warning)" },
    completed: { label: "Completed", color: "var(--success)" },
    error: { label: "Error", color: "var(--error)" },
  };

  const isProgressing = ["checking", "downloading", "flashing", "verifying"].includes(status);

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Firmware</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Manage your device firmware</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Current */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 14 }}>
            Current Version
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#EDEDED", marginBottom: 2 }}>
            {device?.firmwareVersion || "v1.0.0"}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 14 }}>
            Build 2024.12.01
          </div>

          {/* Progress */}
          {isProgressing && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-secondary)", marginBottom: 4 }}>
                <span>{STATUS_BADGE[status].label}</span>
                <span>{progress}%</span>
              </div>
              <div style={{ height: 4, background: "var(--surface-alt)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  width: `${progress}%`, height: "100%",
                  background: "linear-gradient(90deg, #4F8CFF, #00D4FF)",
                  borderRadius: 2, transition: "width 0.2s ease-out",
                }} />
              </div>
            </div>
          )}

          {/* Status badge */}
          <div className="badge" style={{
            background: `${STATUS_BADGE[status].color}15`,
            color: STATUS_BADGE[status].color,
            width: "fit-content",
          }}>
            {isProgressing && <span className="badge-dot" style={{ background: STATUS_BADGE[status].color, animation: "pulse 1s ease-in-out infinite" }} />}
            {STATUS_BADGE[status].label}
          </div>
        </div>

        {/* Actions */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 14 }}>
            Actions
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {status === "idle" && (
              <button onClick={handleCheckUpdate} className="btn btn-primary" style={{ padding: "11px 20px" }}>
                Check for Updates
              </button>
            )}
            {status === "available" && (
              <button onClick={handleUpdate} className="btn" style={{
                padding: "11px 20px",
                background: "linear-gradient(135deg, #FF9800, #F57C00)", color: "#fff",
                fontWeight: 500, boxShadow: "0 2px 12px rgba(255,152,0,0.2)",
              }}>
                Install Update (v1.1.0)
              </button>
            )}
            {status === "completed" && (
              <button onClick={() => setStatus("idle")} className="btn" style={{
                padding: "11px 20px",
                background: "rgba(0,200,83,0.1)", color: "var(--success)",
              }}>
                ✓ Update Complete — Dismiss
              </button>
            )}
            <button disabled className="btn btn-ghost" style={{ opacity: 0.4, cursor: "not-allowed" }}>
              Rollback (unavailable)
            </button>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="card" style={{ marginTop: 16, padding: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 14 }}>
          Update History
        </div>
        {[
          { version: "v1.0.0", date: "2024-12-01", notes: "Initial release", current: true },
          { version: "v0.9.0", date: "2024-11-15", notes: "Beta release" },
        ].map((ver, i) => (
          <div key={ver.version} style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "12px 0", borderBottom: i < 1 ? "1px solid var(--border)" : "none",
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: ver.current ? "rgba(0,200,83,0.1)" : "var(--surface-alt)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14,
            }}>
              {ver.current ? "✓" : "↻"}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#EDEDED" }}>
                {ver.version} {ver.current && <span style={{ fontSize: 10, color: "var(--success)" }}>Current</span>}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{ver.date} · {ver.notes}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
