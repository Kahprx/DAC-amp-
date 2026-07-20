import { useUIStore, type ActiveView } from "../../store/uiStore";
import { useSettingsStore } from "../../store/settingsStore";
import { useDeviceStore } from "../../store/deviceStore";
import { useAuthStore } from "../../store/authStore";

type NavItem = { id: ActiveView; label: string; icon: string; section: string };

const NAV_SECTIONS: { section: string; items: NavItem[] }[] = [
  { section: "Main", items: [
    { id: "dashboard", label: "Dashboard", icon: "grid", section: "Main" },
    { id: "profiles", label: "Audio Profiles", icon: "sliders", section: "Main" },
    { id: "eq", label: "Equalizer", icon: "bar-chart", section: "Main" },
  ]},
  { section: "Audio", items: [
    { id: "simple", label: "Simple Mode", icon: "volume", section: "Audio" },
    { id: "spectrum", label: "Spectrum", icon: "activity", section: "Audio" },
    { id: "visualization", label: "Visualizer", icon: "eye", section: "Audio" },
  ]},
  { section: "Community", items: [
    { id: "community", label: "Community", icon: "users", section: "Community" },
    { id: "marketplace", label: "Marketplace", icon: "shopping-bag", section: "Community" },
  ]},
  { section: "System", items: [
    { id: "device", label: "Device", icon: "monitor", section: "System" },
    { id: "firmware", label: "Firmware", icon: "chip", section: "System" },
    { id: "ai", label: "AI Assistant", icon: "sparkles", section: "System" },
    { id: "settings", label: "Settings", icon: "settings", section: "System" },
  ]},
];

function NavIcon({ icon }: { icon: string }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (icon) {
    case "grid": return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>;
    case "sliders": return <svg {...p}><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>;
    case "bar-chart": return <svg {...p}><rect x="6" y="14" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="12" rx="1"/><rect x="15" y="4" width="3" height="16" rx="1"/></svg>;
    case "activity": return <svg {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeWidth="2"/></svg>;
    case "volume": return <svg {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>;
    case "eye": return <svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
    case "users": return <svg {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    case "shopping-bag": return <svg {...p}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
    case "monitor": return <svg {...p}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>;
    case "chip": return <svg {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>;
    case "sparkles": return <svg {...p}><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/><path d="M18 14l.5 2L21 16l-2.5.5L18 19l-.5-2.5L15 16l2.5-.5z"/></svg>;
    case "settings": return <svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
    default: return null;
  }
}

export default function Sidebar() {
  const activeView = useUIStore((s) => s.activeView);
  const setActiveView = useUIStore((s) => s.setActiveView);
  const collapsed = useSettingsStore((s) => s.ui.sidebarCollapsed);
  const isConnected = useDeviceStore((s) => s.isConnected);
  const device = useDeviceStore((s) => s.device);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const s = { w: collapsed ? 64 : 240 };

  return (
    <aside style={{
      position: "fixed", top: 0, left: 0,
      width: s.w, height: "100vh", zIndex: 50,
      display: "flex", flexDirection: "column",
      background: "rgba(10,10,10,0.95)",
      borderRight: "1px solid rgba(255,255,255,0.05)",
      backdropFilter: "blur(24px)",
      transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
      overflow: "hidden",
    }}>
      {/* Brand */}
      <div style={{
        height: 56, display: "flex", alignItems: "center", gap: 10,
        padding: collapsed ? "0 14px" : "0 20px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        flexShrink: 0,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0,
          boxShadow: "0 0 20px rgba(79,140,255,0.2)",
        }}>D</div>
        {!collapsed && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.3px", color: "#EDEDED", whiteSpace: "nowrap" }}>DAC Studio</span>
            <span style={{ fontSize: 9, color: "var(--text-muted)", letterSpacing: "0.5px" }}>CONTROL SUITE</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{ flex: 1, overflow: "auto", padding: "12px 8px" }}>
        {NAV_SECTIONS.map((section) => (
          <div key={section.section} style={{ marginBottom: 20 }}>
            {!collapsed && (
              <div style={{
                fontSize: 9, fontWeight: 600, color: "var(--text-muted)",
                textTransform: "uppercase", letterSpacing: "1px",
                padding: "6px 12px 8px", opacity: 0.6,
              }}>
                {section.section}
              </div>
            )}
            {section.items.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button key={item.id} onClick={() => setActiveView(item.id)} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  width: "100%", padding: collapsed ? "10px 0" : "8px 12px",
                  justifyContent: collapsed ? "center" : "flex-start",
                  border: "none",
                  background: isActive ? "rgba(79,140,255,0.1)" : "transparent",
                  borderRadius: 8, cursor: "pointer",
                  color: isActive ? "#4F8CFF" : "var(--text-muted)",
                  fontSize: 13, fontWeight: isActive ? 500 : 400,
                  transition: "all 0.15s", fontFamily: "inherit",
                  position: "relative",
                }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.color = "#999"; }}
                  onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; } }}
                >
                  <span style={{ opacity: isActive ? 1 : 0.5 }}><NavIcon icon={item.icon} /></span>
                  {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
                  {isActive && (
                    <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 18, background: "linear-gradient(180deg, #4F8CFF, #00D4FF)", borderRadius: "0 4px 4px 0" }} />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* User */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.04)",
        padding: collapsed ? "10px" : "12px 16px",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
            background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, color: "#fff",
            boxShadow: "0 0 16px rgba(79,140,255,0.15)",
          }}>
            {user?.name?.charAt(0) || "U"}
          </div>
          {!collapsed && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#EDEDED", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user?.name || "Guest"}
                </div>
                <div style={{ fontSize: 11, color: isConnected ? "var(--success)" : "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: isConnected ? "var(--success)" : "var(--text-muted)" }} />
                  {isConnected ? (device?.productName || "Connected") : "Disconnected"}
                </div>
              </div>
              <button onClick={logout} style={{
                border: "none", background: "rgba(255,255,255,0.04)", color: "var(--text-muted)",
                cursor: "pointer", padding: "4px 8px", fontSize: 10, borderRadius: 4,
                fontFamily: "inherit", transition: "all 0.15s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,82,82,0.1)"; e.currentTarget.style.color = "#FF5252"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "var(--text-muted)"; }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
