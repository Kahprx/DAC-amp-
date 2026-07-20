import { useSettingsStore } from "../store/settingsStore";

export default function Settings() {
  const settings = useSettingsStore();

  const SECTIONS = [
    {
      title: "Audio Output", icon: "🔊",
      items: [
        { label: "Output Mode", control: "select", value: settings.outputMode, options: ["usb", "bluetooth", "spdif", "analog"], action: settings.setOutputMode },
        { label: "Gain Mode", control: "select", value: settings.gainMode, options: ["low", "high"], action: settings.setGainMode },
        { label: "Filter Preset", control: "select", value: settings.filterPreset, options: ["fast", "slow", "phase"], action: settings.setFilterPreset },
      ],
    },
    {
      title: "Hardware", icon: "⚙️",
      items: [
        { label: "Sample Rate", control: "select", value: settings.sampleRate, options: [44100, 48000, 96000, 192000], action: settings.setSampleRate },
        { label: "Bit Depth", control: "select", value: settings.bitDepth, options: [16, 24, 32], action: settings.setBitDepth },
        { label: "Buffer Size", control: "select", value: settings.bufferSize, options: [128, 256, 512, 1024], action: settings.setBufferSize },
      ],
    },
    {
      title: "Interface", icon: "🎨",
      items: [
        { label: "Visualization", control: "toggle", value: settings.ui.visualizationEnabled, action: () => settings.setVisualizationEnabled(!settings.ui.visualizationEnabled) },
        { label: "Cloud Sync", control: "toggle", value: settings.cloudSync, action: () => settings.setCloudSync(!settings.cloudSync) },
      ],
    },
    {
      title: "Notifications", icon: "🔔",
      items: [
        { label: "Firmware Updates", control: "toggle", value: settings.notifications.firmwareUpdates, action: () => settings.setNotificationPref("firmwareUpdates", !settings.notifications.firmwareUpdates) },
        { label: "Device Events", control: "toggle", value: settings.notifications.deviceEvents, action: () => settings.setNotificationPref("deviceEvents", !settings.notifications.deviceEvents) },
        { label: "Marketplace Offers", control: "toggle", value: settings.notifications.marketplaceOffers, action: () => settings.setNotificationPref("marketplaceOffers", !settings.notifications.marketplaceOffers) },
        { label: "Community Activity", control: "toggle", value: settings.notifications.communityActivity, action: () => settings.setNotificationPref("communityActivity", !settings.notifications.communityActivity) },
      ],
    },
  ];

  return (
    <div style={{ animation: "slideUp 0.35s ease-out" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#EDEDED", margin: "0 0 6px", letterSpacing: "-0.3px" }}>Settings</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>Configure your audio experience</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 12 }}>
        {SECTIONS.map((section) => (
          <div key={section.title} className="card" style={{ padding: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 16 }}>{section.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{section.title}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {section.items.map((item, i) => (
                <div key={item.label} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 0", borderTop: i > 0 ? "1px solid var(--border)" : "none",
                }}>
                  <span style={{ fontSize: 13, color: "#EDEDED" }}>{item.label}</span>
                  {item.control === "toggle" ? (
                    <button onClick={item.action}
                      className={`toggle ${item.value ? "toggle-on" : "toggle-off"}`}>
                      <div className="toggle-knob" style={{ left: item.value ? 20 : 2 }} />
                    </button>
                  ) : (
                    <select value={String(item.value)}
                      onChange={(e) => item.action(e.target.value)} className="select">
                      {(item.options as Array<string | number>).map((opt) => (
                        <option key={String(opt)} value={String(opt)}>
                          {opt}{typeof opt === "number" && opt >= 1000 ? " Hz" : ""}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
