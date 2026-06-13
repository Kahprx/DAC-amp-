import { Outlet, useLocation, useNavigate } from "react-router";
import { ChevronRight, Radio } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import BottomNav from "./BottomNav";
import { NAV_ITEMS } from "../navigation";
import { SOUND_PROFILES } from "../data/audioData";

const DEVICE_NAME = "FiiO Q7";
const BATTERY_LEVEL = 78;
const IS_CONNECTED = true;
const ACTIVE_PROFILE_ID = "bass-head";

const activeProfile =
  SOUND_PROFILES.find((profile) => profile.id === ACTIVE_PROFILE_ID) ??
  SOUND_PROFILES[0];

export default function AppLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const activeRoute =
    NAV_ITEMS.find((item) => item.path === pathname) ?? NAV_ITEMS[0];

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="relative flex min-h-screen">
        <aside className="hidden lg:flex lg:h-screen lg:w-80 lg:shrink-0 lg:flex-col lg:border-r lg:border-border/70 lg:bg-card/75 lg:backdrop-blur-2xl">
          <div className="flex flex-1 flex-col overflow-y-auto">
            <div className="px-6 pb-4 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Radio className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                    Desktop Layer
                  </p>
                  <h1 className="mt-1 text-xl tracking-tight">DAC/AMP Control</h1>
                </div>
              </div>

              <div className="mt-5 rounded-3xl border border-border/70 bg-background/70 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      Device
                    </p>
                    <p className="mt-1 text-base">{DEVICE_NAME}</p>
                  </div>
                  <Badge
                    variant={IS_CONNECTED ? "secondary" : "outline"}
                    className="rounded-full px-3 py-1"
                  >
                    {IS_CONNECTED ? "Connected" : "Offline"}
                  </Badge>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Battery</span>
                    <span>{BATTERY_LEVEL}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${BATTERY_LEVEL}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <nav className="px-4 pb-4">
              <p className="px-2 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                Navigation
              </p>
              <div className="mt-3 space-y-2">
                {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
                  const isActive = pathname === path;
                  return (
                    <button
                      key={path}
                      onClick={() => navigate(path)}
                      className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                        isActive
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-transparent bg-transparent text-muted-foreground hover:border-border hover:bg-background/60 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                          isActive ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm">{label}</span>
                        <span className="block text-xs text-muted-foreground">
                          Open the {label.toLowerCase()} panel
                        </span>
                      </span>
                      {isActive && <ChevronRight className="h-4 w-4 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="mt-auto px-4 pb-6">
              <div className="rounded-3xl border border-border/70 bg-background/70 p-4">
                <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                  Now tuned
                </p>
                <p className="mt-2 text-base">{activeProfile.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {activeProfile.description}
                </p>
                <div className="mt-4 flex h-10 items-end gap-1">
                  {activeProfile.eqShape.map((height, index) => (
                    <span
                      key={index}
                      className="flex-1 rounded-full bg-primary/40"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 rounded-xl"
                    onClick={() => navigate("/profiles")}
                  >
                    Profiles
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-xl"
                    onClick={() => navigate("/eq")}
                  >
                    EQ
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="hidden items-center justify-between px-4 pt-6 lg:flex lg:px-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                Desktop Layer
              </p>
              <h2 className="mt-2 text-2xl tracking-tight">{activeRoute.label}</h2>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {IS_CONNECTED ? "Connected" : "Offline"}
              </Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1">
                {BATTERY_LEVEL}% Battery
              </Badge>
            </div>
          </header>

          <main className="flex-1 px-4 pb-28 pt-4 sm:px-6 lg:px-8 lg:pb-8 lg:pt-6">
            <Outlet />
          </main>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
