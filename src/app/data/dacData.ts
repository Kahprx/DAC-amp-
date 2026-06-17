export interface DacDevice {
  id: string;
  name: string;
  model: string;
  connection: string;
  description: string;
  status: string;
  accentClass: string;
  color: string;
}

export interface HidDevice {
  id: string;
  label: string;
  detail: string;
  paired: boolean;
}

export const DAC_DEVICES: DacDevice[] = [
  {
    id: "fiio-q7",
    name: "FiiO Q7",
    model: "Portable DAC/AMP",
    connection: "USB-C / Bluetooth / Line Out",
    description: "Flagship portable DAC for desktop power in a travel-friendly body.",
    status: "Ready to pair",
    accentClass: "from-orange-950/40 to-amber-900/10",
    color: "#FF8A3D",
  },
  {
    id: "topping-dx5",
    name: "Topping DX5",
    model: "Desktop DAC/AMP",
    connection: "USB-C / Balanced",
    description: "Clean desktop stack for speakers and headphones with low noise.",
    status: "Detected",
    accentClass: "from-sky-950/40 to-blue-900/10",
    color: "#4DA3FF",
  },
  {
    id: "smsl-dl200",
    name: "SMSL DL200",
    model: "Desktop DAC",
    connection: "USB-C / Optical",
    description: "Compact DAC with a sharp display and simple front panel control.",
    status: "Available",
    accentClass: "from-violet-950/40 to-fuchsia-900/10",
    color: "#A78BFA",
  },
];

export const HID_DEVICES: HidDevice[] = [
  {
    id: "fiio-q7",
    label: "FiiO Q7 - Paired",
    detail: "HID interface ready for permission",
    paired: true,
  },
  {
    id: "topping-dx5",
    label: "Topping DX5",
    detail: "Nearby and waiting to connect",
    paired: false,
  },
  {
    id: "smsl-dl200",
    label: "SMSL DL200",
    detail: "Visible on the USB bus",
    paired: false,
  },
];

export const DAC_HELP_NOTES = [
  "Use a USB cable for the most stable connection.",
  "Browser HID permission is required before EQ save.",
  "Demo mode is available if no device is plugged in.",
];
