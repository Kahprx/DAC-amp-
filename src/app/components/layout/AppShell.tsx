import { useSettingsStore } from "../../store/settingsStore";
import { useAuthStore } from "../../store/authStore";
import Sidebar from "./Sidebar";
import Header from "./Header";
import BottomNav from "./BottomNav";
import type { ReactNode } from "react";

export default function AppShell({ children }: { children: ReactNode }) {
  const sidebarCollapsed = useSettingsStore((s) => s.ui.sidebarCollapsed);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) return <>{children}</>;

  const s = sidebarCollapsed ? 64 : 240;

  return (
    <div style={{ minHeight: "100vh", background: "var(--black)", display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: s, width: `calc(100% - ${s}px)`, transition: "margin 0.25s cubic-bezier(0.4,0,0.2,1)" }}>
        <Header />
        <main
          style={{
            marginTop: 56,
            marginBottom: 56,
            padding: "28px 32px",
            minHeight: "calc(100vh - 112px)",
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
