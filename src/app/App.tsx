import { BrowserRouter, Routes, Route } from "react-router";
import AppShell from "./components/layout/AppShell";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import ProfileList from "./pages/Profiles/ProfileList";
import SimpleMode from "./pages/Profiles/SimpleMode";
import EQPage from "./pages/EQ";
import Settings from "./pages/Settings";
import Firmware from "./pages/Firmware";
import Community from "./pages/Community";
import Marketplace from "./pages/Marketplace";
import AIAssistant from "./pages/AIAssistant";
import Visualization from "./pages/Visualization";
import DeviceSettings from "./pages/Device/DeviceSettings";
import { useUIStore } from "./store/uiStore";
import { useAuthStore } from "./store/authStore";

function Router() {
  const activeView = useUIStore((s) => s.activeView);
  const setActiveView = useUIStore((s) => s.setActiveView);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const pages: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    profiles: <ProfileList />,
    simple: <SimpleMode />,
    eq: <EQPage />,
    spectrum: <EQPage />,
    visualization: <Visualization />,
    settings: <Settings />,
    firmware: <Firmware />,
    community: <Community />,
    marketplace: <Marketplace />,
    ai: <AIAssistant />,
    device: <DeviceSettings />,
  };

  if (!isAuthenticated) {
    if (activeView === "auth") return <Register />;
    return <Login />;
  }

  return <AppShell>{pages[activeView] || <Dashboard />}</AppShell>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Router />} />
      </Routes>
    </BrowserRouter>
  );
}
