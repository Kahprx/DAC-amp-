import { useNavigate } from "react-router";
import { ArrowLeft, RotateCcw, Save } from "lucide-react";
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

  const chartData = buildChartData(eqBands);

  const handleSave = () => {
    saveToDac();
    navigate("/");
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
            <Button variant="outline" className="rounded-2xl" onClick={resetEq}>
              <RotateCcw className="h-4 w-4" />
              Reset to preset
            </Button>
            <Button className="rounded-2xl" onClick={handleSave}>
              <Save className="h-4 w-4" />
              Save To DAC
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Current stack
              </p>
              <div className="mt-4 space-y-3">
                <InfoRow label="Headphone" value={selectedHeadphone.name} />
                <InfoRow label="Preset" value={selectedPreset.name} />
                <InfoRow label="Bands" value="10 band EQ" />
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-4">
              <p className="mb-3 text-xs text-muted-foreground">Frequency response</p>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 4, right: 4, bottom: 0, left: -20 }}
                  >
                    <defs>
                      <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1DB954" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1DB954" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <ReferenceLine y={0} stroke="var(--border)" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="freq"
                      tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="db"
                      stroke="#1DB954"
                      strokeWidth={2}
                      fill="url(#eqGrad)"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    Manual EQ
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Use the 10-band curve to fine-tune the sound after selecting a preset.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                    {selectedPreset.name}
                  </span>
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                    {selectedHeadphone.name}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-10">
                {EQ_BANDS.map((band, index) => (
                  <div
                    key={band.freq}
                    className="flex flex-col items-center gap-3 rounded-2xl border border-border/70 bg-background/60 p-3"
                  >
                    <span className="text-[10px] text-primary">
                      {eqBands[index] > 0 ? "+" : ""}
                      {eqBands[index]}
                    </span>
                    <div className="flex h-44 items-center justify-center">
                      <input
                        type="range"
                        min={-12}
                        max={12}
                        step={0.5}
                        value={eqBands[index]}
                        onChange={(e) => setEqBand(index, parseFloat(e.target.value))}
                        className="appearance-none cursor-pointer"
                        style={{
                          writingMode: "vertical-lr",
                          direction: "rtl",
                          width: "28px",
                          height: "140px",
                          WebkitAppearance: "slider-vertical",
                          accentColor: "#1DB954",
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{band.freq}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between text-[10px] text-muted-foreground">
                <span>-12 dB</span>
                <span>0 dB</span>
                <span>+12 dB</span>
              </div>
            </div>
          </section>
        </div>
      </div>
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
