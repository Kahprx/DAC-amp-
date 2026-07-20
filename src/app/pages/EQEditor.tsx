import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, RotateCcw, Save, Loader2, X } from "lucide-react";
import { AreaChart, Area, XAxis, ResponsiveContainer, ReferenceLine } from "recharts";
import { Button } from "../components/ui/button";
import { EQ_BANDS } from "../data/audioData";
import { useMvpFlow } from "../state/mvpFlow";

function buildChartData(values: number[]) {
  return EQ_BANDS.map((band, index) => ({
    freq: band.freq,
    db: values[index],
  }));
}

export default function EQEditor() {
  const navigate = useNavigate();
  const { selectedHeadphone, selectedPreset, eqBands, setEqBand, resetEq, saveToDac } =
    useMvpFlow();

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const chartData = buildChartData(eqBands);

  const handleApply = async () => {
    setSaving(true);
    setStatus("idle");
    const result = await saveToDac();
    setSaving(false);
    if (result.ok) {
      setStatus("ok");
      setTimeout(() => setStatus("idle"), 1500);
    } else {
      setStatus("error");
      setStatusMsg(result.error || "Failed to send EQ");
    }
  };

  const handleSaveExit = async () => {
    setSaving(true);
    setStatus("idle");
    const result = await saveToDac();
    setSaving(false);
    if (result.ok) {
      setStatus("ok");
      setTimeout(() => { setStatus("idle"); navigate("/dashboard"); }, 800);
    } else {
      setStatus("error");
      setStatusMsg(result.error || "Failed to send EQ");
    }
  };

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/presets")}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl tracking-tight sm:text-3xl">EQ Editor</h1>
              <p className="text-sm text-muted-foreground">
                Step 4 of 4. Adjust the 10-band curve and save to the DAC.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl" onClick={resetEq} disabled={saving}>
              <RotateCcw className="h-4 w-4" />
              Reset to preset
            </Button>
            <Button variant="secondary" className="rounded-2xl" onClick={handleApply} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Apply
            </Button>
            <Button className="rounded-2xl" onClick={handleSaveExit} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save & Exit
            </Button>
          </div>
        </div>

        {status === "ok" && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 text-sm text-emerald-300">
            EQ applied successfully!
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/20 px-4 py-3 text-sm text-rose-300">
            <X className="h-4 w-4 shrink-0" />
            {statusMsg}
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Status
              </p>
              <p className="mt-2 text-sm">
                {selectedHeadphone.name}
                <br />
                {selectedPreset.name}
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Reset
              </p>
              <p className="mt-2 text-sm">
                All EQ bands will be reset to the preset's default values.
              </p>
              <Button variant="outline" size="sm" className="mt-3 rounded-xl" onClick={resetEq}>
                Reset to preset
              </Button>
            </div>
          </aside>

          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  EQ Curve
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedHeadphone.name} &middot; {selectedPreset.name}
                </p>
              </div>

              <div className="mt-4 h-56 sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                    <defs>
                      <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="freq"
                      tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `${v >= 1000 ? `${v / 1000}k` : v}`}
                    />
                    <ReferenceLine y={0} stroke="hsl(var(--border))" strokeDasharray="3 3" />
                    <Area
                      type="monotone"
                      dataKey="db"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fill="url(#eqFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {EQ_BANDS.map((band, index) => (
                <div
                  key={band.id}
                  className="rounded-2xl border border-border bg-card p-3 text-center"
                >
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {band.freq >= 1000 ? `${band.freq / 1000}k` : band.freq}
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums tracking-tight">
                    {eqBands[index] > 0 ? "+" : ""}
                    {eqBands[index].toFixed(1)}
                  </p>
                  <div className="mt-2 space-y-1">
                    <button
                      onClick={() => setEqBand(index, Math.min(eqBands[index] + 1, 12))}
                      className="flex h-7 w-full items-center justify-center rounded-lg bg-primary/10 text-xs text-primary hover:bg-primary/20"
                    >
                      +
                    </button>
                    <button
                      onClick={() => setEqBand(index, Math.max(eqBands[index] - 1, -12))}
                      className="flex h-7 w-full items-center justify-center rounded-lg bg-destructive/10 text-xs text-destructive hover:bg-destructive/20"
                    >
                      &minus;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}