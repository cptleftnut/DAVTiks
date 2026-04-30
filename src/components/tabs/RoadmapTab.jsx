const PHASES = [
  {
    phase: "Phase 1",
    title: "Foundation",
    status: "complete",
    timeline: "Q1 2026",
    items: [
      { task: "Core pipeline architecture", done: true },
      { task: "Scout service (Reddit + Twitter)", done: true },
      { task: "GPT-4 script generation", done: true },
      { task: "ElevenLabs voice integration", done: true },
      { task: "MoviePy video rendering", done: true },
      { task: "Google Drive upload", done: true },
    ],
  },
  {
    phase: "Phase 2",
    title: "Web + Mobile",
    status: "active",
    timeline: "Q2 2026",
    items: [
      { task: "React dashboard with real-time WebSocket", done: true },
      { task: "Web deployment (Docker / Vercel)", done: true },
      { task: "Android APK via Capacitor", done: true },
      { task: "Push notification integration", done: false },
      { task: "Offline mode for mobile", done: false },
    ],
  },
  {
    phase: "Phase 3",
    title: "Scale + Optimize",
    status: "planned",
    timeline: "Q3 2026",
    items: [
      { task: "Multi-platform distribution (YouTube, IG)", done: false },
      { task: "Content A/B testing analytics", done: false },
      { task: "Auto-scheduling engine", done: false },
      { task: "Custom voice model training", done: false },
      { task: "GPU-accelerated rendering", done: false },
    ],
  },
  {
    phase: "Phase 4",
    title: "Monetization",
    status: "planned",
    timeline: "Q4 2026",
    items: [
      { task: "Revenue tracking per video", done: false },
      { task: "Sponsorship integration layer", done: false },
      { task: "Multi-channel portfolio management", done: false },
      { task: "Real-time PnL dashboard", done: false },
    ],
  },
];

export default function RoadmapTab() {
  const statusTag = (s) => {
    if (s === "complete") return "tag-green";
    if (s === "active") return "tag-blue";
    return "tag-orange";
  };

  return (
    <>
      <div className="section">
        <div className="section-title">Product Roadmap</div>
        <div className="step-flow">
          {PHASES.map(p => (
            <div className="step" key={p.phase}>
              <div className="step-num">{p.phase.replace("Phase ", "")}</div>
              <div className="step-label">{p.title}</div>
              <div className="step-desc">{p.timeline}</div>
            </div>
          ))}
        </div>
      </div>

      {PHASES.map(p => (
        <div className="section" key={p.phase}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="section-title" style={{ margin: 0 }}>
              {p.phase}: {p.title}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#555" }}>{p.timeline}</span>
              <span className={`tag ${statusTag(p.status)}`}>{p.status}</span>
            </div>
          </div>
          <div className="progress-bar" style={{ marginBottom: 16 }}>
            <div
              className="progress-fill"
              style={{ width: `${(p.items.filter(i => i.done).length / p.items.length) * 100}%` }}
            />
          </div>
          {p.items.map(item => (
            <div className="checklist-item" key={item.task}>
              <div className={`check-icon ${item.done ? "check-done" : "check-pending"}`}>
                {item.done ? "\u2713" : "\u00B7"}
              </div>
              <span style={{ color: item.done ? "#aaa" : "#555" }}>{item.task}</span>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
