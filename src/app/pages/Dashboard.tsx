import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Battery,
  ChevronRight,
  Headphones,
  Radio,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { SOUND_PROFILES } from "../data/audioData";

const ACTIVE_PROFILE_ID = "bass-head";
const activeProfile =
  SOUND_PROFILES.find((profile) => profile.id === ACTIVE_PROFILE_ID) ??
  SOUND_PROFILES[0];

export default function Dashboard() {
  const navigate = useNavigate();
  const [isConnected] = useState(true);
  const [battery] = useState(78);

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              My Audio
            </p>
            <h1 className="mt-2 text-3xl tracking-tight sm:text-4xl">Good evening</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${
                isConnected
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              }`}
            >
              {isConnected ? (
                <Wifi className="h-3 w-3" />
              ) : (
                <WifiOff className="h-3 w-3" />
              )}
              {isConnected ? "Connected" : "Offline"}
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
              <Battery className="h-3 w-3" />
              {battery}%
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
              <div className="relative p-6">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
                        <Radio className="h-5 w-5 text-primary" />
                      </div>
                      {isConnected && (
                        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Active device</p>
                      <p className="text-base">FiiO Q7</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate("/settings")}
                    className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Details <ChevronRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Battery className="h-4 w-4" />
                      <span>Battery</span>
                    </div>
                    <span className={battery > 20 ? "text-primary" : "text-destructive"}>
                      {battery}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${battery}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/headphones")}
              className="flex w-full items-center justify-between rounded-3xl border border-border bg-card p-5 text-left transition-all duration-200 hover:border-primary/30"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted">
                  <Headphones className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Headphone</p>
                  <p className="text-base">Sony WH-1000XM5</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Wireless
                </Badge>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </button>

            <button
              onClick={() => navigate("/profiles")}
              className="group relative w-full overflow-hidden rounded-3xl border border-border bg-card p-5 text-left transition-all duration-200 hover:border-primary/30"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              <div className="relative">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Active profile</p>
                    <p className="text-lg">{activeProfile.name}</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="text-xs text-primary">Live</span>
                  </div>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {activeProfile.description}
                </p>
                <div className="flex h-10 items-end gap-1">
                  {activeProfile.eqShape.map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-sm bg-primary/40 transition-all group-hover:bg-primary/60"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </button>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Quick actions
              </p>
              <div className="mt-4 space-y-3">
                <Button size="lg" className="h-12 w-full rounded-2xl" onClick={() => navigate("/profiles")}>
                  <Sparkles className="h-4 w-4" />
                  Find Your Sound
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full rounded-2xl"
                  onClick={() => navigate("/eq")}
                >
                  Custom EQ
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full rounded-2xl"
                  onClick={() => navigate("/headphones")}
                >
                  Headphones
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Now tuned
              </p>
              <p className="mt-2 text-xl">{activeProfile.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {activeProfile.description}
              </p>
              <div className="mt-4 flex h-12 items-end gap-1">
                {activeProfile.eqShape.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-full bg-primary/35"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">Bass Head</Badge>
                <Badge variant="outline">Live</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
