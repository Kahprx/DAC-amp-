import { useState, useRef, useCallback, useEffect } from "react";
import { useEqStore } from "../../store/eqStore";

const FREQ_LABELS = ["31", "62", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];
const GRID_DB = [-12, -9, -6, -3, 0, 3, 6, 9, 12];

export default function ParametricEQ() {
  const { bands, globalGain, isEnabled, updateBand, toggleBand, setGlobalGain, setEnabled, resetToFlat } = useEqStore();
  const [activeBand, setActiveBand] = useState<string | null>(null);
  const [bandValues, setBandValues] = useState(bands.map((b) => b.gain));
  const graphRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setBandValues(bands.map((b) => b.gain)); }, [bands]);

  const handleBandChange = useCallback((index: number, value: number) => {
    setBandValues((prev) => { const n = [...prev]; n[index] = value; return n; });
    updateBand(bands[index].id, { gain: value });
  }, [bands, updateBand]);

  const svgH = 260, svgW = 900;
  const pad = { l: 50, r: 30, t: 20, b: 30 };
  const innerW = svgW - pad.l - pad.r;
  const innerH = svgH - pad.t - pad.b;
  const midY = pad.t + innerH / 2;

  const graphPath = bands.map((band, i) => {
    const x = pad.l + (i / (bands.length - 1)) * innerW;
    const y = midY - ((bandValues[i] || 0) / 12) * (innerH / 2 - 10);
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#EDEDED", margin: "0 0 4px", letterSpacing: "-0.3px" }}>Parametric Equalizer</h2>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>10-band precision EQ · {bands.filter(b => b.enabled).length}/{bands.length} bands active</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setEnabled(!isEnabled)} className={`btn ${isEnabled ? "btn-success" : "btn-ghost"}`} style={{ fontSize: 12 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: isEnabled ? "var(--success)" : "var(--text-muted)" }} />
            EQ {isEnabled ? "On" : "Off"}
          </button>
          <button onClick={resetToFlat} className="btn btn-ghost" style={{ fontSize: 12 }}>Reset</button>
        </div>
      </div>

      {/* Graph */}
      <div ref={graphRef} className="card" style={{
        padding: 12, marginBottom: 16, position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, rgba(79,140,255,0.02), transparent)",
      }}>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", height: "auto", display: "block" }}>
          {/* Grid horiz */}
          {GRID_DB.map((db) => {
            const y = midY - (db / 12) * (innerH / 2 - 10);
            return (
              <g key={db}>
                <line x1={pad.l} y1={y} x2={svgW - pad.r} y2={y} stroke={db === 0 ? "rgba(79,140,255,0.15)" : "rgba(255,255,255,0.04)"} strokeWidth={1} />
                <text x={pad.l - 8} y={y + 4} textAnchor="end" fill="var(--text-muted)" fontSize={9} fontFamily="Inter">{db}</text>
              </g>
            );
          })}
          {/* Freq labels */}
          {bands.map((band, i) => {
            const x = pad.l + (i / (bands.length - 1)) * innerW;
            return (
              <text key={i} x={x} y={svgH - 6} textAnchor="middle" fill="var(--text-muted)" fontSize={9} fontFamily="Inter">
                {FREQ_LABELS[i]}
              </text>
            );
          })}
          {/* Fill */}
          <path d={`${graphPath} L${svgW - pad.r},${midY} L${pad.l},${midY} Z`}
            fill={isEnabled ? "url(#eqFill)" : "transparent"} />
          {/* Curve */}
          <path d={graphPath} stroke={isEnabled ? "url(#eqGrad)" : "rgba(255,255,255,0.1)"}
            strokeWidth={2.5} fill="none" strokeLinejoin="round" />
          {/* Bands */}
          {bands.map((band, i) => {
            const x = pad.l + (i / (bands.length - 1)) * innerW;
            const y = midY - ((bandValues[i] || 0) / 12) * (innerH / 2 - 10);
            const isActive = activeBand === band.id;
            return (
              <g key={band.id}>
                {isActive && (
                  <line x1={x} y1={pad.t} x2={x} y2={svgH - pad.b}
                    stroke="rgba(79,140,255,0.12)" strokeWidth={1} strokeDasharray="4,4" />
                )}
                <circle cx={x} cy={y} r={isActive ? 9 : 5}
                  fill={isEnabled ? (band.enabled ? "#4F8CFF" : "rgba(79,140,255,0.3)") : "rgba(255,255,255,0.1)"}
                  stroke={isActive ? "#fff" : "transparent"} strokeWidth={isActive ? 2.5 : 0}
                  style={{ cursor: "pointer", transition: "r 0.15s" }}
                  onMouseEnter={() => setActiveBand(band.id)}
                  onMouseLeave={() => setActiveBand(null)}
                />
                {isActive && (
                  <g>
                    <rect x={x + 14} y={y - 14} width={60} height={28} rx={6}
                      fill="rgba(17,17,17,0.95)" stroke="rgba(255,255,255,0.1)" />
                    <text x={x + 20} y={y + 5} fill="#EDEDED" fontSize={12} fontFamily="Inter" fontWeight={600}>
                      {bandValues[i] > 0 ? "+" : ""}{bandValues[i]} dB
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          <defs>
            <linearGradient id="eqGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4F8CFF" />
              <stop offset="40%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#4F8CFF" />
            </linearGradient>
            <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(79,140,255,0.12)" />
              <stop offset="100%" stopColor="rgba(79,140,255,0.02)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Band sliders */}
      <div style={{ display: "flex", gap: 6, overflow: "auto", paddingBottom: 8 }}>
        {bands.map((band, i) => {
          const isActive = activeBand === band.id;
          return (
            <div key={band.id} className="card" style={{
              flex: "0 0 68px", padding: "10px 6px", textAlign: "center",
              borderColor: isActive ? "rgba(79,140,255,0.3)" : undefined,
            }}>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600, marginBottom: 8 }}>{FREQ_LABELS[i]}</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", height: 110, justifyContent: "flex-end" }}>
                <div style={{
                  fontSize: 11, fontWeight: 600, marginBottom: 4, fontVariantNumeric: "tabular-nums",
                  color: bandValues[i] > 0 ? "#4F8CFF" : bandValues[i] < 0 ? "#FF5252" : "var(--text-secondary)",
                }}>
                  {bandValues[i] > 0 ? "+" : ""}{bandValues[i]}
                </div>
                <input type="range" min={-12} max={12} step={0.5} value={bandValues[i]}
                  onChange={(e) => handleBandChange(i, Number(e.target.value))}
                  orient="vertical"
                  style={{ height: 72 }}
                />
              </div>
              <button onClick={() => toggleBand(band.id)}
                className={`btn ${band.enabled ? "btn-success" : "btn-ghost"}`}
                style={{ fontSize: 9, padding: "2px 8px", width: "100%", marginTop: 6 }}>
                {band.enabled ? "ON" : "OFF"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Global gain */}
      <div className="card" style={{ marginTop: 16, padding: "12px 18px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500, minWidth: 80 }}>Global Gain</div>
        <input type="range" min={-12} max={12} step={0.5} value={globalGain}
          onChange={(e) => setGlobalGain(Number(e.target.value))} style={{ flex: 1 }} />
        <div style={{
          fontSize: 14, fontWeight: 600, minWidth: 50, textAlign: "right", fontVariantNumeric: "tabular-nums",
          color: globalGain > 0 ? "#4F8CFF" : globalGain < 0 ? "#FF5252" : "var(--text-secondary)",
        }}>
          {globalGain > 0 ? "+" : ""}{globalGain} dB
        </div>
      </div>
    </div>
  );
}
