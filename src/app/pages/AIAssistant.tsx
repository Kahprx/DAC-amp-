import { useState, useRef, useEffect } from "react";
import { useUIStore } from "../store/uiStore";

const SUGGESTIONS = [
  "Optimize for HD660S", "Create gaming profile", "Reduce vocal harshness",
  "Bass boost for EDM", "Studio monitor calibration", "What is a parametric EQ?",
  "Best settings for TS01 DAC",
];

const RESPONSES: Record<string, string> = {
  "optimize for hd660s": "Based on the HD 660S frequency response, I recommend a gentle 2-3 dB boost around 2-4 kHz for presence, and a slight 1-2 dB cut at 500 Hz to reduce mid-bass bloom. The HD 660S has excellent treble extension, so leave the highs flat.",
  "create gaming profile": "For gaming, enhance footsteps by boosting 1-2 kHz by 3 dB, and increase spatial awareness with a 4-6 kHz shelf boost of 2 dB. Cut sub-bass below 40 Hz to reduce explosion rumble. Enable stereo widening for better directional cues.",
  "reduce vocal harshness": "Vocal harshness typically lives around 2-4 kHz. Apply a -3 dB cut with a wide Q (~1.0) centered at 3.2 kHz. You may also soften 6-8 kHz by -1.5 dB if sibilance is present. Use a high-shelf filter for a natural roll-off.",
  "bass boost for edm": "For EDM, add a +4 dB low-shelf at 80 Hz with Q 0.7, and a +2 dB peak at 40 Hz for sub-bass impact. Cut 300-500 Hz by -1.5 dB to clean up muddy mids. Boost 10 kHz by +1 dB for shimmer on cymbals.",
  "studio monitor calibration": "Studio calibration should aim for neutrality. Measure your monitors' frequency response and apply inverse EQ cuts (not boosts) where possible. Start with a flat profile and make surgical -2 dB cuts at problematic resonance peaks.",
  "what is a parametric eq": "A parametric EQ allows you to adjust specific frequency bands with three parameters: Frequency (which Hz), Gain (dB boost/cut), and Q (bandwidth width). Unlike graphic EQs, parametric EQ gives you precise control over the shape and position of each filter.",
  "best settings for ts01 dac": "The TS01 DAC benefits from a -1.5 dB cut at 150 Hz to tame the slight warmth in the lower mids, and a +1 dB shelf at 10 kHz for air. Keep the gain low (High Gain OFF) for best SINAD performance with sensitive IEMs.",
};

export default function AIAssistant() {
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput(""); setIsTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
    const key = text.toLowerCase();
    const response = Object.keys(RESPONSES).find((k) => key.includes(k));
    setMessages((prev) => [...prev, { role: "assistant", content: response ? RESPONSES[response] : "I can help you optimize your audio setup! Try asking about EQ settings, device recommendations, or audio terminology." }]);
    setIsTyping(false);
  };

  return (
    <div style={{ animation: "slideUp 0.35s ease-out", height: "calc(100vh - 180px)", display: "flex", flexDirection: "column" }}>
      <div style={{ marginBottom: 16, flexShrink: 0 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>AI Audio Assistant</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Intelligent audio optimization & recommendations</p>
      </div>

      <div style={{ display: "flex", gap: 16, flex: 1, minHeight: 0 }}>
        {/* Chat area */}
        <div className="card" style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div ref={chatRef} style={{
            flex: 1, overflow: "auto", padding: 16,
            display: "flex", flexDirection: "column", gap: 10,
          }}>
            {messages.length === 0 && (
              <div style={{ textAlign: "center", padding: "50px 20px", color: "var(--text-muted)" }}>
                <div style={{ fontSize: 48, marginBottom: 14 }}>🎧</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 4 }}>How can I help you?</div>
                <div style={{ fontSize: 13 }}>Ask me about EQ, devices, or audio tips</div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex", gap: 10,
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                animation: "slideUp 0.2s ease-out",
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                  background: msg.role === "user" ? "linear-gradient(135deg, #4F8CFF, #00D4FF)" : "linear-gradient(135deg, #FF9800, #F57C00)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600, color: "#fff",
                }}>
                  {msg.role === "user" ? "U" : "AI"}
                </div>
                <div style={{
                  maxWidth: "75%", padding: "10px 16px", borderRadius: 14,
                  background: msg.role === "user" ? "rgba(79,140,255,0.1)" : "var(--surface-elevated)",
                  border: `1px solid ${msg.role === "user" ? "rgba(79,140,255,0.15)" : "var(--border)"}`,
                  fontSize: 13, color: "#EDEDED", lineHeight: 1.65,
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: "linear-gradient(135deg, #FF9800, #F57C00)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600, color: "#fff",
                }}>AI</div>
                <div style={{
                  padding: "10px 16px", borderRadius: 14,
                  background: "var(--surface-elevated)",
                  border: "1px solid var(--border)", fontSize: 13, color: "var(--text-muted)",
                }}>
                  <span style={{ animation: "pulse-dot 1.4s infinite" }}>●</span>
                  <span style={{ animation: "pulse-dot 1.4s infinite 0.2s" }}>●</span>
                  <span style={{ animation: "pulse-dot 1.4s infinite 0.4s" }}>●</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ borderTop: "1px solid var(--border)", padding: 12, display: "flex", gap: 8 }}>
            <input value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
              placeholder="Ask about EQ, devices, audio tips..."
              className="input" style={{ flex: 1 }}
            />
            <button onClick={() => handleSend(input)} disabled={!input.trim() || isTyping}
              className="btn btn-primary" style={{ opacity: input.trim() && !isTyping ? 1 : 0.4 }}>
              Send
            </button>
          </div>
        </div>

        {/* Suggestions */}
        <div className="card" style={{ width: 260, padding: 16, flexShrink: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>
            Suggestions
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => handleSend(s)} className="btn btn-ghost" style={{
                padding: "8px 12px", fontSize: 12, textAlign: "left", justifyContent: "flex-start",
              }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
