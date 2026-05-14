export default function AndroidTab() {
  return (
    <>
      {/* Architecture Overview */}
      <div className="section">
        <div className="section-title">Android APK Architecture</div>
        <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.7, marginBottom: 20 }}>
          The Android app wraps the React dashboard in a native Capacitor shell, providing
          push notifications, offline caching, and native device APIs while sharing 100% of the
          web codebase. Single build pipeline produces both web and Android artifacts.
        </p>
        <div className="metric-row">
          <div className="metric">
            <div className="metric-value">100%</div>
            <div className="metric-label">Code Shared</div>
          </div>
          <div className="metric">
            <div className="metric-value">&lt;12MB</div>
            <div className="metric-label">APK Size</div>
          </div>
          <div className="metric">
            <div className="metric-value">API 26+</div>
            <div className="metric-label">Min SDK</div>
          </div>
          <div className="metric">
            <div className="metric-value">ARM64</div>
            <div className="metric-label">ABI Target</div>
          </div>
        </div>
      </div>

      {/* Build Pipeline */}
      <div className="section">
        <div className="section-title">APK Build Pipeline</div>
        <div className="step-flow">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-label">Build Web</div>
            <div className="step-desc">npm run build</div>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <div className="step-label">Sync</div>
            <div className="step-desc">npx cap sync android</div>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <div className="step-label">Gradle</div>
            <div className="step-desc">assembleRelease</div>
          </div>
          <div className="step">
            <div className="step-num">04</div>
            <div className="step-label">Sign</div>
            <div className="step-desc">Keystore signing</div>
          </div>
          <div className="step">
            <div className="step-num">05</div>
            <div className="step-label">Ship</div>
            <div className="step-desc">Play Store / APK</div>
          </div>
        </div>
      </div>

      {/* Architecture Diagram */}
      <div className="section">
        <div className="section-title">Native Bridge Architecture</div>
        <div className="arch-diagram">{
`  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
  \u2502            `}<span className="highlight">Android APK</span>{`              \u2502
  \u2502  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u2502
  \u2502  \u2502  `}<span className="accent">Capacitor Native Shell</span>{`           \u2502  \u2502
  \u2502  \u2502  \u2500 Push Notifications (FCM)       \u2502  \u2502
  \u2502  \u2502  \u2500 Local Storage / SQLite         \u2502  \u2502
  \u2502  \u2502  \u2500 Background Sync               \u2502  \u2502
  \u2502  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2502
  \u2502                     \u2502                       \u2502
  \u2502  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u2502
  \u2502  \u2502  `}<span className="warn">WebView (Android System)</span>{`       \u2502  \u2502
  \u2502  \u2502  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u2502  \u2502
  \u2502  \u2502  \u2502  `}<span className="highlight">React SPA</span>{` (shared web code)  \u2502  \u2502  \u2502
  \u2502  \u2502  \u2502  Dashboard + Pipeline Monitor  \u2502  \u2502  \u2502
  \u2502  \u2502  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2502  \u2502
  \u2502  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2502
  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518`
        }</div>
      </div>

      {/* Setup & Config */}
      <div className="grid-2">
        <div className="section">
          <div className="section-title">Capacitor Setup</div>
          <div className="code-block">
            <span className="comment"># 1. Install Capacitor</span>{"\n"}
            <span className="key">$</span> npm install @capacitor/core @capacitor/cli{"\n"}
            <span className="key">$</span> npx cap init DAVTiks com.davtiks.app{"\n"}
            {"\n"}
            <span className="comment"># 2. Add Android platform</span>{"\n"}
            <span className="key">$</span> npm install @capacitor/android{"\n"}
            <span className="key">$</span> npx cap add android{"\n"}
            {"\n"}
            <span className="comment"># 3. Install plugins</span>{"\n"}
            <span className="key">$</span> npm install @capacitor/push-notifications{"\n"}
            <span className="key">$</span> npm install @capacitor/local-notifications{"\n"}
            <span className="key">$</span> npm install @capacitor/status-bar{"\n"}
            <span className="key">$</span> npm install @capacitor/splash-screen
          </div>
        </div>

        <div className="section">
          <div className="section-title">capacitor.config.ts</div>
          <div className="code-block">
            <span className="key">import</span> {"{"} CapacitorConfig {"}"} <span className="key">from</span>{"\n"}
            {"  "}<span className="str">&apos;@capacitor/cli&apos;</span>;{"\n"}
            {"\n"}
            <span className="key">const</span> config: CapacitorConfig = {"{"}{"\n"}
            {"  "}<span className="key">appId</span>: <span className="str">&apos;com.davtiks.app&apos;</span>,{"\n"}
            {"  "}<span className="key">appName</span>: <span className="str">&apos;DAVTiks&apos;</span>,{"\n"}
            {"  "}<span className="key">webDir</span>: <span className="str">&apos;dist&apos;</span>,{"\n"}
            {"  "}<span className="key">server</span>: {"{"}{"\n"}
            {"    "}<span className="key">androidScheme</span>: <span className="str">&apos;https&apos;</span>,{"\n"}
            {"    "}<span className="key">allowNavigation</span>: [{"\n"}
            {"      "}<span className="str">&apos;api.davtiks.com&apos;</span>{"\n"}
            {"    "}]{"\n"}
            {"  "}{"}"},{"\n"}
            {"  "}<span className="key">plugins</span>: {"{"}{"\n"}
            {"    "}<span className="key">SplashScreen</span>: {"{"}{"\n"}
            {"      "}<span className="key">launchAutoHide</span>: <span className="val">false</span>,{"\n"}
            {"      "}<span className="key">backgroundColor</span>: <span className="str">&apos;#0a0a0f&apos;</span>{"\n"}
            {"    "}{"}"}{"\n"}
            {"  "}{"}"}{"\n"}
            {"}"};{"\n"}
            {"\n"}
            <span className="key">export default</span> config;
          </div>
        </div>
      </div>

      {/* Build Commands */}
      <div className="section">
        <div className="section-title">Build Commands</div>
        <div className="code-block">
          <span className="comment"># Development flow</span>{"\n"}
          <span className="key">$</span> npm run build{"\n"}
          <span className="key">$</span> npx cap sync android{"\n"}
          <span className="key">$</span> npx cap open android         <span className="comment"># Opens Android Studio</span>{"\n"}
          {"\n"}
          <span className="comment"># CLI build (no Android Studio)</span>{"\n"}
          <span className="key">$</span> cd android{"\n"}
          <span className="key">$</span> ./gradlew assembleDebug      <span className="comment"># Debug APK</span>{"\n"}
          <span className="key">$</span> ./gradlew assembleRelease    <span className="comment"># Signed release APK</span>{"\n"}
          {"\n"}
          <span className="comment"># APK output location</span>{"\n"}
          <span className="comment"># android/app/build/outputs/apk/release/app-release.apk</span>{"\n"}
          {"\n"}
          <span className="comment"># Run on connected device</span>{"\n"}
          <span className="key">$</span> npx cap run android --target=<span className="str">DEVICE_ID</span>
        </div>
      </div>

      {/* Signing & Release */}
      <div className="grid-2">
        <div className="section">
          <div className="section-title">APK Signing</div>
          <div className="code-block">
            <span className="comment"># Generate release keystore</span>{"\n"}
            <span className="key">$</span> keytool -genkey -v \{"\n"}
            {"  "}-keystore davtiks-release.jks \{"\n"}
            {"  "}-keyalg RSA -keysize 2048 \{"\n"}
            {"  "}-validity 10000 \{"\n"}
            {"  "}-alias davtiks{"\n"}
            {"\n"}
            <span className="comment"># build.gradle signing config</span>{"\n"}
            <span className="key">signingConfigs</span> {"{"}{"\n"}
            {"  "}<span className="key">release</span> {"{"}{"\n"}
            {"    "}<span className="key">storeFile</span> file(<span className="str">&apos;davtiks-release.jks&apos;</span>){"\n"}
            {"    "}<span className="key">storePassword</span> System.getenv(<span className="str">&apos;KS_PASS&apos;</span>){"\n"}
            {"    "}<span className="key">keyAlias</span> <span className="str">&apos;davtiks&apos;</span>{"\n"}
            {"    "}<span className="key">keyPassword</span> System.getenv(<span className="str">&apos;KEY_PASS&apos;</span>){"\n"}
            {"  "}{"}"}{"\n"}
            {"}"}
          </div>
        </div>

        <div className="section">
          <div className="section-title">Release Checklist</div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>Capacitor project initialized</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>Android platform added</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>App icon and splash screen configured</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>Release keystore generated</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>ProGuard / R8 minification enabled</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-done">{"\u2713"}</div>
            <span>Version code and name set</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-pending">{"\u00B7"}</div>
            <span style={{ color: "#555" }}>Play Store listing created</span>
          </div>
          <div className="checklist-item">
            <div className="check-icon check-pending">{"\u00B7"}</div>
            <span style={{ color: "#555" }}>Privacy policy URL configured</span>
          </div>
        </div>
      </div>

      {/* Permissions */}
      <div className="section">
        <div className="section-title">Android Permissions</div>
        <table className="table">
          <thead>
            <tr>
              <th>Permission</th>
              <th>Usage</th>
              <th>Required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ color: "#ddd" }}>INTERNET</td>
              <td>API communication and WebSocket</td>
              <td><span className="tag tag-green">yes</span></td>
            </tr>
            <tr>
              <td style={{ color: "#ddd" }}>ACCESS_NETWORK_STATE</td>
              <td>Offline detection and sync</td>
              <td><span className="tag tag-green">yes</span></td>
            </tr>
            <tr>
              <td style={{ color: "#ddd" }}>RECEIVE_BOOT_COMPLETED</td>
              <td>Background service restart</td>
              <td><span className="tag tag-blue">optional</span></td>
            </tr>
            <tr>
              <td style={{ color: "#ddd" }}>VIBRATE</td>
              <td>Push notification haptics</td>
              <td><span className="tag tag-blue">optional</span></td>
            </tr>
            <tr>
              <td style={{ color: "#ddd" }}>POST_NOTIFICATIONS</td>
              <td>Push notifications (API 33+)</td>
              <td><span className="tag tag-green">yes</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* GitHub Actions for Android */}
      <div className="section">
        <div className="section-title">CI/CD: Android Build Workflow</div>
        <div className="code-block">
          <span className="key">name</span>: <span className="str">Build Android APK</span>{"\n"}
          <span className="key">on</span>:{"\n"}
          {"  "}<span className="key">push</span>:{"\n"}
          {"    "}<span className="key">tags</span>: [<span className="str">&apos;v*&apos;</span>]{"\n"}
          {"\n"}
          <span className="key">jobs</span>:{"\n"}
          {"  "}<span className="key">build-apk</span>:{"\n"}
          {"    "}<span className="key">runs-on</span>: <span className="str">ubuntu-latest</span>{"\n"}
          {"    "}<span className="key">steps</span>:{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/checkout@v4</span>{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/setup-node@v4</span>{"\n"}
          {"        "}<span className="key">with</span>: {"{"} <span className="key">node-version</span>: <span className="val">22</span> {"}"}{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/setup-java@v4</span>{"\n"}
          {"        "}<span className="key">with</span>:{"\n"}
          {"          "}<span className="key">distribution</span>: <span className="str">temurin</span>{"\n"}
          {"          "}<span className="key">java-version</span>: <span className="val">17</span>{"\n"}
          {"      "}- <span className="key">run</span>: <span className="str">npm ci && npm run build</span>{"\n"}
          {"      "}- <span className="key">run</span>: <span className="str">npx cap sync android</span>{"\n"}
          {"      "}- <span className="key">run</span>: |{"\n"}
          {"          "}cd android{"\n"}
          {"          "}./gradlew assembleRelease{"\n"}
          {"      "}- <span className="key">uses</span>: <span className="val">actions/upload-artifact@v4</span>{"\n"}
          {"        "}<span className="key">with</span>:{"\n"}
          {"          "}<span className="key">name</span>: <span className="str">app-release-apk</span>{"\n"}
          {"          "}<span className="key">path</span>: <span className="str">android/app/build/outputs/apk/release/*.apk</span>
        </div>
      </div>

      {/* Native Features */}
      <div className="section">
        <div className="section-title">Native Feature Integration</div>
        <div className="grid-3">
          <div className="card">
            <div className="card-label">Push Notifications</div>
            <div className="card-value" style={{ fontSize: 14 }}>Firebase FCM</div>
            <div className="card-sub">Pipeline alerts, video completion, trend alerts</div>
            <div className="badge-row">
              <span className="tag tag-green">configured</span>
            </div>
          </div>
          <div className="card">
            <div className="card-label">Offline Storage</div>
            <div className="card-value" style={{ fontSize: 14 }}>SQLite + Cache</div>
            <div className="card-sub">Cached dashboard state, queued actions while offline</div>
            <div className="badge-row">
              <span className="tag tag-blue">ready</span>
            </div>
          </div>
          <div className="card">
            <div className="card-label">Background Sync</div>
            <div className="card-value" style={{ fontSize: 14 }}>WorkManager</div>
            <div className="card-sub">Periodic pipeline status checks every 15 minutes</div>
            <div className="badge-row">
              <span className="tag tag-orange">planned</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start */}
      <div className="section">
        <div className="section-title">Quick Start: Build APK</div>
        <div className="code-block">
          <span className="comment"># Full APK build from scratch</span>{"\n"}
          <span className="key">$</span> git clone https://github.com/cptleftnut/DAVTiks.git{"\n"}
          <span className="key">$</span> cd DAVTiks{"\n"}
          <span className="key">$</span> npm install{"\n"}
          {"\n"}
          <span className="comment"># Add Capacitor + Android</span>{"\n"}
          <span className="key">$</span> npm install @capacitor/core @capacitor/cli @capacitor/android{"\n"}
          <span className="key">$</span> npx cap init DAVTiks com.davtiks.app --web-dir dist{"\n"}
          <span className="key">$</span> npx cap add android{"\n"}
          {"\n"}
          <span className="comment"># Build web + sync + compile APK</span>{"\n"}
          <span className="key">$</span> npm run build{"\n"}
          <span className="key">$</span> npx cap sync android{"\n"}
          <span className="key">$</span> cd android && ./gradlew assembleDebug{"\n"}
          {"\n"}
          <span className="comment"># APK ready at:</span>{"\n"}
          <span className="comment"># android/app/build/outputs/apk/debug/app-debug.apk</span>
        </div>
      </div>
    </>
  );
}
