import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, Headphones, Search, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { HEADPHONES, type HeadphoneType } from "../data/audioData";
import { useMvpFlow } from "../state/mvpFlow";

const FILTERS: (HeadphoneType | "All")[] = ["All", "Wired", "Wireless", "IEM"];

const BRAND_INITIALS: Record<string, string> = {
  Sony: "So",
  Sennheiser: "Se",
  Beyerdynamic: "Be",
  "Audio-Technica": "AT",
  HiFiMAN: "HF",
  Apple: "Ap",
  Bose: "Bo",
  Moondrop: "Md",
  "Final Audio": "FA",
  KZ: "KZ",
  Nothing: "No",
  AKG: "AK",
};

const BRAND_COLORS: Record<string, string> = {
  Sony: "#0033A0",
  Sennheiser: "#1C1C1E",
  Beyerdynamic: "#C41230",
  "Audio-Technica": "#003087",
  HiFiMAN: "#B22234",
  Apple: "#555",
  Bose: "#1A1A1A",
  Moondrop: "#7B5EA7",
  "Final Audio": "#C8963E",
  KZ: "#E63946",
  Nothing: "#CC2200",
  AKG: "#002B5C",
};

export default function HeadphoneSelection() {
  const navigate = useNavigate();
  const { selectedHeadphoneId, selectedHeadphone, selectHeadphone } = useMvpFlow();
  const [activeFilter, setActiveFilter] = useState<HeadphoneType | "All">("All");
  const [search, setSearch] = useState("");

  const filtered = HEADPHONES.filter((h) => {
    const matchType = activeFilter === "All" || h.type === activeFilter;
    const matchSearch =
      search === "" ||
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.brand.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });
  const activeHeadphoneId = selectedHeadphoneId ?? selectedHeadphone.id;
  const handleContinue = () => {
    if (!selectedHeadphoneId) {
      selectHeadphone(selectedHeadphone.id);
    }

    navigate("/presets");
  };

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl tracking-tight sm:text-3xl">Headphones</h1>
              <p className="text-sm text-muted-foreground">
                Step 2 of 4. Pick the headphone you want to tune.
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
                Search
              </p>
              <div className="relative mt-4">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name or brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-12 w-full rounded-2xl border border-border bg-background pl-11 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Filters
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {FILTERS.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                      activeFilter === filter
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Selected
              </p>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg">{selectedHeadphone.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedHeadphone.brand}</p>
                </div>
                <Badge variant="secondary">{selectedHeadphone.type}</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selectedHeadphone.description}
              </p>
            </div>

            <p className="text-xs text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "headphone" : "headphones"} found
            </p>
          </aside>

          <section className="space-y-4">
            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card px-6 py-16 text-center">
                <Headphones className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <p className="text-muted-foreground">No headphones match your search.</p>
              </div>
            )}

            {filtered.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {filtered.map((hp) => {
                  const isSelected = hp.id === activeHeadphoneId;
                  return (
                    <button
                      key={hp.id}
                      onClick={() => selectHeadphone(hp.id)}
                      className={`rounded-3xl border p-4 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/30"
                      }`}
                    >
                      <div className="mb-3 flex items-start justify-between">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-semibold text-white"
                          style={{ backgroundColor: BRAND_COLORS[hp.brand] ?? "#333" }}
                        >
                          {BRAND_INITIALS[hp.brand] ?? hp.brand.slice(0, 2)}
                        </div>
                        {isSelected && (
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                            <Check className="h-3 w-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                      <p className="mb-0.5 text-xs text-muted-foreground">{hp.brand}</p>
                      <p className="mb-2 text-sm leading-snug">{hp.name}</p>
                      <Badge
                        variant={isSelected ? "default" : "secondary"}
                        className="text-[10px] px-2 py-0.5"
                      >
                        {hp.type}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button size="lg" className="w-full sm:w-auto" onClick={handleContinue}>
                Continue to Presets
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
