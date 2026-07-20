import { useNavigate } from "react-router";
import { ArrowLeft, Check, Clock3 } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { LATER_FEATURES } from "../data/audioData";

export default function DeviceSettings() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
onClick={() => navigate("/dashboard")}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card transition-colors hover:border-primary/30"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl tracking-tight sm:text-3xl">Backlog</h1>
              <p className="text-sm text-muted-foreground">
                This page is outside the MVP flow and only tracks later work.
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            Not in MVP
          </Badge>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-muted-foreground" />
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Later features
              </p>
            </div>
            <div className="mt-4 space-y-2">
              {LATER_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center justify-between rounded-2xl border border-border/70 bg-background px-3 py-2.5 text-sm"
                >
                  <span>{feature}</span>
                  <Check className="h-4 w-4 text-primary" />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-muted-foreground" />
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                MVP checklist
              </p>
            </div>
            <div className="mt-4 space-y-2">
              {["Dashboard", "Select headphone", "Choose preset", "EQ editor", "Save"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-primary/20 bg-primary/5 px-3 py-2.5 text-sm"
                  >
                    <span>{item}</span>
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                ),
              )}
            </div>
          </section>
        </div>

        <div className="flex justify-end">
          <Button className="rounded-2xl" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
