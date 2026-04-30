export default function WebDeployTab() {
  return (
    <>
      {/* Architecture Overview */}
      <div className="section">
        <div className="section-title">Web Deployment Architecture</div>
        <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, marginBottom: 20 }}>
          Production-ready web deployment supporting Docker containers, static hosting, and
          serverless edge deployments. The frontend dashboard connects to the backend API via
          WebSocket for real-time pipeline telemetry.
        </p>
        <div className="metric-row">
          <div className="metric">
            <div className="metric-value">3</div>
            <div className="metric-label">Deploy Targets</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;2s</div>
            <div className="metric-label">Cold Start</div>
          </div>
          <div className="metric">
            <div className="metric-value">CDN</div>
            <div className="metric-label">Edge Cached</div>
          </div>
          <div className="metric">
            <div className="metric-value">TLS</div>
            <div className="metric-label">Encrypted</div>
          </div>
        </div>
      </div>

      {/* Deployment Topology */}
      <div className="section">
        <div className="section-title">Deployment Topology</div>
        <div className="arch-diagram">{
`                        \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
                        \u2502  `}<span className="highlight">CDN / Edge</span>{`    \u2502
                        \u2502  CloudFlare     \u2502
                        \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518
                                  \u2502
                    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
                    \u2502  `}<span className="accent">Reverse Proxy</span>{`   \u2502
                    \u2502  nginx / Traefik  \u2502
                    \u2514\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2518
                         \u2502              \u2502
          \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2510  \u250C\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
          \u2502 `}<span className="highlight">Frontend</span>{`     \u2502  \u2502 `}<span className="warn">Backend API</span>{`   \u2502
          \u2502 React + Vite  \u2502  \u2502 FastAPI       \u2502
          \u2502 Static SPA    \u2502  \u2502 + WebSocket   \u2502
          \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2514\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518
                                  \u2502
                    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
                    \u2502  `}<span className="accent">Pipeline Engine</span>{` \u2502
                    \u2502  AI + Render     \u2502
                    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518`
        }</div>
      </div>

      {/* Deploy Pipeline */}
      <div className="section">
        <div className="section-title">CI/CD Pipeline</div>
        <div className="step-flow">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-label">Push</div>
            <div className="step-desc">git push to main</div>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <div className="step-label">Test</div>
            <div className="step-desc">Lint + unit tests</div>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <div className="step-label">Build</div>
            <div className="step-desc">Docker image / static build</div>
          </div>
          <div className="step">
            <div className="step-num">04</div>
            <div className="step-label">Stage</div>
            <div className="step-desc">Preview deployment</div>
          </div>
          <div className="step">
            <div className="step-num">05</div>
            <div className="step-label">Ship</div>
            <div className="step-desc">Production rollout</div>
          </div>
        </div>
      </div>

      {/* Deploy Targets */}
      <div className="grid-2">
        <div className="section">
          <div className="section-title">Docker Deployment</div>
          <div className="list-item">
            <div className="list-icon">{"\u{1F4E6}"}</div>
            <div className="list-content">
              <div className="list-title">Multi-stage Dockerfile</div>
              <div className="list-desc">Node build stage + nginx serve stage for minimal image size (~25MB)</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2699"}</div>
            <div className="list-content">
              <div className="list-title">Docker Compose</div>
              <div className="list-desc">Full stack orchestration: frontend + backend + redis</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2601"}</div>
            <div className="list-content">
              <div className="list-title">Registry Push</div>
              <div className="list-desc">Auto-push to GHCR / Docker Hub on tagged release</div>
            </div>
          </div>
          <div className="code-block" style={{ marginTop: 12 }}>
            <span className="comment"># Build & run production</span>{"\n"}
            <span className="key">$</span> docker compose -f docker-compose.prod.yml up -d{"\n"}
            {"\n"}
            <span className="comment"># Or build frontend only</span>{"\n"}
            <span className="key">$</span> docker build -t davtiks-web -f Dockerfile.web .{"\n"}
            <span className="key">$</span> docker run -p 80:80 davtiks-web
          </div>
        </div>

        <div className="section">
          <div className="section-title">Static Hosting</div>
          <div className="list-item">
            <div className="list-icon">{"\u25B2"}</div>
            <div className="list-content">
              <div className="list-title">Vercel</div>
              <div className="list-desc">Zero-config Vite deployment with edge functions and preview URLs</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u25CF"}</div>
            <div className="list-content">
              <div className="list-title">Netlify</div>
              <div className="list-desc">Git-integrated deploys with form handling and serverless functions</div>
            </div>
          </div>
          <div className="list-item">
            <div className="list-icon">{"\u2601"}</div>
            <div className="list-content">
              <div className="list-title">Cloudflare Pages</div>
              <div className="list-desc">Global edge deployment with Workers for API proxying</div>
            </div>
          </div>
          <div className="code-block" style={{ marginTop: 12 }}>
            <span className="comment"># Build for static hosting</span>{"\n"}
            <span className="key">$</span> npm run build{"\n"}
            <span className="comment"># Output: dist/ (ready to deploy)</span>{"\n"}
            {"\n"}
            <span className="comment"># Vercel (one-command)</span>{"\n"}
            <span className="key">$</span> npx vercel --prod
          </div>
        </div>
      </div>

      {/* Configuration Files */}
      <div className="section">
        <div className="section-title">Dockerfile (Frontend)</div>
        <div className="code-block">
          <span className="comment"># Stage 1: Build</span>{"\n"}
          <span className="key">FROM</span> node:22-alpine <span className="key">AS</span> <span className="val">build</span>{"\n"}
          <span className="key">WORKDIR</span> /app{"\n"}
          <span className="key">COPY</span> package*.json .{"\n"}
          <span className="key">RUN</span> npm ci{"\n"}
          <span className="key">COPY</span> . .{"\n"}
          <span className="key">RUN</span> npm run build{"\n"}
          {"\n"}
          <span className="comment"># Stage 2: Serve</span>{"\n"}
          <span className="key">FROM</span> nginx:alpine{"\n"}
          <span className="key">COPY</span> --from=build /app/dist /usr/share/nginx/html{"\n"}
          <span className="key">COPY</span> nginx.conf /etc/nginx/conf.d/default.conf{"\n"}
          <span className="key">EXPOSE</span> <span className="val">80</span>{"\n"}
          <span className="key">CMD</span> [<span className="str">"nginx"</span>, <span className="str">"-g"</span>, <span className="str">"daemon off;"</span>]
        </div>
      </div>

      <div className="section">
        <div className="section-title">GitHub Actions Workflow</div>
        <div className="code-block">
          <span className="key">name</span>: <span className="str">Deploy Web</span>{"\n"}
          <span className="key">on</span>:{"\n"}
          {"  "}<span className="key">push</span>:{"\n"}
          {"    "}<span className="key">branches</span>: [<span className="str">main</span>]{"\n"}
          {"\n"}
          <span className="key">jobs</span>:{"\n"}
          {"  "}<span className="key">build-and-deploy</span>:{"\n"}
          {"    "}<span className="key">runs-on</span>: <span className="str">ubuntu-latest</span>{"\n"}
          {"    "}<span className="key">steps</span>:{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/checkout@v4</span>{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/setup-node@v4</span>{"\n"}
          {"        "}<span className="key">with</span>:{"\n"}
          {"          "}<span className="key">node-version</span>: <span className="val">22</span>{"\n"}
          {"      "}- <span className="key">run</span>: <span className="str">npm ci && npm run build</span>{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">docker/build-push-action@v5</span>{"\n"}
          {"        "}<span className="key">with</span>:{"\n"}
          {"          "}<span className="key">push</span>: <span className="val">true</span>{"\n"}
          {"          "}<span className="key">tags</span>: <span className="str">ghcr.io/cptleftnut/davtiks:latest</span>
        </div>
      </div>

      {/* nginx config */}
      <div className="section">
        <div className="section-title">Nginx Configuration</div>
        <div className="code-block">
          <span className="key">server</span> {"{"}{"\n"}
          {"  "}<span className="key">listen</span> <span className="val">80</span>;{"\n"}
          {"  "}<span className="key">root</span> <span className="str">/usr/share/nginx/html</span>;{"\n"}
          {"  "}<span className="key">index</span> index.html;{"\n"}
          {"\n"}
          {"  "}<span className="comment"># SPA fallback</span>{"\n"}
          {"  "}<span className="key">location</span> / {"{"}{"\n"}
          {"    "}<span className="key">try_files</span> $uri $uri/ /index.html;{"\n"}
          {"  "}{"}"}{"\n"}
          {"\n"}
          {"  "}<span className="comment"># API proxy</span>{"\n"}
          {"  "}<span className="key">location</span> /api/ {"{"}{"\n"}
          {"    "}<span className="key">proxy_pass</span> <span className="str">http://backend:8000</span>;{"\n"}
          {"    "}<span className="key">proxy_http_version</span> <span className="val">1.1</span>;{"\n"}
          {"    "}<span className="key">proxy_set_header</span> Upgrade $http_upgrade;{"\n"}
          {"    "}<span className="key">proxy_set_header</span> Connection <span className="str">"upgrade"</span>;{"\n"}
          {"  "}{"}"}{"\n"}
          {"\n"}
          {"  "}<span className="comment"># Cache static assets</span>{"\n"}
          {"  "}<span className="key">location</span> /assets/ {"{"}{"\n"}
          {"    "}<span className="key">expires</span> <span className="val">1y</span>;{"\n"}
          {"    "}<span className="key">add_header</span> Cache-Control <span className="str">"public, immutable"</span>;{"\n"}
          {"  "}{"}"}{"\n"}
          {"}"}
        </div>
      </div>

      {/* Environment / Domain */}
      <div className="grid-2">
        <div className="section">
          <div className="section-title">Environment Config</div>
          <div className="code-block">
            <span className="comment"># .env.production</span>{"\n"}
            <span className="key">VITE_API_URL</span>=<span className="str">https://api.davtiks.com</span>{"\n"}
            <span className="key">VITE_WS_URL</span>=<span className="str">wss://api.davtiks.com/ws</span>{"\n"}
            <span className="key">VITE_APP_VERSION</span>=<span className="val">1.0.0</span>{"\n"}
            <span className="key">VITE_SENTRY_DSN</span>=<span className="str">https://...</span>
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="list-item">
              <div className="list-icon">{"\u{1F512}"}</div>
              <div className="list-content">
                <div className="list-title">SSL/TLS via Let&apos;s Encrypt</div>
                <div className="list-desc">Auto-renewed certificates with Certbot or Cloudflare origin certs</div>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-title">Domain Setup</div>
          <table className="table">
            <thead>
              <tr>
                <th>Record</th>
                <th>Name</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="tag tag-green">A</span></td>
                <td style={{ color: "#ddd" }}>davtiks.com</td>
                <td>76.76.21.21</td>
              </tr>
              <tr>
                <td><span className="tag tag-blue">CNAME</span></td>
                <td style={{ color: "#ddd" }}>www</td>
                <td>cname.vercel-dns.com</td>
              </tr>
              <tr>
                <td><span className="tag tag-blue">CNAME</span></td>
                <td style={{ color: "#ddd" }}>api</td>
                <td>api-server.railway.app</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Monitoring */}
      <div className="section">
        <div className="section-title">Monitoring &amp; Observability</div>
        <div className="grid-3">
          <div className="card">
            <div className="card-label">Uptime</div>
            <div className="card-value" style={{ color: "#00ff88" }}>99.9%</div>
            <div className="card-sub">Target SLA</div>
          </div>
          <div className="card">
            <div className="card-label">Error Tracking</div>
            <div className="card-value" style={{ fontSize: 16 }}>Sentry</div>
            <div className="card-sub">Source maps uploaded on deploy</div>
          </div>
          <div className="card">
            <div className="card-label">Analytics</div>
            <div className="card-value" style={{ fontSize: 16 }}>Plausible</div>
            <div className="card-sub">Privacy-first, no cookies</div>
          </div>
        </div>
      </div>

      {/* Quick Deploy */}
      <div className="section">
        <div className="section-title">Quick Deploy Commands</div>
        <div className="code-block">
          <span className="comment"># 1. Clone and install</span>{"\n"}
          <span className="key">$</span> git clone https://github.com/cptleftnut/DAVTiks.git{"\n"}
          <span className="key">$</span> cd DAVTiks && npm install{"\n"}
          {"\n"}
          <span className="comment"># 2. Development</span>{"\n"}
          <span className="key">$</span> npm run dev          <span className="comment"># http://localhost:5173</span>{"\n"}
          {"\n"}
          <span className="comment"># 3. Production build</span>{"\n"}
          <span className="key">$</span> npm run build        <span className="comment"># outputs to dist/</span>{"\n"}
          <span className="key">$</span> npm run preview      <span className="comment"># preview production build</span>{"\n"}
          {"\n"}
          <span className="comment"># 4. Docker deploy</span>{"\n"}
          <span className="key">$</span> docker build -t davtiks-web .{"\n"}
          <span className="key">$</span> docker run -p 80:80 davtiks-web{"\n"}
          {"\n"}
          <span className="comment"># 5. One-click cloud deploy</span>{"\n"}
          <span className="key">$</span> npx vercel --prod    <span className="comment"># Vercel</span>{"\n"}
          <span className="key">$</span> npx netlify deploy   <span className="comment"># Netlify</span>
        </div>
      </div>
    </>
  );
}
