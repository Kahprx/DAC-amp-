import { createBrowserRouter } from "react-router";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import HeadphoneSelection from "./pages/HeadphoneSelection";
import SoundProfiles from "./pages/SoundProfiles";
import EQEditor from "./pages/EQEditor";
import DeviceSettings from "./pages/DeviceSettings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "headphones", Component: HeadphoneSelection },
      { path: "profiles", Component: SoundProfiles },
      { path: "eq", Component: EQEditor },
      { path: "settings", Component: DeviceSettings },
    ],
  },
]);
