import { useProfileStore } from "../../store/profileStore";
import { useUIStore } from "../../store/uiStore";

const controls = [
  { key: "bass", label: "Bass", color: "#4F8CFF", desc: "Low-end punch & rumble" },
  { key: "mid", label: "Mid", color: "#00C853", desc: "Vocals & instruments" },
  { key: "treble", label: "Treble", color: "#FF9800", desc: "High-end clarity & air" },
  { key: "width", label: "Width", color: "#9C27B0", desc: "Stereo image expansion" },
  { key: "clarity", label: "Clarity", color: "#00BCD4", desc: "Detail & transparency" },
  { key: "warmth", label: "Warmth", color: "#FF5722", desc: "Analog tube warmth" },
] as const;

export default function SimpleMode() {
  const simpleMode = useProfileStore((s) => s.simpleMode);
  const setSimpleMode = useProfileStore((s) => s.setSimpleMode);
  const setActiveView = useUIStore((s) => s.setActiveView);

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Simple Mode</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Easy audio tuning for everyone</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
        {controls.map((ctl, idx) => {
          const value = simpleMode[ctl.key as keyof typeof simpleMode];
          return (
            <div key={ctl.key} className="card animate-slideUp" style={{
              padding: 18, animationDelay: `${0.05 * idx}s`,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#EDEDED" }}>{ctl.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: ctl.color, fontVariantNumeric: "tabular-nums" }}>{value}%</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14 }}>{ctl.desc}</div>

              {/* Track */}
              <div style={{
                position: "relative", height: 6, borderRadius: 3,
                background: "var(--surface-alt)", overflow: "hidden",
              }}>
                <div style={{
                  width: `${value}%`, height: "100%",
                  background: `linear-gradient(90deg, ${ctl.color}, ${ctl.color}88)`,
                  borderRadius: 3, transition: "width 0.1s ease-out",
                }} />
              </div>

              {/* Range */}
              <input
                type="range" min={0} max={100} value={value}
                onChange={(e) => setSimpleMode(ctl.key, Number(e.target.value))}
                style={{ width: "100%", marginTop: 10 }}
              />
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 20, display: "flex", justifyContent: "center" }}>
        <button onClick={() => setActiveView("eq")} className="btn btn-ghost" style={{ padding: "10px 28px" }}>
          Switch to Advanced Mode →
        </button>
      </div>
    </div>
  );
}
