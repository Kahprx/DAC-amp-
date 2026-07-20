import { useState, useEffect, useRef } from "react";

const BAR_COUNT = 32;
const MIN_FREQ = 20;
const MAX_FREQ = 20000;

function generateSpectrum(): number[] {
  return Array.from({ length: BAR_COUNT }, (_, i) => {
    const t = i / BAR_COUNT;
    return Math.min(Math.random() * 0.5 + 0.1 + Math.sin(t * Math.PI * 3) * 0.15 + Math.sin(t * Math.PI * 7) * 0.08, 1);
  });
}

export default function SpectrumAnalyzer() {
  const [bars, setBars] = useState<number[]>(Array(BAR_COUNT).fill(0.05));
  const [peakHold, setPeakHold] = useState<number[]>(Array(BAR_COUNT).fill(0));
  const [isPlaying, setIsPlaying] = useState(true);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    let running = true;
    const tick = () => {
      if (!running) return;
      setBars((prev) => {
        const next = generateSpectrum();
        setPeakHold((p) => p.map((ph, i) => Math.max(ph - 0.008, next[i] > ph ? next[i] : ph)));
        return next;
      });
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, [isPlaying]);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#EDEDED", margin: "0 0 4px", letterSpacing: "-0.3px" }}>Spectrum Analyzer</h2>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Real-time FFT frequency analysis</p>
        </div>
        <button onClick={() => setIsPlaying(!isPlaying)} className={`btn ${isPlaying ? "btn-ghost" : "btn-success"}`} style={{ fontSize: 12 }}>
          {isPlaying ? "⏹ Stop" : "▶ Play"}
        </button>
      </div>

      {/* Display */}
      <div className="card" style={{
        padding: "16px 12px", height: 300, position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, rgba(10,10,10,0.5), transparent)",
      }}>
        {/* Grid */}
        {[0.25, 0.5, 0.75].map((pos) => (
          <div key={pos} style={{
            position: "absolute", left: 12, right: 12,
            top: `${pos * 100}%`,
            borderTop: "1px solid rgba(255,255,255,0.03)",
            pointerEvents: "none",
          }} />
        ))}

        <div style={{ display: "flex", alignItems: "flex-end", height: "100%", gap: 2 }}>
          {bars.map((val, i) => {
            const freq = MIN_FREQ * Math.pow(MAX_FREQ / MIN_FREQ, i / BAR_COUNT);
            const hue = 200 + (val * 140);
            const h = Math.max(val * 100, 2);
            const peak = peakHold[i] * 100;
            return (
              <div key={i} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", position: "relative" }}>
                {/* Peak hold */}
                <div style={{
                  position: "absolute", left: 0, right: 0,
                  bottom: `${peak}%`, height: 2,
                  background: "rgba(255,255,255,0.4)", borderRadius: 1,
                  transition: "bottom 0.05s linear",
                }} />
                {/* Bar */}
                <div className="eq-bar" style={{
                  width: "100%", height: `${h}%`,
                  background: `linear-gradient(to top, hsla(${hue}, 80%, 45%, 0.7), hsl(${hue + 15}, 90%, 55%))`,
                  borderRadius: "2px 2px 0 0",
                  opacity: 0.9,
                }} />
                {/* Freq label */}
                <div style={{
                  position: "absolute", bottom: -16, left: "50%",
                  transform: "translateX(-50%)",
                  fontSize: 7, color: "var(--text-muted)",
                  whiteSpace: "nowrap", opacity: 0.6,
                }}>
                  {freq >= 1000 ? `${(freq / 1000).toFixed(0)}k` : `${Math.round(freq)}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
