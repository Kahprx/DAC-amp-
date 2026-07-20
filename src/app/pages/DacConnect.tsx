import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Loader, Check, X,
  Sparkles, Shield, Radio,
} from "lucide-react";
import { useMvpFlow } from "../state/mvpFlow";
import { setDevice } from "../utils/deviceStore";
import { clearEqCache } from "../utils/walkplayHid";

const SVG_STYLES = `
@keyframes cableIn {
  0%, 10% { transform: translateX(-90px); opacity: 0; }
  18% { opacity: 1; }
  25%, 72% { transform: translateX(0); opacity: 1; }
  82%, 100% { transform: translateX(-90px); opacity: 0; }
}
@keyframes ledOn {
  0%, 24% { opacity: 0.15; }
  32%, 72% { opacity: 1; }
  82%, 100% { opacity: 0.15; }
}
@keyframes wave1 {
  0%, 30% { opacity: 0; transform: scale(0.6); }
  42% { opacity: 0.5; }
  65% { opacity: 0.1; transform: scale(1.25); }
  80%, 100% { opacity: 0; transform: scale(1.35); }
}
@keyframes wave2 {
  0%, 38% { opacity: 0; transform: scale(0.6); }
  50% { opacity: 0.35; }
  70% { opacity: 0.08; transform: scale(1.2); }
  85%, 100% { opacity: 0; transform: scale(1.3); }
}
@keyframes badgeUp {
  0%, 54% { opacity: 0; transform: translateY(6px); }
  64%, 82% { opacity: 1; transform: translateY(0); }
  90%, 100% { opacity: 0; transform: translateY(-4px); }
}
@keyframes knobTurn {
  0%, 24% { transform: rotate(0deg); }
  32%, 72% { transform: rotate(18deg); }
  82%, 100% { transform: rotate(0deg); }
}
.cbl { animation: cableIn 8s cubic-bezier(0.4,0,0.2,1) infinite; }
.led { animation: ledOn 8s ease-in-out infinite; }
.w1 { animation: wave1 8s ease-in-out infinite; transform-origin:160px 190px; transform-box:fill-box; }
.w2 { animation: wave2 8s ease-in-out infinite; transform-origin:160px 190px; transform-box:fill-box; }
.bdg { animation: badgeUp 8s ease-in-out infinite; }
.knb { animation: knobTurn 8s ease-in-out infinite; transform-origin:238px 165px; transform-box:fill-box; }
`;

export default function DacConnect() {
  const navigate = useNavigate();
  const { connectDac, connected, connectedDeviceName } = useMvpFlow();
  const [pairing, setPairing] = useState(false);
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleConnectClick() {
    setPairing(true);
    setStatus("idle");
    clearEqCache();
    const browser = navigator as any;
    let dev: any = null;
    if (browser.usb?.getDevices) {
      try { const arr = await browser.usb.getDevices(); if (arr.length > 0) dev = arr[0]; } catch {}
    }
    if (!dev && browser.usb?.requestDevice) {
      try { dev = await browser.usb.requestDevice({ filters: [{ classCode: 0x01 }] }); } catch {}
    }
    if (dev) {
      setDevice(dev);
      connectDac(undefined, dev.productName || "Audio Device");
      setPairing(false);
      setStatus("done");
      setTimeout(() => navigate("/dashboard"), 600);
    } else {
      setPairing(false);
      setStatus("error");
      setErrorMsg("No device selected. Make sure your DAC is plugged in via USB and appears in the browser popup.");
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col overflow-x-hidden" style={{ backgroundColor: "#0F172A" }}>
      <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at top left,rgba(99,102,241,0.06),transparent 50%),radial-gradient(ellipse at bottom right,rgba(139,92,246,0.04),transparent 50%)" }} />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-6 flex-1 flex flex-col">

        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-sm mb-6">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(59,130,246,0.08),transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(139,92,246,0.04),transparent_50%)] pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row items-center gap-6 px-8 py-8 lg:py-10 lg:px-10">
            <div className="flex-1 min-w-0 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-[11px] font-medium tracking-wide mb-5">
                <Shield className="h-3.5 w-3.5" />
                Audio Output Devices Only
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                Connect Your
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Audio Device
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
                Pair your DAC or headphone amp via USB to unlock the full 10-band EQ.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {pairing ? (
                  <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-sm text-white/60">
                    <Loader className="h-4 w-4 animate-spin" />
                    Opening browser pairing dialog...
                  </div>
                ) : status === "done" ? (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
                    <Check className="h-4 w-4" />
                    Paired successfully!
                  </div>
                ) : (
                  <button
                    onClick={handleConnectClick}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/25 active:scale-[0.97]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Connect Device
                  </button>
                )}
              </div>

              {!connected && !pairing && status !== "done" && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 px-4 py-3 max-w-xl">
                  <span className="mt-0.5 h-4 w-4 shrink-0 text-amber-400 text-sm">ⓘ</span>
                  <p className="text-sm text-amber-300">No device selected. Make sure your DAC is plugged in via USB and appears in the browser popup.</p>
                </div>
              )}

              {status === "error" && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 px-4 py-3 max-w-xl">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <p className="text-sm text-rose-300">{errorMsg}</p>
                </div>
              )}
            </div>

            <div className="relative w-64 h-64 lg:w-72 lg:h-72 shrink-0 z-10">
              <div className="absolute inset-0 rounded-full bg-blue-500/[0.04] blur-3xl" />
              <svg viewBox="0 0 320 320" fill="none" className="relative w-full h-full">
                <defs>
                  <linearGradient id="dacBodyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                  <linearGradient id="dacHighlight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
                  </linearGradient>
                  <radialGradient id="ledGlowGrad" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#93C5FD" />
                    <stop offset="40%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </radialGradient>
                  <filter id="shadowF">
                    <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="rgba(0,0,0,0.5)" />
                  </filter>
                  <filter id="glowF">
                    <feGaussianBlur stdDeviation="3" result="b" />
                    <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                  <style>{SVG_STYLES}</style>
                </defs>
                <g className="w1">
                  <path d="M160 170 q-30-40-80-30" stroke="rgba(96,165,250,0.35)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <path d="M160 170 q30-40 80-30" stroke="rgba(96,165,250,0.35)" strokeWidth="2" fill="none" strokeLinecap="round" />
                </g>
                <g className="w2">
                  <path d="M160 170 q-40-50-100-35" stroke="rgba(139,92,246,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M160 170 q40-50 100-35" stroke="rgba(139,92,246,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </g>
                <g className="cbl">
                  <path d="M0 164 q25-3 48 0" stroke="#475569" strokeWidth="3.5" fill="none" />
                  <rect x="44" y="159" width="16" height="10" rx="2" fill="#94A3B8" />
                  <rect x="60" y="161" width="5" height="6" rx="1" fill="#F59E0B" />
                  <rect x="56" y="161" width="4" height="6" rx="0.5" fill="#1E293B" />
                </g>
                <rect x="58" y="120" width="204" height="90" rx="20" fill="url(#dacBodyGrad)" stroke="rgba(255,255,255,0.06)" filter="url(#shadowF)" />
                <rect x="58" y="120" width="204" height="90" rx="20" fill="url(#dacHighlight)" />
                <rect x="50" y="159" width="12" height="12" rx="3" fill="#0F172A" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <circle cx="160" cy="130" r="8" fill="url(#ledGlowGrad)" className="led" filter="url(#glowF)" />
                <circle cx="160" cy="130" r="3" fill="#93C5FD" className="led" />
                <text x="172" y="133" fill="#3B82F6" fontSize="8" fontFamily="system-ui,sans-serif" letterSpacing="1.5" fontWeight="600">LINK</text>
                <g className="knb">
                  <circle cx="238" cy="165" r="17" fill="#1E293B" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <circle cx="238" cy="165" r="12" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="238" y1="152" x2="238" y2="161" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="238" cy="152" r="1.5" fill="rgba(255,255,255,0.1)" />
                  <circle cx="247" cy="165" r="1.5" fill="rgba(255,255,255,0.1)" />
                  <circle cx="238" cy="178" r="1.5" fill="rgba(255,255,255,0.1)" />
                  <circle cx="229" cy="165" r="1.5" fill="rgba(255,255,255,0.1)" />
                </g>
                <text x="160" y="179" textAnchor="middle" fill="rgba(255,255,255,0.1)" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="700" letterSpacing="3.5">DAC</text>
                <g className="bdg">
                  <rect x="240" y="114" width="62" height="22" rx="11" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.25)" strokeWidth="1" />
                  <text x="247" y="129" fill="#34D399" fontSize="10" fontFamily="system-ui,sans-serif" fontWeight="600">{">"} Connected</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {connected && connectedDeviceName && (
          <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.04] to-emerald-500/[0.01] backdrop-blur-sm p-6 lg:p-8 mb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 border border-emerald-500/20">
                <Radio className="h-7 w-7 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-400/60 mb-1">Connected DAC</p>
                <h2 className="text-xl font-semibold text-white">{connectedDeviceName}</h2>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-emerald-400">Live</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/30">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
            Connected via WebUSB
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-400/60" />
            Audio class filter active
          </span>
        </div>
      </div>
    </div>
  );
}
