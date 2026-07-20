import { useSettingsStore } from "../../store/settingsStore";
import { useUIStore } from "../../store/uiStore";
import { useDeviceStore } from "../../store/deviceStore";
import { useAuthStore } from "../../store/authStore";

export default function Header() {
  const collapsed = useSettingsStore((s) => s.ui.sidebarCollapsed);
  const toggleSidebar = useSettingsStore((s) => s.toggleSidebar);
  const activeView = useUIStore((s) => s.activeView);
  const toggleAIAssistant = useUIStore((s) => s.toggleAIAssistant);
  const notifications = useUIStore((s) => s.notifications);
  const isConnected = useDeviceStore((s) => s.isConnected);
  const device = useDeviceStore((s) => s.device);
  const user = useAuthStore((s) => s.user);

  const labels: Record<string, string> = {
    dashboard: "Dashboard", profiles: "Audio Profiles", eq: "Parametric Equalizer",
    simple: "Simple Mode", spectrum: "Spectrum Analyzer",
    visualization: "Visualization Engine", community: "Community",
    marketplace: "Marketplace", settings: "Settings",
    firmware: "Firmware", ai: "AI Assistant", device: "Device",
  };

  return (
    <header style={{
      position: "fixed", top: 0, zIndex: 30,
      left: collapsed ? 64 : 240, right: 0,
      height: 56,
      background: "rgba(10,10,10,0.8)",
      backdropFilter: "blur(24px)",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
      display: "flex", alignItems: "center",
      padding: "0 28px", gap: 12,
      transition: "left 0.25s cubic-bezier(0.4,0,0.2,1)",
    }}>
      {/* Toggle */}
      <button onClick={toggleSidebar} style={{
        border: "none", background: "transparent",
        color: "var(--text-muted)", cursor: "pointer",
        padding: 6, borderRadius: 6, display: "flex",
        transition: "all 0.15s",
      }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#999"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>DAC Studio</span>
        <span style={{ fontSize: 10, color: "var(--text-muted)", opacity: 0.4 }}>/</span>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#EDEDED" }}>{labels[activeView] || "DAC Studio"}</span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Device badge */}
      {isConnected && device && (
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "4px 12px 4px 8px",
          background: "rgba(0,200,83,0.06)",
          border: "1px solid rgba(0,200,83,0.15)",
          borderRadius: 100, fontSize: 11, fontWeight: 500, color: "var(--success)",
        }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--success)", animation: "breathe 2s ease-in-out infinite" }} />
          {device.productName}
        </div>
      )}

      {/* AI */}
      <button onClick={toggleAIAssistant} style={{
        border: "none", background: "rgba(79,140,255,0.08)", color: "#4F8CFF",
        cursor: "pointer", padding: "6px 12px", borderRadius: 100,
        fontSize: 12, fontWeight: 500, fontFamily: "inherit",
        display: "flex", alignItems: "center", gap: 5,
        transition: "all 0.15s",
      }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(79,140,255,0.15)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(79,140,255,0.08)"; }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z" />
          <path d="M18 14l.5 2L21 16l-2.5.5L18 19l-.5-2.5L15 16l2.5-.5z" />
        </svg>
        AI
      </button>

      {/* Notifications */}
      <button style={{
        position: "relative", border: "none", background: "transparent",
        color: "var(--text-muted)", cursor: "pointer", padding: 6,
        display: "flex", borderRadius: 6, transition: "all 0.15s",
      }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#999"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {notifications > 0 && (
          <span style={{
            position: "absolute", top: 2, right: 2,
            width: 15, height: 15, borderRadius: "50%",
            background: "#FF5252", color: "#fff",
            fontSize: 8, fontWeight: 700, display: "flex",
            alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 8px rgba(255,82,82,0.4)",
          }}>
            {notifications}
          </span>
        )}
      </button>

      {/* Avatar */}
      <div style={{
        width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
        background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 11, fontWeight: 600, color: "#fff",
        boxShadow: "0 0 16px rgba(79,140,255,0.15)",
      }}>
        {user?.name?.charAt(0) || "U"}
      </div>
    </header>
  );
}
