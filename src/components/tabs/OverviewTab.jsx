export default function OverviewTab() {
  return (
    <>
      <div className="section">
        <div className="section-title">System Overview</div>
        <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, marginBottom: 20 }}>
          The TikTok Autonomous Engine is a fully automated content pipeline that scouts viral
          trends, generates AI-scripted video content, renders production-ready MP4s, and
          distributes them across social platforms — all without human intervention.
        </p>
        <div className="metric-row">
          <div className="metric">
            <div className="metric-value">24/7</div>
            <div className="metric-label">Autonomous Operation</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;4min</div>
            <div className="metric-label">Trend to Video</div>
          </div>
          <div className="metric">
            <div className="metric-value">8</div>
            <div className="metric-label">Core Modules</div>
          </div>
          <div className="metric">
            <div className="metric-value">v1.0</div>
            <div className="metric-label">Current Release</div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Pipeline Architecture</div>
        <div className="step-flow">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-label">Scout</div>
            <div className="step-desc">Reddit + Twitter trend mining</div>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <div className="step-label">Script</div>
            <div className="step-desc">GPT-4 content generation</div>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <div className="step-label">Narrate</div>
            <div className="step-desc">ElevenLabs voice synthesis</div>
          </div>
          <div className="step">
            <div className="step-num">04</div>
            <div className="step-label">Render</div>
            <div className="step-desc">MoviePy + FFmpeg compositing</div>
          </div>
          <div className="step">
            <div className="step-num">05</div>
            <div className="step-label">Deploy</div>
            <div className="step-desc">Upload + distribute</div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="section">
          <div className="section-title">Deployment Targets</div>
          <div className="list-item">
            <div className="list-icon">{"\u2601"}</div>
            <div className="list-content">
              <div className="list-title">Web Dashboard</div>
              <div className="list-desc">React + Vite SPA deployed via Docker / Vercel / Netlify</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2B23"}</div>
            <div className="list-content">
              <div className="list-title">Android APK</div>
              <div className="list-desc">Capacitor-wrapped native build for monitoring on mobile</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2699"}</div>
            <div className="list-content">
              <div className="list-title">Backend API</div>
              <div className="list-desc">FastAPI service on Docker / AWS ECS / Railway</div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-title">Key Integrations</div>
          <div className="badge-row">
            <span className="tag tag-green">OpenAI GPT-4</span>
            <span className="tag tag-blue">ElevenLabs</span>
            <span className="tag tag-purple">Google Drive</span>
            <span className="tag tag-orange">Reddit API</span>
            <span className="tag tag-red">Twitter/X API</span>
            <span className="tag tag-blue">MoviePy</span>
            <span className="tag tag-green">FFmpeg</span>
            <span className="tag tag-purple">Docker</span>
            <span className="tag tag-orange">WebSocket</span>
          </div>
        </div>
      </div>
    </>
  );
}
