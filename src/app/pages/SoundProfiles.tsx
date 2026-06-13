import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { SOUND_PROFILES, GENRES } from "../data/audioData";

export default function SoundProfiles() {
  const navigate = useNavigate();
  const [activeProfile, setActiveProfile] = useState("bass-head");
  const [activeGenre, setActiveGenre] = useState("All");

  const filteredProfiles =
    activeGenre === "All"
      ? SOUND_PROFILES
      : SOUND_PROFILES.filter((p) => p.genres.includes(activeGenre));

  const activeProfileData =
    SOUND_PROFILES.find((profile) => profile.id === activeProfile) ?? SOUND_PROFILES[0];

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
            <h1 className="text-2xl tracking-tight sm:text-3xl">Your Sound</h1>
            <p className="text-sm text-muted-foreground">
              Pick a profile that fits your mood
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Genres
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {GENRES.map((g) => (
                  <button
                    key={g}
                    onClick={() => setActiveGenre(g)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                      activeGenre === g
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Active profile
              </p>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg">{activeProfileData.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {activeProfileData.tagline}
                  </p>
                </div>
                <Badge variant="secondary">Live</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {activeProfileData.description}
              </p>
              <div className="mt-4 flex h-12 items-end gap-1">
                {activeProfileData.eqShape.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-full bg-primary/40"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">{activeProfileData.genres.length} genres</Badge>
                <Badge variant="secondary">{activeProfileData.tagline}</Badge>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              {filteredProfiles.length} profile
              {filteredProfiles.length === 1 ? "" : "s"} available
            </p>
          </aside>

          <section className="space-y-4">
            {filteredProfiles.length === 0 && (
              <div className="rounded-3xl border border-border bg-card px-6 py-12 text-center">
                <p className="text-muted-foreground">No profiles for this genre yet.</p>
              </div>
            )}

            {filteredProfiles.length > 0 && (
              <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                {filteredProfiles.map((profile) => {
                  const isActive = profile.id === activeProfile;
                  return (
                    <button
                      key={profile.id}
                      onClick={() => setActiveProfile(profile.id)}
                      className={`relative overflow-hidden rounded-3xl border p-5 text-left transition-all duration-200 ${
                        isActive
                          ? "border-primary bg-card"
                          : "border-border bg-card hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${profile.accentClass}`}
                      />

                      <div className="relative">
                        <div className="mb-1 flex items-start justify-between">
                          <div>
                            <div className="mb-0.5 flex items-center gap-2">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: profile.color }}
                              />
                              <p className="text-xs text-muted-foreground">{profile.tagline}</p>
                            </div>
                            <p className="text-lg">{profile.name}</p>
                          </div>
                          {isActive ? (
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary">
                              <Check className="h-3.5 w-3.5 text-primary-foreground" />
                            </div>
                          ) : (
                            <div className="h-7 w-7 rounded-full border border-border" />
                          )}
                        </div>

                        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                          {profile.description}
                        </p>

                        <div className="mb-4 flex h-10 items-end gap-1">
                          {profile.eqShape.map((height, index) => (
                            <div
                              key={index}
                              className="flex-1 rounded-sm transition-all"
                              style={{
                                height: `${height}%`,
                                backgroundColor: isActive
                                  ? profile.color
                                  : "var(--muted-foreground)",
                                opacity: isActive ? 0.7 : 0.3,
                              }}
                            />
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {profile.genres.slice(0, 4).map((g) => (
                            <span
                              key={g}
                              className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground"
                            >
                              {g}
                            </span>
                          ))}
                          {profile.genres.length > 4 && (
                            <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground">
                              +{profile.genres.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button size="lg" className="w-full sm:flex-1" onClick={() => navigate("/")}>
                Apply Profile
              </Button>
              <button
                onClick={() => navigate("/eq")}
                className="flex w-full items-center justify-center gap-1 rounded-2xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex-1"
              >
                Fine-tune with EQ <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
