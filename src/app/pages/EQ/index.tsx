import { useState } from "react";
import ParametricEQ from "./ParametricEQ";
import SpectrumAnalyzer from "./SpectrumAnalyzer";

export default function EQPage() {
  const [tab, setTab] = useState<"eq" | "spectrum">("eq");

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      {/* Tabs */}
      <div style={{
        display: "inline-flex", gap: 2, marginBottom: 24,
        background: "rgba(255,255,255,0.03)", borderRadius: 10,
        padding: 3, border: "1px solid rgba(255,255,255,0.04)",
      }}>
        {[{ key: "eq" as const, label: "Equalizer" }, { key: "spectrum" as const, label: "Spectrum Analyzer" }].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{
              padding: "8px 20px", borderRadius: 8, border: "none",
              fontSize: 13, fontWeight: tab === t.key ? 600 : 400,
              cursor: "pointer", fontFamily: "inherit",
              background: tab === t.key ? "rgba(79,140,255,0.12)" : "transparent",
              color: tab === t.key ? "#4F8CFF" : "var(--text-muted)",
              transition: "all 0.15s",
            }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "eq" ? <ParametricEQ /> : <SpectrumAnalyzer />}
    </div>
  );
}
