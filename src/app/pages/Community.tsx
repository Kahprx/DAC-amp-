import { useState } from "react";
import { useUIStore } from "../store/uiStore";

const POSTS = [
  { id: "1", author: "AudioPhilePro", avatar: "A", title: "My HD660S EQ Settings", content: "After months of tuning, I've finally found the perfect EQ curve for the Sennheiser HD 660S. Try this profile!", likes: 24, comments: 8, time: "2h ago", tags: ["EQ", "Sennheiser"] },
  { id: "2", author: "BassLover", avatar: "B", title: "Best DAC under $200?", content: "Looking for recommendations. Currently considering the EPZ TS01 and Qudelix 5K. Any thoughts?", likes: 15, comments: 23, time: "4h ago", tags: ["Discussion", "DAC"] },
  { id: "3", author: "StudioMaster", avatar: "S", title: "Studio Monitor Calibration Guide", content: "Step-by-step guide on calibrating your studio monitors using DAC Studio's parametric EQ.", likes: 42, comments: 12, time: "6h ago", tags: ["Tutorial", "Studio"] },
  { id: "4", author: "WaveRider", avatar: "W", title: "Tidal vs Qobuz: Blind Test Results", content: "I conducted a blind test with 20 audiophiles. Here are the surprising results...", likes: 31, comments: 19, time: "8h ago", tags: ["Review", "Streaming"] },
];

export default function Community() {
  const setActiveView = useUIStore((s) => s.setActiveView);
  const [activeTab, setActiveTab] = useState("feed");

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Community</h1>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Connect with fellow audiophiles</p>
        </div>
        <button className="btn btn-primary">+ New Post</button>
      </div>

      {/* Tabs */}
      <div style={{
        display: "inline-flex", gap: 2, marginBottom: 16,
        background: "rgba(255,255,255,0.03)", borderRadius: 10,
        padding: 3, border: "1px solid rgba(255,255,255,0.04)",
      }}>
        {["feed", "popular", "following"].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            style={{
              padding: "7px 18px", borderRadius: 8, border: "none",
              fontSize: 12, fontWeight: activeTab === tab ? 600 : 400,
              cursor: "pointer", fontFamily: "inherit",
              background: activeTab === tab ? "rgba(79,140,255,0.12)" : "transparent",
              color: activeTab === tab ? "#4F8CFF" : "var(--text-muted)",
              textTransform: "capitalize", transition: "all 0.15s",
            }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {POSTS.map((post, idx) => (
          <div key={post.id} className="card animate-slideUp" style={{ padding: 18, animationDelay: `${0.05 * idx}s` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "linear-gradient(135deg, #4F8CFF, #00D4FF)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 600, color: "#fff", flexShrink: 0,
              }}>
                {post.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#EDEDED" }}>{post.author}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{post.time}</div>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {post.tags.map((tag) => (
                  <span key={tag} className="badge" style={{
                    background: "rgba(79,140,255,0.08)", color: "#4F8CFF", fontSize: 9,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h3 style={{ fontSize: 15, fontWeight: 600, color: "#EDEDED", margin: "0 0 6px" }}>{post.title}</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "0 0 12px", lineHeight: 1.6 }}>{post.content}</p>

            <div style={{
              display: "flex", gap: 12, fontSize: 12, color: "var(--text-muted)",
              borderTop: "1px solid var(--border)", paddingTop: 10,
            }}>
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: "3px 8px", gap: 4 }}>
                ♡ {post.likes}
              </button>
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: "3px 8px", gap: 4 }}>
                💬 {post.comments}
              </button>
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: "3px 8px" }}>Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
