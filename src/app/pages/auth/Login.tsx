import { useState, useEffect } from "react";
import { useAuthStore } from "../../store/authStore";
import { useUIStore } from "../../store/uiStore";

export default function Login() {
  const { login, loginWithGoogle, loginWithApple, isLoading } = useAuthStore();
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [email, setEmail] = useState("demo@dacstudio.app");
  const [password, setPassword] = useState("demo123");
  const [show, setShow] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShow(true), 50); return () => clearTimeout(t); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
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
        {/* Brand */}
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 16,
            background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 20,
            boxShadow: "0 8px 40px rgba(79,140,255,0.3)",
            animation: "pulseScale 3s ease-in-out infinite",
          }}>D</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.5px" }}>Welcome back</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>Sign in to your DAC Studio control suite</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16, padding: 28,
          }}>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="input" placeholder="you@example.com" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="input" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={isLoading}
              className="btn btn-primary"
              style={{ width: "100%", padding: "12px", fontSize: 14, opacity: isLoading ? 0.6 : 1 }}>
              {isLoading ? "Signing in..." : "Sign In"}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18 }}>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              <span style={{ fontSize: 12, color: "var(--text-muted)", flexShrink: 0 }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button type="button" onClick={loginWithGoogle} disabled={isLoading}
                className="btn btn-ghost" style={{ flex: 1, padding: "10px", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button type="button" onClick={loginWithApple} disabled={isLoading}
                className="btn btn-ghost" style={{ flex: 1, padding: "10px", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#fff" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                Apple
              </button>
            </div>
          </div>
        </form>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 20, padding: "0 4px" }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>
            Don't have an account?{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveView("auth"); }}
              style={{ color: "#4F8CFF", textDecoration: "none", fontWeight: 500 }}>Register</a>
          </p>
          <a href="#" style={{ color: "var(--text-muted)", fontSize: 13, textDecoration: "none" }}>Forgot?</a>
        </div>
      </div>
    </div>
  );
}
