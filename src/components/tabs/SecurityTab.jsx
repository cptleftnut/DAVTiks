const SECURITY_ITEMS = [
  { area: "API Keys", status: "secured", desc: "All API keys stored in environment variables, never committed to source", icon: "\u{1F512}" },
  { area: "OAuth2 Flow", status: "secured", desc: "Google Drive access via service account with scoped credentials", icon: "\u{1F511}" },
  { area: "Docker Isolation", status: "secured", desc: "Containerized services with minimal base images and no root access", icon: "\u{1F4E6}" },
  { area: "Rate Limiting", status: "active", desc: "API rate limits enforced on all external service calls", icon: "\u26A1" },
  { area: "Input Validation", status: "active", desc: "Pydantic schemas validate all API inputs and pipeline data", icon: "\u2714" },
  { area: "CORS Policy", status: "configured", desc: "Strict origin whitelist for dashboard API access", icon: "\u{1F310}" },
  { area: "Secrets Rotation", status: "planned", desc: "Automated key rotation for API credentials on 90-day cycle", icon: "\u{1F504}" },
  { area: "Audit Logging", status: "planned", desc: "Comprehensive logging of all pipeline actions and API calls", icon: "\u{1F4DD}" },
];

export default function SecurityTab() {
  const statusColor = (s) => {
    if (s === "secured") return "tag-green";
    if (s === "active" || s === "configured") return "tag-blue";
    return "tag-orange";
  };

  return (
    <>
      <div className="section">
        <div className="section-title">Security Posture</div>
        <div className="metric-row" style={{ marginBottom: 16 }}>
          <div className="metric">
            <div className="metric-value">{SECURITY_ITEMS.filter(s => s.status === "secured").length}</div>
            <div className="metric-label">Secured</div>
          </div>
          <div className="metric">
            <div className="metric-value">{SECURITY_ITEMS.filter(s => s.status === "active" || s.status === "configured").length}</div>
            <div className="metric-label">Active Controls</div>
          </div>
          <div className="metric">
            <div className="metric-value">{SECURITY_ITEMS.filter(s => s.status === "planned").length}</div>
            <div className="metric-label">Planned</div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Controls Matrix</div>
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Control</th>
              <th>Status</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {SECURITY_ITEMS.map(item => (
              <tr key={item.area}>
                <td style={{ fontSize: 16 }}>{item.icon}</td>
                <td style={{ color: "#ddd", fontWeight: 600 }}>{item.area}</td>
                <td><span className={`tag ${statusColor(item.status)}`}>{item.status}</span></td>
                <td>{item.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section">
        <div className="section-title">Environment Variables</div>
        <div className="code-block">
          <span className="comment"># Required secrets (never commit these)</span>{"\n"}
          <span className="key">OPENAI_API_KEY</span>=<span className="str">sk-...</span>{"\n"}
          <span className="key">ELEVENLABS_API_KEY</span>=<span className="str">el-...</span>{"\n"}
          <span className="key">GOOGLE_CREDENTIALS_JSON</span>=<span className="str">{"{ ... }"}</span>{"\n"}
          <span className="key">REDDIT_CLIENT_ID</span>=<span className="str">...</span>{"\n"}
          <span className="key">REDDIT_CLIENT_SECRET</span>=<span className="str">...</span>{"\n"}
          <span className="key">TWITTER_BEARER_TOKEN</span>=<span className="str">...</span>
        </div>
      </div>
    </>
  );
}
