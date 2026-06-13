import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ChevronRight, Moon, Sun, Volume2, Zap } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { useTheme } from "../App";
import { LANGUAGES } from "../data/audioData";

type GainLevel = "Low" | "High";
type FilterType = "Fast Roll-off" | "Slow Roll-off" | "NOS";
type USBMode = "USB DAC" | "USB Charging";

export default function DeviceSettings() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [gain, setGain] = useState<GainLevel>("Low");
  const [filter, setFilter] = useState<FilterType>("Fast Roll-off");
  const [usbMode, setUSBMode] = useState<USBMode>("USB DAC");
  const [powerSave, setPowerSave] = useState(true);
  const [language, setLanguage] = useState("en");

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl tracking-tight sm:text-3xl">Settings</h1>
            <p className="text-sm text-muted-foreground">FiiO Q7</p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Desktop settings
              </p>
              <h2 className="mt-2 text-3xl tracking-tight">FiiO Q7</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Tune amplifier gain, filters, and system preferences from a wider control surface.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {gain} Gain
              </Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1">
                {filter}
              </Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1">
                {usbMode}
              </Badge>
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {powerSave ? "Power Save On" : "Power Save Off"}
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Section title="Audio" icon={<Volume2 className="h-4 w-4" />}>
            <RowGroup>
              <p className="mb-3 px-1 text-sm text-muted-foreground">
                Gain controls the amplifier power. Use Low for most headphones, High for demanding ones.
              </p>
              <div className="flex gap-2">
                {(["Low", "High"] as GainLevel[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGain(g)}
                    className={`flex-1 rounded-2xl border py-3 text-sm transition-all duration-200 ${
                      gain === g
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {g} Gain
                  </button>
                ))}
              </div>
            </RowGroup>

            <RowGroup label="Digital Filter">
              <div className="flex flex-col gap-2">
                {(["Fast Roll-off", "Slow Roll-off", "NOS"] as FilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-sm transition-all duration-200 ${
                      filter === f
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{f}</span>
                    {filter === f && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </button>
                ))}
              </div>
              <p className="mt-2 px-1 text-xs text-muted-foreground">
                Affects how the device processes digital audio. Fast is the safest choice.
              </p>
            </RowGroup>

            <RowGroup label="USB Mode">
              <div className="flex gap-2">
                {(["USB DAC", "USB Charging"] as USBMode[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUSBMode(u)}
                    className={`flex-1 rounded-2xl border py-3 text-sm transition-all duration-200 ${
                      usbMode === u
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </RowGroup>

            <div className="flex items-center justify-between px-1 py-3">
              <div className="flex items-center gap-3">
                <Zap className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">Power Saving</p>
                  <p className="text-xs text-muted-foreground">Auto-off after 10 min idle</p>
                </div>
              </div>
              <Switch checked={powerSave} onCheckedChange={setPowerSave} />
            </div>
          </Section>

          <Section title="Display" icon={<Sun className="h-4 w-4" />}>
            <div className="flex items-center justify-between px-1 py-3">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Sun className="h-4 w-4 text-muted-foreground" />
                )}
                <div>
                  <p className="text-sm">{theme === "dark" ? "Dark Mode" : "Light Mode"}</p>
                  <p className="text-xs text-muted-foreground">
                    {theme === "dark" ? "Easy on the eyes" : "Bright and clear"}
                  </p>
                </div>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
            </div>
          </Section>

          <Section title="Language">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all duration-200 ${
                    language === lang.code
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="w-7 text-center text-xs font-semibold text-muted-foreground">
                    {lang.flag}
                  </span>
                  <span>{lang.label}</span>
                </button>
              ))}
            </div>
          </Section>

          <Section title="About">
            <div className="space-y-1">
              <InfoRow label="Device" value="FiiO Q7" />
              <InfoRow label="Firmware" value="v2.0.1" />
              <InfoRow label="Battery" value="78%" />
              <InfoRow label="Serial" value="Q7-20241108-001" />
            </div>
            <button className="mt-4 flex w-full items-center justify-between rounded-2xl px-1 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <span>Check for Updates</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-2 px-1">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{title}</p>
      </div>
      <div className="flex flex-1 flex-col gap-1 rounded-3xl border border-border bg-card p-4">
        {children}
      </div>
    </div>
  );
}

function RowGroup({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-2">
      {label && <p className="mb-3 px-1 text-sm">{label}</p>}
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-1 py-2.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}
