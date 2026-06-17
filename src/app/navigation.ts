import {
  Headphones,
  Home,
  Radio,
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
  { path: "/", icon: Home, label: "Dashboard" },
  { path: "/connect-dac", icon: Radio, label: "Connect" },
  { path: "/headphones", icon: Headphones, label: "Headphones" },
  { path: "/presets", icon: Sparkles, label: "Presets" },
  { path: "/eq", icon: SlidersHorizontal, label: "EQ" },
];
