import {
  Headphones,
  Home,
  Settings,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  path: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/headphones", icon: Headphones, label: "Headphones" },
  { path: "/profiles", icon: Sparkles, label: "Sound" },
  { path: "/eq", icon: SlidersHorizontal, label: "EQ" },
  { path: "/settings", icon: Settings, label: "Settings" },
];
