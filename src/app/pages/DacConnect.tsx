import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Cable, Check, ChevronRight, Plus, Radio, ShieldCheck, Usb } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { DAC_DEVICES, DAC_HELP_NOTES } from "../data/dacData";
import { useMvpFlow } from "../state/mvpFlow";
import { getHeadphones } from "../../lib/api";

export default function DacConnect() {
  const navigate = useNavigate();
  const { connected, selectedDac, selectedDacId, selectDac, connectDac } = useMvpFlow();

  const activeDacId = selectedDacId ?? selectedDac.id;

  const openPermissionStep = () => {
    if (!selectedDacId) {
      selectDac(selectedDac.id);
    }

    navigate("/connect-dac/pair");
  };

  const enterDemoMode = () => {
    connectDac(selectedDac.id);
    navigate("/headphones");
  };

  const [remoteHeadphones, setRemoteHeadphones] = useState<any[] | null>(null)
  const [loadingRemote, setLoadingRemote] = useState(false)
  const [remoteError, setRemoteError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoadingRemote(true)
      try {
        const data = await getHeadphones()
        if (!mounted) return
        setRemoteHeadphones(data.data || data)
      } catch (e: any) {
        setRemoteError(e?.message || String(e))
      } finally {
        setLoadingRemote(false)
      }
    }
    load()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050B22] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.16),transparent_25%),linear-gradient(135deg,#020617_0%,#08112d_48%,#031a3a_100%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 shadow-lg shadow-blue-500/20">
              <Radio className="h-5 w-5 text-sky-300" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-slate-400">
                DAC Connection
              </p>
              <h1 className="text-lg tracking-tight sm:text-xl">Choose device</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge
              variant={connected ? "secondary" : "outline"}
              className="rounded-full border-white/15 bg-white/10 px-3 py-1 text-white"
            >
              {connected ? "Connected" : "Not connected"}
            </Badge>
            <Badge
              variant="outline"
              className="rounded-full border-white/15 bg-white/5 px-3 py-1 text-slate-200"
            >
              Step 1 of 2
            </Badge>
          </div>
        </header>

        <main className="flex flex-1 items-center pt-8">
          <div className="grid w-full gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <section className="space-y-6">
              <div className="max-w-2xl rounded-[36px] border border-white/10 bg-white/8 p-6 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                <p className="text-xs uppercase tracking-[0.35em] text-sky-200/80">
                  Add DAC
                </p>
                <h2 className="mt-3 text-4xl tracking-tight sm:text-5xl">
                  Pick the DAC you want to control.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  This page is the hardware entry point. Select the device first, then open
                  browser permission on the next screen so the app can talk to the DAC.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <InfoTile icon={<Usb className="h-4 w-4" />} label="USB" value="Control link" />
                <InfoTile
                  icon={<ShieldCheck className="h-4 w-4" />}
                  label="HID"
                  value="Browser permission"
                />
                <InfoTile
                  icon={<Cable className="h-4 w-4" />}
                  label="Demo"
                  value="Preview without hardware"
                />
              </div>

              <div className="rounded-[28px] border border-white/10 bg-slate-950/55 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Notes
                </p>
                <div className="mt-4 space-y-3">
                  {DAC_HELP_NOTES.map((note) => (
                    <div
                      key={note}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-sky-400/15 text-sky-200">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-[36px] border border-white/10 bg-slate-950/55 p-5 shadow-[0_24px_100px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/8 p-6">
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedDac.accentClass} opacity-80`} />
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.35em] text-slate-300">
                        Selected DAC
                      </p>
                      <h3 className="mt-2 text-3xl tracking-tight">{selectedDac.name}</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-slate-200/90">
                        {selectedDac.description}
                      </p>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-black/20">
                      <Radio className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <MiniStat label="Model" value={selectedDac.model} />
                    <MiniStat label="Status" value={selectedDac.status} />
                    <MiniStat label="Link" value={selectedDac.connection} />
                  </div>

                  <div className="mt-6 rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                          Hardware preview
                        </p>
                        <p className="mt-1 text-sm text-slate-200">Simulated front panel</p>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                        {selectedDacId ?? selectedDac.id}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex h-28 w-28 items-center justify-center rounded-[28px] border border-white/10 bg-gradient-to-br from-white/12 to-white/5 shadow-inner">
                        <div className="flex h-18 w-18 items-center justify-center rounded-full border border-white/10 bg-black/25">
                          <div className="h-10 w-10 rounded-full border border-slate-200/20 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.9),rgba(255,255,255,0.18)_30%,rgba(255,255,255,0.04)_60%,rgba(255,255,255,0.12)_100%)] shadow-[inset_0_0_20px_rgba(255,255,255,0.18)]" />
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="h-3 rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-emerald-400/80"
                            style={{ width: "72%" }}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                            USB
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                            HID
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                            Ready
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Available devices
                </p>
                {/* Remote headphones preview (from backend) */}
                <div className="mb-4 rounded-md border border-white/8 bg-black/10 p-3 text-sm text-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="text-xs uppercase text-slate-400">Remote headphones</div>
                    <div className="text-xs text-slate-300">Source: API</div>
                  </div>
                  <div className="mt-2">
                    {loadingRemote && <div>Loading...</div>}
                    {remoteError && <div className="text-rose-400">{remoteError}</div>}
                    {!loadingRemote && !remoteError && remoteHeadphones && (
                      <ul className="mt-2 max-h-40 overflow-auto space-y-2">
                        {remoteHeadphones.map((h) => (
                          <li key={h.id} className="flex items-center justify-between rounded-md bg-white/3 px-3 py-2">
                            <div>
                              <div className="text-sm font-medium">{h.brand} {h.model}</div>
                              <div className="text-xs text-slate-300">{h.type}</div>
                            </div>
                            <div className="text-xs text-slate-300">id: {h.id.slice(0,6)}</div>
                          </li>
                        ))}
                      </ul>
                    )}
                    {!loadingRemote && !remoteHeadphones && !remoteError && (
                      <div className="text-xs text-slate-400">No remote data</div>
                    )}
                  </div>
                </div>
                {DAC_DEVICES.map((dac) => {
                  const isActive = dac.id === activeDacId;

                  return (
                    <button
                      key={dac.id}
                      onClick={() => selectDac(dac.id)}
                      className={`w-full rounded-[24px] border p-4 text-left transition-all duration-200 ${
                        isActive
                          ? "border-sky-400/40 bg-white/10 shadow-[0_0_0_1px_rgba(96,165,250,0.3)]"
                          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-lg">{dac.name}</p>
                          <p className="mt-1 text-sm text-slate-300">{dac.model}</p>
                        </div>
                        <Badge
                          variant={isActive ? "secondary" : "outline"}
                          className="border-white/10 bg-white/10 text-white"
                        >
                          {dac.status}
                        </Badge>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{dac.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] text-slate-200">
                          {dac.connection}
                        </span>
                        {isActive && (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-200">
                            Selected
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  className="h-12 flex-1 rounded-2xl bg-sky-500 text-slate-950 hover:bg-sky-400"
                  onClick={openPermissionStep}
                >
                  <Plus className="h-4 w-4" />
                  Add Device
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-12 flex-1 rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  onClick={enterDemoMode}
                >
                  Enter Demo Mode
                </Button>
              </div>

              <button
                onClick={() => navigate("/")}
                className="mt-4 flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </button>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/8 p-4 backdrop-blur-xl">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
        <span className="text-sky-300">{icon}</span>
        <span>{label}</span>
      </div>
      <p className="mt-3 text-sm text-slate-100">{value}</p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3">
      <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm leading-5 text-slate-100">{value}</p>
    </div>
  );
}
