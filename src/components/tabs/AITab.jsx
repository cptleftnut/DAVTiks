export default function AITab() {
  return (
    <>
      <div className="section">
        <div className="section-title">AI Engine Architecture</div>
        <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, marginBottom: 16 }}>
          Multi-model AI pipeline leveraging GPT-4 for script generation, ElevenLabs for voice
          synthesis, and custom scoring algorithms for content optimization.
        </p>
        <div className="metric-row">
          <div className="metric">
            <div className="metric-value">GPT-4</div>
            <div className="metric-label">Script Model</div>
          </div>
          <div className="metric">
            <div className="metric-value">v2</div>
            <div className="metric-label">ElevenLabs API</div>
          </div>
          <div className="metric">
            <div className="metric-value">A/B</div>
            <div className="metric-label">Hook Testing</div>
          </div>
          <div className="metric">
            <div className="metric-value">0.7</div>
            <div className="metric-label">Temperature</div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="section">
          <div className="section-title">Prompt Pipeline</div>
          <div className="list-item">
            <div className="list-icon">{"\u2460"}</div>
            <div className="list-content">
              <div className="list-title">Trend Context Injection</div>
              <div className="list-desc">Scouted trends are formatted into structured prompts with metadata</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2461"}</div>
            <div className="list-content">
              <div className="list-title">A/B Hook Generation</div>
              <div className="list-desc">Two competing hooks generated per script for retention optimization</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2462"}</div>
            <div className="list-content">
              <div className="list-title">Script Assembly</div>
              <div className="list-desc">60-90s vertical format with timed subtitle segments</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2463"}</div>
            <div className="list-content">
              <div className="list-title">Voice Synthesis</div>
              <div className="list-desc">ElevenLabs &quot;News Daddy&quot; clone with chunked narration</div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-title">Model Configuration</div>
          <div className="code-block">
            <span className="comment"># AI Engine Config</span>{"\n"}
            <span className="key">model</span>: <span className="val">gpt-4-turbo</span>{"\n"}
            <span className="key">temperature</span>: <span className="val">0.7</span>{"\n"}
            <span className="key">max_tokens</span>: <span className="val">2048</span>{"\n"}
            <span className="key">voice_id</span>: <span className="str">news_daddy_v2</span>{"\n"}
            <span className="key">voice_stability</span>: <span className="val">0.71</span>{"\n"}
            <span className="key">voice_similarity</span>: <span className="val">0.85</span>{"\n"}
            <span className="key">hook_variants</span>: <span className="val">2</span>{"\n"}
            <span className="key">script_format</span>: <span className="str">vertical_60s</span>{"\n"}
            <span className="key">subtitle_style</span>: <span className="str">word_highlight</span>
          </div>
        </div>
      </div>
    </>
  );
}
