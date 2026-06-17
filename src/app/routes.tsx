import { Navigate, createBrowserRouter } from "react-router";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import DacConnect from "./pages/DacConnect";
import DacPermission from "./pages/DacPermission";
import HeadphoneSelection from "./pages/HeadphoneSelection";
import Presets from "./pages/Presets";
import EQEditor from "./pages/EQEditor";
import DeviceSettings from "./pages/DeviceSettings";

function LegacyProfilesRedirect() {
  return <Navigate to="/presets" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "connect-dac", Component: DacConnect },
      { path: "connect-dac/pair", Component: DacPermission },
      { path: "headphones", Component: HeadphoneSelection },
      { path: "presets", Component: Presets },
      { path: "profiles", Component: LegacyProfilesRedirect },
      { path: "eq", Component: EQEditor },
      { path: "settings", Component: DeviceSettings },
    ],
  },
]);
