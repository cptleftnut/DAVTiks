const STACK = [
  { layer: "Frontend", items: [
    { name: "React 19", role: "UI Framework", tag: "tag-blue" },
    { name: "Vite 8", role: "Build Tool", tag: "tag-purple" },
    { name: "WebSocket", role: "Real-time Data", tag: "tag-green" },
  ]},
  { layer: "Backend", items: [
    { name: "Python 3.11+", role: "Runtime", tag: "tag-blue" },
    { name: "FastAPI", role: "API Framework", tag: "tag-green" },
    { name: "Uvicorn", role: "ASGI Server", tag: "tag-purple" },
  ]},
  { layer: "AI / ML", items: [
    { name: "OpenAI GPT-4", role: "Script Generation", tag: "tag-orange" },
    { name: "ElevenLabs", role: "Voice Synthesis", tag: "tag-blue" },
    { name: "Custom Scoring", role: "Content Ranking", tag: "tag-purple" },
  ]},
  { layer: "Media", items: [
    { name: "MoviePy", role: "Video Compositing", tag: "tag-green" },
    { name: "FFmpeg", role: "Encoding / Muxing", tag: "tag-red" },
    { name: "ImageMagick", role: "Subtitle Rendering", tag: "tag-orange" },
  ]},
  { layer: "Infrastructure", items: [
    { name: "Docker", role: "Containerization", tag: "tag-blue" },
    { name: "Google Drive API", role: "Cloud Storage", tag: "tag-green" },
    { name: "GitHub Actions", role: "CI/CD", tag: "tag-purple" },
  ]},
];

export default function StackTab() {
  return (
    <>
      <div className="section">
        <div className="section-title">Technology Stack</div>
        <p style={{ fontSize: 12, color: "#888", lineHeight: 1.6 }}>
          Full-stack autonomous media engine built on Python + React with AI-powered content
          generation and automated video rendering.
        </p>
      </div>

      {STACK.map(layer => (
        <div className="section" key={layer.layer}>
          <div className="section-title">{layer.layer}</div>
          <div className="grid-3">
            {layer.items.map(item => (
              <div className="card" key={item.name}>
                <div className="card-label">{item.role}</div>
                <div className="card-value" style={{ fontSize: 16 }}>{item.name}</div>
                <span className={`tag ${item.tag}`} style={{ marginTop: 8, display: "inline-block" }}>
                  {item.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
