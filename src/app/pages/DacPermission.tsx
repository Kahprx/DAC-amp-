import type { ReactNode } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, ChevronRight, CircleAlert, ShieldCheck, Usb } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { HID_DEVICES } from "../data/dacData";
import { useMvpFlow } from "../state/mvpFlow";

export default function DacPermission() {
  const navigate = useNavigate();
  const { selectedDac, connectDac } = useMvpFlow();
  const [selectedDeviceId, setSelectedDeviceId] = useState(selectedDac.id);

  const connect = () => {
    connectDac(selectedDeviceId);
    navigate("/headphones");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_28%),linear-gradient(180deg,#02040d_0%,#080d22_52%,#050816_100%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/connect-dac")}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <Badge
            variant="outline"
            className="rounded-full border-white/15 bg-white/5 px-3 py-1 text-slate-200"
          >
            Step 2 of 2
          </Badge>
        </header>

        <main className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-2xl rounded-[36px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_110px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/15 text-violet-200">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  Browser permission
                </p>
                <h1 className="mt-2 text-2xl tracking-tight sm:text-3xl">
                  hub.daccontrol.local wants to connect to a HID device
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                  Grant permission so the web app can write EQ and control settings on your DAC.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    HID devices
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Select the device you paired on the previous screen.
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-emerald-200"
                >
                  <Usb className="mr-1 h-3.5 w-3.5" />
                  USB only
                </Badge>
              </div>

              <div className="mt-4 space-y-3">
                {HID_DEVICES.map((device) => {
                  const isSelected = device.id === selectedDeviceId;

                  return (
                    <button
                      key={device.id}
                      onClick={() => setSelectedDeviceId(device.id)}
                      className={`flex w-full items-start justify-between gap-4 rounded-[22px] border p-4 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-violet-400/40 bg-white/10"
                          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-white">{device.label}</p>
                          {device.paired && (
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-emerald-200">
                              Paired
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-6 text-slate-300">{device.detail}</p>
                      </div>
                      {isSelected ? (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-400 text-slate-950">
                          <Check className="h-4 w-4" />
                        </div>
                      ) : (
                        <div className="h-7 w-7 shrink-0 rounded-full border border-white/10" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <InfoTile
                icon={<CircleAlert className="h-4 w-4" />}
                label="Cancel"
                value="Return to the device picker"
              />
              <InfoTile
                icon={<ShieldCheck className="h-4 w-4" />}
                label="Permission"
                value="Required before EQ save"
              />
              <InfoTile
                icon={<Usb className="h-4 w-4" />}
                label="Transport"
                value="USB / HID"
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                className="h-12 flex-1 rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                onClick={() => navigate("/connect-dac")}
              >
                Cancel
              </Button>
              <Button
                className="h-12 flex-1 rounded-2xl bg-violet-500 text-white hover:bg-violet-400"
                onClick={connect}
              >
                Connect
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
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
    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-slate-400">
        <span className="text-violet-200">{icon}</span>
        <span>{label}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-200">{value}</p>
    </div>
  );
}
