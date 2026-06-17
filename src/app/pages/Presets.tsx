import { useNavigate } from "react-router";
import { ArrowLeft, Check, ChevronRight, Sparkles } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { SOUND_PROFILES } from "../data/audioData";
import { useMvpFlow } from "../state/mvpFlow";

export default function Presets() {
  const navigate = useNavigate();
  const { selectedPresetId, selectedPreset, selectedHeadphone, selectPreset } = useMvpFlow();
  const activePresetId = selectedPresetId ?? selectedPreset.id;
  const handleContinue = () => {
    if (!selectedPresetId) {
      selectPreset(selectedPreset.id);
    }

    navigate("/eq");
  };

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/headphones")}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl tracking-tight sm:text-3xl">Presets</h1>
              <p className="text-sm text-muted-foreground">
                Step 3 of 4. Choose a starting sound before EQ.
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            MVP only
          </Badge>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Selected headphone
              </p>
              <div className="mt-4">
                <p className="text-lg">{selectedHeadphone.name}</p>
                <p className="text-sm text-muted-foreground">{selectedHeadphone.brand}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Active preset
              </p>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg">{selectedPreset.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedPreset.tagline}</p>
                </div>
                <Badge variant="secondary">Live</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selectedPreset.description}
              </p>
              <div className="mt-4 flex h-12 items-end gap-1">
                {selectedPreset.eqShape.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-full bg-primary/40"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedPreset.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                MVP presets
              </p>
              <div className="mt-4 space-y-2">
                {["Original", "Bass Boost", "Vocal", "Gaming"].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-border/70 bg-background px-3 py-2 text-sm"
                  >
                    <span>{item}</span>
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <section className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {SOUND_PROFILES.map((preset) => {
                const isSelected = preset.id === activePresetId;

                return (
                  <button
                    key={preset.id}
                    onClick={() => selectPreset(preset.id)}
                    className={`relative overflow-hidden rounded-3xl border p-5 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                        : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${preset.accentClass}`}
                    />

                    <div className="relative">
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <div className="mb-1 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                              Preset
                            </p>
                          </div>
                          <p className="text-lg">{preset.name}</p>
                          <p className="text-sm text-muted-foreground">{preset.tagline}</p>
                        </div>
                        {isSelected ? (
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary">
                            <Check className="h-3.5 w-3.5 text-primary-foreground" />
                          </div>
                        ) : (
                          <div className="h-7 w-7 rounded-full border border-border" />
                        )}
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                        {preset.description}
                      </p>

                      <div className="mb-4 flex h-10 items-end gap-1">
                        {preset.eqShape.map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-sm transition-all"
                            style={{
                              height: `${height}%`,
                              backgroundColor: isSelected ? preset.color : "var(--muted-foreground)",
                              opacity: isSelected ? 0.75 : 0.3,
                            }}
                          />
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {preset.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button
                variant="outline"
                size="lg"
                className="w-full rounded-2xl sm:flex-1"
                onClick={() => navigate("/headphones")}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Headphones
              </Button>
              <Button
                size="lg"
                className="w-full rounded-2xl sm:flex-1"
                onClick={handleContinue}
              >
                Apply and edit EQ
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
