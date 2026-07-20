import { useProfileStore, type AudioProfile } from "../../store/profileStore";
import { useUIStore } from "../../store/uiStore";

const TYPE_COLORS: Record<string, string> = {
  music: "#4F8CFF", gaming: "#FF5252", movie: "#FF9800", vocal: "#00C853",
  studio: "#9C27B0", bass: "#2196F3", classical: "#795548", custom: "#607D8B",
};

export default function ProfileList() {
  const profiles = useProfileStore((s) => s.profiles);
  const activeProfileId = useProfileStore((s) => s.activeProfileId);
  const setActiveProfile = useProfileStore((s) => s.setActiveProfile);
  const deleteProfile = useProfileStore((s) => s.deleteProfile);
  const duplicateProfile = useProfileStore((s) => s.duplicateProfile);
  const setActiveView = useUIStore((s) => s.setActiveView);

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Audio Profiles</h1>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>{profiles.length} profiles · Click to activate</p>
        </div>
        <button onClick={() => setActiveView("eq")} className="btn btn-primary">
          + New Profile
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
        {profiles.map((profile: AudioProfile, idx: number) => {
          const isActive = profile.id === activeProfileId;
          const color = TYPE_COLORS[profile.type] || "#607D8B";
          return (
            <div key={profile.id} className="card animate-slideUp" style={{
              padding: 0, overflow: "hidden", cursor: "pointer",
              borderColor: isActive ? `${color}40` : undefined,
              animationDelay: `${0.05 * idx}s`,
              transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.borderColor = "var(--border)"; }}
              onClick={() => !isActive && setActiveProfile(profile.id)}
            >
              {/* Accent bar */}
              <div style={{ height: 3, background: `linear-gradient(90deg, ${color}, ${color}88)` }} />

              <div style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 16, fontWeight: 600, color: "#EDEDED" }}>{profile.name}</span>
                      {isActive && <span className="badge" style={{ background: `${color}20`, color, fontSize: 9 }}>● Active</span>}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{profile.description}</div>
                  </div>
                  <div className="badge" style={{ background: `${color}15`, color, fontSize: 10, textTransform: "capitalize", marginLeft: 8 }}>
                    {profile.type}
                  </div>
                </div>

                {/* Mini EQ */}
                <div style={{ display: "flex", alignItems: "flex-end", height: 32, gap: 2, marginBottom: 12 }}>
                  {profile.eqBands.map((band, i) => (
                    <div key={i} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}>
                      <div className="eq-bar" style={{
                        width: "100%",
                        height: `${Math.max(Math.abs(band.gain) * 8, 2)}px`,
                        maxHeight: "100%",
                        background: band.gain > 0 ? `linear-gradient(to top, ${color}, ${color}88)` : `linear-gradient(to top, #FF5252, #FF525288)`,
                        opacity: isActive ? 0.8 : 0.4,
                      }} />
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 4, borderTop: "1px solid var(--border)", paddingTop: 10 }}>
                  <button onClick={(e) => { e.stopPropagation(); duplicateProfile(profile.id); }}
                    className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }}>Duplicate</button>
                  <button onClick={(e) => { e.stopPropagation(); setActiveView("eq"); }}
                    className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 10px", color: "#4F8CFF" }}>Edit EQ</button>
                  {profile.type === "custom" && (
                    <button onClick={(e) => { e.stopPropagation(); deleteProfile(profile.id); }}
                      className="btn btn-ghost" style={{ fontSize: 11, padding: "4px 10px", color: "#FF5252", marginLeft: "auto" }}>Delete</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
