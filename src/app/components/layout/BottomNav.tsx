import { useSettingsStore } from "../../store/settingsStore";
import { useUIStore } from "../../store/uiStore";

const ITEMS = [
  { id: "dashboard" as const, label: "Dashboard", icon: "grid" },
  { id: "profiles" as const, label: "Profiles", icon: "sliders" },
  { id: "eq" as const, label: "EQ", icon: "bar-chart" },
  { id: "community" as const, label: "Community", icon: "users" },
  { id: "marketplace" as const, label: "Marketplace", icon: "shopping-bag" },
  { id: "settings" as const, label: "Settings", icon: "settings" },
];

export default function BottomNav() {
  const activeView = useUIStore((s) => s.activeView);
  const setActiveView = useUIStore((s) => s.setActiveView);
  const collapsed = useSettingsStore((s) => s.ui.sidebarCollapsed);

  return (
    <nav style={{
      position: "fixed", bottom: 0,
      left: collapsed ? 64 : 240, right: 0,
      height: 56,
      background: "rgba(10,10,10,0.9)",
      backdropFilter: "blur(24px)",
      borderTop: "1px solid rgba(255,255,255,0.04)",
      display: "flex", alignItems: "center",
      justifyContent: "space-around",
      padding: "0 4px", zIndex: 40,
      transition: "left 0.25s cubic-bezier(0.4,0,0.2,1)",
    }}>
      {ITEMS.map((item) => {
        const isActive = activeView === item.id;
        return (
          <button key={item.id} onClick={() => setActiveView(item.id)} style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 1, padding: "4px 14px", border: "none",
            background: isActive ? "rgba(79,140,255,0.08)" : "transparent",
            borderRadius: 10, cursor: "pointer",
            color: isActive ? "#4F8CFF" : "var(--text-muted)",
            fontSize: 9, fontWeight: isActive ? 600 : 400,
            transition: "all 0.15s", fontFamily: "inherit",
            position: "relative", minWidth: 56,
          }}>
            {isActive && (
              <div style={{
                position: "absolute", top: -1,
                width: 20, height: 2,
                background: "linear-gradient(90deg, #4F8CFF, #00D4FF)",
                borderRadius: "0 0 2px 2px",
              }} />
            )}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {item.icon === "grid" && <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>}
              {item.icon === "sliders" && <><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></>}
              {item.icon === "bar-chart" && <><rect x="6" y="14" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="12" rx="1"/><rect x="15" y="4" width="3" height="16" rx="1"/></>}
              {item.icon === "users" && <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>}
              {item.icon === "shopping-bag" && <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>}
              {item.icon === "settings" && <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></>}
            </svg>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
