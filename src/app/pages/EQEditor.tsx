import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "../components/ui/button";
import { Slider } from "../components/ui/slider";
import { EQ_BANDS } from "../data/audioData";
import { AreaChart, Area, XAxis, ResponsiveContainer, ReferenceLine } from "recharts";

const SIMPLE_BANDS = [
  {
    id: "bass",
    label: "Bass",
    description: "Depth & punch",
    hint: "Boost for more rumble, cut for cleaner sound",
    bands: [0, 1, 2, 3],
  },
  {
    id: "mids",
    label: "Mids",
    description: "Warmth & presence",
    hint: "Boost for forward vocals, cut for scooped sound",
    bands: [4, 5, 6],
  },
  {
    id: "treble",
    label: "Treble",
    description: "Detail & air",
    hint: "Boost for brightness, cut for smoother sound",
    bands: [7, 8, 9],
  },
];

function buildChartData(values: number[]) {
  return EQ_BANDS.map((band, i) => ({
    freq: band.freq,
    db: values[i],
  }));
}

export default function EQEditor() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"simple" | "advanced">("simple");
  const [bands, setBands] = useState<number[]>(Array(10).fill(0));
  const [simpleValues, setSimpleValues] = useState({ bass: 5, mids: 5, treble: 5 });

  const setSimple = (key: "bass" | "mids" | "treble", value: number) => {
    setSimpleValues((prev) => ({ ...prev, [key]: value }));
    const delta = ((value - 5) / 5) * 6;
    setBands((prev) => {
      const next = [...prev];
      const band = SIMPLE_BANDS.find((b) => b.id === key)!;
      band.bands.forEach((i) => {
        next[i] = Math.round(delta * 10) / 10;
      });
      return next;
    });
  };

  const setBand = (index: number, value: number) => {
    setBands((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const reset = () => {
    setBands(Array(10).fill(0));
    setSimpleValues({ bass: 5, mids: 5, treble: 5 });
  };

  const chartData = buildChartData(bands);

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl tracking-tight sm:text-3xl">EQ Editor</h1>
              <p className="text-sm text-muted-foreground">Shape your sound</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 rounded-2xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <div className="flex p-1 rounded-2xl bg-muted">
                {(["simple", "advanced"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`flex-1 rounded-xl py-2.5 text-sm capitalize transition-all duration-200 ${
                      mode === m
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground"
                    }`}
                  >
                    {m === "simple" ? "Simple" : "Advanced"}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-4">
              <p className="mb-3 text-xs text-muted-foreground">Frequency Response</p>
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

            <Button size="lg" className="h-12 w-full rounded-2xl text-base" onClick={() => navigate("/")}>
              Save & Apply
            </Button>
          </aside>

          <section className="space-y-6">
            {mode === "simple" && (
              <div className="grid gap-4 xl:grid-cols-3">
                {SIMPLE_BANDS.map((band) => {
                  const val = simpleValues[band.id as keyof typeof simpleValues];
                  return (
                    <div
                      key={band.id}
                      className="rounded-3xl border border-border bg-card p-5"
                    >
                      <div className="mb-1 flex items-start justify-between gap-4">
                        <div>
                          <p className="mb-0.5 text-base">{band.label}</p>
                          <p className="text-xs text-muted-foreground">{band.description}</p>
                        </div>
                        <span className="text-sm text-primary">
                          {val > 5 ? "+" : val < 5 ? "-" : ""}
                          {Math.abs(Math.round(((val - 5) / 5) * 6))} dB
                        </span>
                      </div>
                      <div className="mb-2 mt-4">
                        <Slider
                          min={0}
                          max={10}
                          step={0.5}
                          value={[val]}
                          onValueChange={([v]) =>
                            setSimple(band.id as "bass" | "mids" | "treble", v)
                          }
                          className="w-full"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span>Less</span>
                        <span className="text-muted-foreground/50">{band.hint}</span>
                        <span>More</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {mode === "advanced" && (
              <div className="rounded-3xl border border-border bg-card p-5">
                <p className="mb-5 text-sm text-muted-foreground">
                  Drag each band to shape your frequency response.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-10">
                  {EQ_BANDS.map((band, i) => (
                    <div
                      key={band.freq}
                      className="flex flex-col items-center gap-3 rounded-2xl border border-border/70 bg-background/60 p-3"
                    >
                      <span className="text-[10px] text-primary">
                        {bands[i] > 0 ? "+" : ""}
                        {bands[i]}
                      </span>
                      <div className="flex h-44 items-center justify-center">
                        <input
                          type="range"
                          min={-12}
                          max={12}
                          step={0.5}
                          value={bands[i]}
                          onChange={(e) => setBand(i, parseFloat(e.target.value))}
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
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
