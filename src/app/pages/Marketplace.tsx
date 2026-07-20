import { useState } from "react";
import { useUIStore } from "../store/uiStore";

const ITEMS = [
  { id: "p1", name: "Studio Reference EQ", author: "AudioPhilePro", price: "$4.99", rating: 4.8, sales: 234, type: "EQ Preset", image: "🎛️" },
  { id: "p2", name: "Bass Punch Pack", author: "BassLab", price: "$2.99", rating: 4.6, sales: 189, type: "Audio Pack", image: "🔊" },
  { id: "p3", name: "Neon Pulse Visualizer", author: "VisualMaster", price: "$1.99", rating: 4.9, sales: 312, type: "Theme", image: "✨" },
  { id: "p4", name: "HD 600 Tuning Pack", author: "SennHeiserFan", price: "Free", rating: 4.7, sales: 567, type: "EQ Preset", image: "🎧" },
  { id: "p5", name: "DSP Config Pro", author: "DSPEngineer", price: "$9.99", rating: 4.5, sales: 78, type: "DSP Config", image: "⚙️" },
  { id: "p6", name: "Galaxy Shader Pack", author: "ShaderArtist", price: "$3.49", rating: 4.4, sales: 145, type: "Shader", image: "🌌" },
  { id: "p7", name: "Vocal Clarity EQ", author: "StudioPro", price: "$2.49", rating: 4.3, sales: 98, type: "EQ Preset", image: "🎤" },
  { id: "p8", name: "Retro Wave Theme", author: "NeonDreams", price: "$1.49", rating: 4.2, sales: 201, type: "Theme", image: "🌈" },
];

const FILTERS = ["All", "EQ Preset", "Theme", "Audio Pack", "DSP Config", "Shader"];

export default function Marketplace() {
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? ITEMS : ITEMS.filter((i) => i.type === filter);

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Marketplace</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Premium presets, themes & tools from the community</p>
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "6px 16px", borderRadius: 100, fontSize: 12,
            fontWeight: filter === f ? 600 : 400, cursor: "pointer",
            fontFamily: "inherit", transition: "all 0.15s",
            background: filter === f ? "#4F8CFF" : "rgba(255,255,255,0.03)",
            color: filter === f ? "#fff" : "var(--text-secondary)",
            border: filter === f ? "none" : "1px solid var(--border)",
          }}>
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 12 }}>
        {filtered.map((item, idx) => (
          <div key={item.id} className="card animate-slideUp" style={{
            padding: 18, cursor: "pointer", animationDelay: `${0.04 * idx}s`,
            transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: "var(--surface-alt)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, marginBottom: 12,
            }}>
              {item.image}
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#EDEDED", marginBottom: 2 }}>{item.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>by {item.author}</div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#4F8CFF" }}>{item.price}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, color: "var(--text-secondary)" }}>
                <span style={{ color: "#FF9800" }}>★</span>
                <span style={{ fontWeight: 500 }}>{item.rating}</span>
                <span style={{ color: "var(--text-muted)" }}>({item.sales})</span>
              </div>
            </div>

            <button className="btn" style={{
              width: "100%", padding: "8px",
              background: "rgba(79,140,255,0.08)", color: "#4F8CFF",
              fontWeight: 500,
            }}>
              {item.price === "Free" ? "Download" : "Purchase"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
