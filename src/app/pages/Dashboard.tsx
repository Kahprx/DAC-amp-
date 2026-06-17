import { useNavigate } from "react-router";
import type { ReactNode } from "react";
import { Battery, ChevronRight, Headphones, Radio, Sparkles, Wifi, WifiOff } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { LATER_FEATURES } from "../data/audioData";
import { useMvpFlow } from "../state/mvpFlow";

const BATTERY_LEVEL = 78;

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    connected,
    selectedDac,
    selectedHeadphone,
    selectedHeadphoneId,
    selectedPreset,
    selectedPresetId,
    lastSavedAt,
  } = useMvpFlow();

  const savedLabel = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Not saved yet";

  const steps = [
    {
      id: "open",
      number: "01",
      title: "Open App",
      description: "Start here. Keep the MVP loop short and focused.",
      badge: "Done",
      badgeVariant: "secondary" as const,
      actionLabel: "Current screen",
      actionDisabled: true,
    },
    {
      id: "connect",
      number: "02",
      title: "Connect DAC",
      description: connected
        ? `${selectedDac.name} is connected and ready for the next step.`
        : `${selectedDac.name} is selected. Open the connect flow to finish pairing.`,
      badge: connected ? "Connected" : "Required",
      badgeVariant: connected ? "secondary" : "outline",
      actionLabel: connected ? "Manage Connection" : "Open Connect Flow",
      actionDisabled: false,
      onAction: () => navigate("/connect-dac"),
    },
    {
      id: "headphone",
      number: "03",
      title: "Select Headphone",
      description: selectedHeadphoneId
        ? `${selectedHeadphone.name} is selected for this session.`
        : "Choose the headphone you want to tune.",
      badge: selectedHeadphoneId ? "Done" : "Required",
      badgeVariant: selectedHeadphoneId ? "secondary" : "outline",
      actionLabel: "Open Headphones",
      actionDisabled: false,
      onAction: () => navigate("/headphones"),
    },
    {
      id: "preset",
      number: "04",
      title: "Choose Preset",
      description: selectedPresetId
        ? `${selectedPreset.name} is active as the starting curve.`
        : "Pick a preset before you fine-tune EQ.",
      badge: selectedPresetId ? "Done" : "Required",
      badgeVariant: selectedPresetId ? "secondary" : "outline",
      actionLabel: "Open Presets",
      actionDisabled: false,
      onAction: () => navigate("/presets"),
    },
    {
      id: "eq",
      number: "05",
      title: "Adjust EQ",
      description: "Trim the 10-band curve until the sound feels right.",
      badge: "Required",
      badgeVariant: "outline" as const,
      actionLabel: "Open EQ Editor",
      actionDisabled: false,
      onAction: () => navigate("/eq"),
    },
    {
      id: "save",
      number: "06",
      title: "Save To DAC",
      description: lastSavedAt
        ? `Last saved at ${savedLabel}.`
        : "Write the current tuning to the DAC after EQ changes.",
      badge: lastSavedAt ? "Saved" : "Pending",
      badgeVariant: lastSavedAt ? "secondary" : "outline",
      actionLabel: "Open EQ to save",
      actionDisabled: false,
      onAction: () => navigate("/eq"),
    },
  ];

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              MVP v1
            </p>
            <h1 className="mt-2 text-3xl tracking-tight sm:text-4xl">Control Center</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Follow the exact MVP flow: connect the DAC, pick a headphone, choose a preset,
              tune EQ, then save.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${
                connected
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              }`}
            >
              {connected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
              {connected ? "Connected" : "Offline"}
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
              <Battery className="h-3 w-3" />
              {BATTERY_LEVEL}%
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    User flow
                  </p>
                  <h2 className="mt-2 text-xl tracking-tight">MVP steps</h2>
                </div>
                <Badge variant="secondary" className="rounded-full px-3 py-1">
                  Keep scope tight
                </Badge>
              </div>

              <div className="mt-5 space-y-3">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-background/70 p-4 md:flex-row md:items-center"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-sm font-semibold text-primary">
                      {step.number}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base">{step.title}</p>
                        <Badge variant={step.badgeVariant} className="rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.25em]">
                          {step.badge}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <Button
                      variant={step.actionDisabled ? "outline" : "default"}
                      size="sm"
                      className="rounded-xl md:ml-auto"
                      onClick={step.onAction}
                      disabled={step.actionDisabled}
                    >
                      {step.actionLabel}
                      {!step.actionDisabled && <ChevronRight className="h-4 w-4" />}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Current stack
              </p>

              <div className="mt-4 space-y-3">
                <SummaryRow
                  icon={<Radio className="h-4 w-4" />}
                  label="DAC"
                  value={selectedDac.name}
                />
                <SummaryRow
                  icon={<Headphones className="h-4 w-4" />}
                  label="Headphone"
                  value={selectedHeadphone.name}
                />
                <SummaryRow
                  icon={<Sparkles className="h-4 w-4" />}
                  label="Preset"
                  value={selectedPreset.name}
                />
                <SummaryRow label="Save" value={savedLabel} />
              </div>

              <div className="mt-4 flex h-12 items-end gap-1">
                {selectedPreset.eqShape.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-full bg-primary/35"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    MVP scope
                  </p>
                  <h2 className="mt-2 text-lg tracking-tight">What ships now</h2>
                </div>
                <Badge variant="secondary" className="rounded-full px-3 py-1">
                  Required
                </Badge>
              </div>

              <div className="mt-4 space-y-2">
                {["Dashboard", "Select headphone", "Choose preset", "EQ editor", "Save"].map(
                  (item) => (
                    <ScopeRow key={item} label={item} tone="required" />
                  ),
                )}
              </div>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  Later
                </p>
                <div className="mt-3 space-y-2">
                  {LATER_FEATURES.map((item) => (
                    <ScopeRow key={item} label={item} tone="later" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/70 px-3 py-2.5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {icon && <span className="text-primary">{icon}</span>}
        <span>{label}</span>
      </div>
      <span className="max-w-[140px] truncate text-sm">{value}</span>
    </div>
  );
}

function ScopeRow({ label, tone }: { label: string; tone: "required" | "later" }) {
  return (
    <div
      className={`flex items-center justify-between rounded-2xl border px-3 py-2 text-sm ${
        tone === "required"
          ? "border-primary/20 bg-primary/5 text-foreground"
          : "border-border bg-background/70 text-muted-foreground"
      }`}
    >
      <span>{label}</span>
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          tone === "required" ? "bg-primary" : "bg-muted-foreground/40"
        }`}
      />
    </div>
  );
}
