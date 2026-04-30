import { useState } from "react";
import { styles } from "./styles.js";
import OverviewTab from "./components/tabs/OverviewTab.jsx";
import ModulesTab from "./components/tabs/ModulesTab.jsx";
import WebDeployTab from "./components/tabs/WebDeployTab.jsx";
import AndroidTab from "./components/tabs/AndroidTab.jsx";
import AITab from "./components/tabs/AITab.jsx";
import StackTab from "./components/tabs/StackTab.jsx";
import SecurityTab from "./components/tabs/SecurityTab.jsx";
import RoadmapTab from "./components/tabs/RoadmapTab.jsx";

const TABS = [
  { id: "overview", label: "Overview", icon: "\u25C8" },
  { id: "modules", label: "Modules", icon: "\u2B22" },
  { id: "webdeploy", label: "Web Deploy", icon: "\u2601" },
  { id: "android", label: "Android", icon: "\u2B23" },
  { id: "ai", label: "AI Engine", icon: "\u2726" },
  { id: "stack", label: "Stack", icon: "\u2261" },
  { id: "security", label: "Security", icon: "\u2621" },
  { id: "roadmap", label: "Roadmap", icon: "\u2691" },
];

const TAB_COMPONENTS = {
  overview: OverviewTab,
  modules: ModulesTab,
  webdeploy: WebDeployTab,
  android: AndroidTab,
  ai: AITab,
  stack: StackTab,
  security: SecurityTab,
  roadmap: RoadmapTab,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const TabComponent = TAB_COMPONENTS[activeTab];

  return (
    <>
      <style>{styles}</style>
      <div className="root">
        <div className="header">
          <div className="header-left">
            <div className="header-label">Technical Blueprint</div>
            <div className="header-title">TikTok Autonomous Engine</div>
            <div className="header-meta">Web Deploy + Android APK &middot; v1.0 &middot; April 2026</div>
          </div>
          <div className="status-pill">
            <div className="status-dot" />
            BLUEPRINT READY
          </div>
        </div>

        <div className="nav">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`nav-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="content" key={activeTab}>
          <TabComponent />
        </div>
      </div>
    </>
  );
}
