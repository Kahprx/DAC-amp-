import { useState, useEffect, useRef } from "react";

const MODES = [
  { id: "bars", label: "Spectrum Bars", icon: "▐▐▐" },
  { id: "circular", label: "Circular Rings", icon: "◯" },
  { id: "waveform", label: "Waveform", icon: "∿" },
  { id: "particle", label: "Particles", icon: "✦" },
  { id: "neon", label: "Neon Pulse", icon: "◈" },
];

export default function Visualization() {
  const [mode, setMode] = useState("bars");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = canvas.clientWidth * 2; canvas.height = canvas.clientHeight * 2; };
    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    let running = true;
    const draw = () => {
      if (!running) return;
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;

      if (mode === "bars") {
        const bars = 64, barW = w / bars;
        for (let i = 0; i < bars; i++) {
          const val = 0.1 + Math.sin(i * 0.2 + time * 3) * 0.3 + Math.sin(i * 0.5 + time * 2) * 0.15 + Math.random() * 0.1;
          const hh = val * h * 0.6;
          const hue = 200 + i * 1.5 + time * 20;
          ctx.fillStyle = `hsl(${hue % 360}, 80%, ${50 + val * 30}%)`;
          ctx.fillRect(i * barW, h - hh, barW - 1, hh);
        }
      } else if (mode === "circular") {
        for (let r = 0; r < 16; r++) {
          const points = 60 + r * 8;
          const radius = 30 + r * 14 + Math.sin(time + r) * 8;
          ctx.beginPath();
          for (let i = 0; i <= points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const ripple = Math.sin(angle * 4 + time * 2 + r) * 6;
            const x = cx + Math.cos(angle) * (radius + ripple);
            const y = cy + Math.sin(angle) * (radius + ripple);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = `hsla(${200 + r * 10 + time * 20 % 360}, 80%, 60%, ${0.3 - r * 0.015})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else if (mode === "waveform") {
        [0, 1].forEach((offset) => {
          ctx.beginPath();
          const color = offset === 0 ? "#4F8CFF" : "#00D4FF";
          for (let x = 0; x <= w; x += 4) {
            const y = cy + offset * 40 + Math.sin(x * 0.01 + time * 3 + offset * 2) * 60 + Math.sin(x * 0.025 + time * 5 + offset) * 30;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = offset === 0 ? 2 : 1.5;
          ctx.stroke();
        });
      } else if (mode === "particle") {
        const particles = 120;
        for (let i = 0; i < particles; i++) {
          const angle = (i / particles) * Math.PI * 2 + time * 0.5;
          const dist = 40 + Math.sin(i * 0.5 + time * 2) * 30 + Math.cos(i * 0.3 + time * 1.5) * 20;
          const x = cx + Math.cos(angle) * dist;
          const y = cy + Math.sin(angle) * dist;
          const size = 1.5 + Math.sin(i + time * 3) * 1;
          const hue = 200 + i * 1.5 + time * 30;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue % 360}, 90%, 65%, 0.7)`;
          ctx.fill();
        }
      } else if (mode === "neon") {
        for (let l = 0; l < 8; l++) {
          const radius = 60 + l * 20 + Math.sin(time + l) * 12;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${220 + l * 15 + time * 30 % 360}, 90%, 60%, ${0.15 - l * 0.015})`;
          ctx.lineWidth = 2;
          ctx.shadowColor = `hsl(${220 + l * 15 + time * 30 % 360}, 90%, 60%)`;
          ctx.shadowBlur = 20;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);
    return () => { running = false; cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [mode]);

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Visualization</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Audio-reactive real-time graphics</p>
      </div>

      {/* Mode selector */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {MODES.map((m) => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "8px 16px", borderRadius: 8, fontFamily: "inherit",
            fontSize: 13, fontWeight: mode === m.id ? 600 : 400,
            cursor: "pointer", transition: "all 0.15s",
            background: mode === m.id ? "rgba(79,140,255,0.12)" : "rgba(255,255,255,0.03)",
            color: mode === m.id ? "#4F8CFF" : "var(--text-secondary)",
            border: mode === m.id ? "1px solid rgba(79,140,255,0.2)" : "1px solid var(--border)",
          }}>
            <span style={{ fontSize: 16 }}>{m.icon}</span>
            {m.label}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div className="card" style={{
        height: 450, position: "relative", overflow: "hidden", padding: 0,
        background: "#080808",
      }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
      </div>
    </div>
  );
}
