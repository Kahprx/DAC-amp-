import { useState, useEffect } from "react";
import { useAuthStore } from "../../store/authStore";
import { useUIStore } from "../../store/uiStore";

export default function Register() {
  const { register, isLoading } = useAuthStore();
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShow(true), 50); return () => clearTimeout(t); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(name, email, password);
    setActiveView("dashboard");
  };

  if (!show) return <div style={{ minHeight: "100vh", background: "#0A0A0A" }} />;

  return (
    <div style={{
      minHeight: "100vh", background: "#0A0A0A",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24,
      backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(79,140,255,0.06) 0%, transparent 60%)",
    }}>
      <div style={{ width: 400, maxWidth: "100%", animation: "slideUp 0.5s ease-out" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 16,
            background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 20,
            boxShadow: "0 8px 40px rgba(79,140,255,0.3)",
          }}>D</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.5px" }}>Create account</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>Join the DAC Studio community</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{
            background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 28,
          }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input" required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input" required />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters" className="input" required minLength={8} />
            </div>
            <button type="submit" disabled={isLoading}
              className="btn btn-primary"
              style={{ width: "100%", padding: "12px", fontSize: 14, opacity: isLoading ? 0.6 : 1 }}>
              {isLoading ? "Creating account..." : "Create Account"}
            </button>
          </div>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-muted)", marginTop: 20 }}>
          Already have an account?{" "}
          <a href="#" onClick={(e) => { e.preventDefault(); setActiveView("login"); }}
            style={{ color: "#4F8CFF", textDecoration: "none", fontWeight: 500 }}>Sign in</a>
        </p>
      </div>
    </div>
  );
}
