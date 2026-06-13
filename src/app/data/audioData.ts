export type HeadphoneType = "Wired" | "Wireless" | "IEM";

export interface Headphone {
  id: string;
  name: string;
  brand: string;
  type: HeadphoneType;
  description: string;
  color: string;
}

export interface SoundProfile {
  id: string;
  name: string;
  tagline: string;
  description: string;
  genres: string[];
  eqShape: number[]; // 8 bars, 0-100 representing frequency energy
  color: string;
  accentClass: string;
}

export const GENRES = [
  "All",
  "Lyrical Rap",
  "Trap",
  "Melodic Rap",
  "Drill",
  "R&B",
  "EDM",
  "House",
  "Techno",
  "K-Pop",
  "J-Pop",
  "Classical",
  "Acoustic",
  "Podcast",
  "Gaming",
];

export const HEADPHONES: Headphone[] = [
  {
    id: "sony-xm5",
    name: "WH-1000XM5",
    brand: "Sony",
    type: "Wireless",
    description: "Best-in-class noise cancellation with warm, powerful sound.",
    color: "#2C2C2E",
  },
  {
    id: "sennheiser-hd650",
    name: "HD 650",
    brand: "Sennheiser",
    type: "Wired",
    description: "Open-back reference headphone with natural, balanced sound.",
    color: "#1C1C1E",
  },
  {
    id: "beyer-dt990",
    name: "DT 990 Pro",
    brand: "Beyerdynamic",
    type: "Wired",
    description: "Airy highs and wide soundstage, great for mixing and gaming.",
    color: "#3A3A3C",
  },
  {
    id: "at-m50x",
    name: "ATH-M50x",
    brand: "Audio-Technica",
    type: "Wired",
    description: "Studio-standard closed-back with punchy, balanced response.",
    color: "#1C1C1E",
  },
  {
    id: "hifiman-sundara",
    name: "Sundara",
    brand: "HiFiMAN",
    type: "Wired",
    description: "Planar magnetic driver delivering ultra-fine detail retrieval.",
    color: "#2C2C2E",
  },
  {
    id: "apple-airpods-max",
    name: "AirPods Max",
    brand: "Apple",
    type: "Wireless",
    description: "Premium wireless with Spatial Audio and Apple ecosystem magic.",
    color: "#3A3A3C",
  },
  {
    id: "bose-qc45",
    name: "QuietComfort 45",
    brand: "Bose",
    type: "Wireless",
    description: "Legendary noise cancellation with soft, fatigue-free sound.",
    color: "#1C1C1E",
  },
  {
    id: "moondrop-aria",
    name: "Aria",
    brand: "Moondrop",
    type: "IEM",
    description: "Harman-tuned IEM with smooth mids and natural timbre.",
    color: "#2C2C2E",
  },
  {
    id: "final-e3000",
    name: "E3000",
    brand: "Final Audio",
    type: "IEM",
    description: "Warm and musical tuning with exceptional comfort.",
    color: "#3A3A3C",
  },
  {
    id: "kz-zsn-pro",
    name: "ZSN Pro X",
    brand: "KZ",
    type: "IEM",
    description: "V-shaped fun sound signature with energetic bass response.",
    color: "#1C1C1E",
  },
  {
    id: "nothing-ear2",
    name: "Ear (2)",
    brand: "Nothing",
    type: "IEM",
    description: "Transparent design with personalized hearing profile.",
    color: "#2C2C2E",
  },
  {
    id: "akg-k702",
    name: "K702",
    brand: "AKG",
    type: "Wired",
    description: "Open-back analytical headphone with precise imaging.",
    color: "#1C1C1E",
  },
];

export const SOUND_PROFILES: SoundProfile[] = [
  {
    id: "pure",
    name: "Pure Sound",
    tagline: "Natural & balanced",
    description: "Hear music exactly as the artist intended — no coloring, just truth.",
    genres: ["Classical", "Acoustic", "Podcast", "Lyrical Rap"],
    eqShape: [45, 48, 50, 50, 50, 50, 48, 45],
    color: "#636366",
    accentClass: "from-muted/60 to-muted/20",
  },
  {
    id: "bass-head",
    name: "Bass Head",
    tagline: "Deep & powerful",
    description: "Feel the bass in your chest. Heavy lows for maximum impact.",
    genres: ["Trap", "Drill", "EDM", "House", "Techno"],
    eqShape: [95, 85, 65, 45, 40, 42, 38, 35],
    color: "#FF6B35",
    accentClass: "from-orange-950/40 to-orange-900/10",
  },
  {
    id: "vocal",
    name: "Vocal Clarity",
    tagline: "Every word comes alive",
    description: "Enhanced mids bring vocals forward — perfect for lyrics and spoken word.",
    genres: ["Lyrical Rap", "R&B", "K-Pop", "J-Pop", "Podcast", "Melodic Rap"],
    eqShape: [40, 45, 65, 85, 80, 70, 55, 40],
    color: "#BF5AF2",
    accentClass: "from-purple-950/40 to-purple-900/10",
  },
  {
    id: "wide-stage",
    name: "Wide Stage",
    tagline: "Spacious & immersive",
    description: "Expansive soundstage that puts you inside the performance.",
    genres: ["Classical", "Gaming", "Acoustic", "EDM"],
    eqShape: [45, 42, 50, 52, 60, 72, 85, 80],
    color: "#0A84FF",
    accentClass: "from-blue-950/40 to-blue-900/10",
  },
  {
    id: "warm",
    name: "Warm & Smooth",
    tagline: "Relaxed & easy",
    description: "Softer highs and rich mids for a smooth, fatigue-free listen.",
    genres: ["Melodic Rap", "R&B", "Acoustic", "J-Pop"],
    eqShape: [60, 65, 68, 70, 65, 50, 38, 30],
    color: "#FF9F0A",
    accentClass: "from-amber-950/40 to-amber-900/10",
  },
  {
    id: "gaming",
    name: "Gaming Edge",
    tagline: "Precise & tactical",
    description: "Pinpoint footsteps, clear communication, total spatial awareness.",
    genres: ["Gaming"],
    eqShape: [60, 55, 50, 55, 65, 80, 90, 85],
    color: "#30D158",
    accentClass: "from-green-950/40 to-green-900/10",
  },
];

export const EQ_BANDS = [
  { freq: "32", label: "32 Hz" },
  { freq: "64", label: "64 Hz" },
  { freq: "125", label: "125 Hz" },
  { freq: "250", label: "250 Hz" },
  { freq: "500", label: "500 Hz" },
  { freq: "1k", label: "1 kHz" },
  { freq: "2k", label: "2 kHz" },
  { freq: "4k", label: "4 kHz" },
  { freq: "8k", label: "8 kHz" },
  { freq: "16k", label: "16 kHz" },
];

export const LANGUAGES = [
  { code: "en", label: "English", flag: "EN" },
  { code: "vi", label: "Tiếng Việt", flag: "VI" },
  { code: "jp", label: "日本語", flag: "JP" },
  { code: "kr", label: "한국어", flag: "KR" },
];
