const MODULES = [
  {
    name: "Scout Service",
    status: "active",
    desc: "Mines Reddit and Twitter for viral velocity signals. Scores trends by engagement rate, growth velocity, and sentiment polarity.",
    tech: ["Python", "PRAW", "Tweepy"],
    files: ["backend/services/scout_service.py"],
  },
  {
    name: "AI Script Engine",
    status: "active",
    desc: "GPT-4 powered content generation with A/B hook testing. Generates scripts optimized for 60-90s vertical video format.",
    tech: ["OpenAI", "GPT-4", "Prompt Eng"],
    files: ["backend/services/ai_service.py"],
  },
  {
    name: "Voice Synthesizer",
    status: "active",
    desc: "ElevenLabs integration with custom 'News Daddy' voice clone. Handles chunked synthesis for long-form narration.",
    tech: ["ElevenLabs", "Audio API"],
    files: ["backend/services/voice_service.py"],
  },
  {
    name: "Video Renderer",
    status: "active",
    desc: "MoviePy + FFmpeg compositing pipeline. Generates subtitled, timed video with background footage and transitions.",
    tech: ["MoviePy", "FFmpeg", "ImageMagick"],
    files: ["backend/services/video_engine.py"],
  },
  {
    name: "Distribution Manager",
    status: "active",
    desc: "Uploads rendered content to Google Drive and triggers social platform distribution via API connectors.",
    tech: ["Google Drive API", "OAuth2"],
    files: ["backend/services/upload_service.py"],
  },
  {
    name: "Pipeline Orchestrator",
    status: "active",
    desc: "Central state machine managing the full lifecycle. Coordinates trigger cycles and handles fault recovery.",
    tech: ["FastAPI", "AsyncIO"],
    files: ["backend/main.py", "backend/core/state.py"],
  },
  {
    name: "Broadcast Manager",
    status: "active",
    desc: "WebSocket server for real-time dashboard telemetry. Pushes pipeline state, logs, and hedge metrics to connected clients.",
    tech: ["WebSocket", "FastAPI"],
    files: ["backend/api/websocket.py"],
  },
  {
    name: "Hedge Analytics",
    status: "beta",
    desc: "Financial simulation layer tracking PnL, RPM, AUM, and viral velocity metrics across content portfolio.",
    tech: ["NumPy", "Analytics"],
    files: ["backend/services/analytics.py"],
  },
];

export default function ModulesTab() {
  return (
    <>
      <div className="section">
        <div className="section-title">Core Modules</div>
        <div className="metric-row" style={{ marginBottom: 20 }}>
          <div className="metric">
            <div className="metric-value">{MODULES.length}</div>
            <div className="metric-label">Total Modules</div>
          </div>
          <div className="metric">
            <div className="metric-value">{MODULES.filter(m => m.status === "active").length}</div>
            <div className="metric-label">Active</div>
          </div>
          <div className="metric">
            <div className="metric-value">{MODULES.filter(m => m.status === "beta").length}</div>
            <div className="metric-label">Beta</div>
          </div>
        </div>
      </div>

      {MODULES.map((mod) => (
        <div className="section" key={mod.name}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="section-title" style={{ margin: 0 }}>{mod.name}</div>
            <span className={`tag ${mod.status === "active" ? "tag-green" : "tag-orange"}`}>
              {mod.status}
            </span>
          </div>
          <p style={{ fontSize: 12, color: "#888", lineHeight: 1.6, marginBottom: 12 }}>{mod.desc}</p>
          <div style={{ display: "flex", gap: 24, fontSize: 11 }}>
            <div>
              <span style={{ color: "#555" }}>Stack: </span>
              {mod.tech.map(t => (
                <span className="tag tag-blue" key={t}>{t}</span>
              ))}
            </div>
            <div style={{ color: "#444" }}>
              {mod.files.map(f => (
                <code key={f} style={{ marginRight: 8 }}>{f}</code>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
