import { useState } from "react";
import { Monitor, Camera, LayoutDashboard, FileText, Shield } from "lucide-react";
import { CandidateExamScreen } from "./components/CandidateExamScreen";
import { LiveWebcamPanel } from "./components/LiveWebcamPanel";
import { AdminDashboard } from "./components/AdminDashboard";
import { IntegrityReportScreen } from "./components/IntegrityReportScreen";

type Screen = "exam" | "webcam" | "dashboard" | "report";

const tabs: { id: Screen; label: string; icon: React.ReactNode; badge?: string }[] = [
  { id: "exam", label: "Candidate Exam", icon: <Monitor size={15} /> },
  { id: "webcam", label: "Live Webcam", icon: <Camera size={15} />, badge: "LIVE" },
  { id: "dashboard", label: "Admin Dashboard", icon: <LayoutDashboard size={15} />, badge: "6" },
  { id: "report", label: "Integrity Report", icon: <FileText size={15} /> },
];

export default function App() {
  const [active, setActive] = useState<Screen>("exam");

  return (
    <div
      className="size-full flex flex-col"
      style={{ fontFamily: "'Inter', sans-serif", background: "#08111e" }}
    >
      {/* App Nav */}
      <nav
        className="flex items-center justify-between px-5 py-0 shrink-0"
        style={{ background: "#060e1a", borderBottom: "1px solid rgba(255,255,255,0.06)", height: "48px" }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 mr-8">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg" style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.35)" }}>
            <Shield size={14} style={{ color: "#3b82f6" }} />
          </div>
          <span style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 700, letterSpacing: "-0.01em" }}>TrustLens</span>
          <div className="px-1.5 py-0.5 rounded" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.25)" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#3b82f6", letterSpacing: "0.08em" }}>v2.4</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-stretch h-full gap-0.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className="relative flex items-center gap-2 px-4 h-full transition-all"
              style={{
                background: "transparent",
                border: "none",
                borderBottom: `2px solid ${active === tab.id ? "#2563eb" : "transparent"}`,
                color: active === tab.id ? "#dde4ef" : "#6a84a4",
                fontSize: "13px",
                fontWeight: active === tab.id ? 600 : 400,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: active === tab.id ? "#3b82f6" : "#4a6278" }}>{tab.icon}</span>
              {tab.label}
              {tab.badge && (
                <span
                  className="px-1.5 py-0.5 rounded text-center"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.06em",
                    background: tab.badge === "LIVE" ? "rgba(239,68,68,0.15)" : "rgba(239,68,68,0.15)",
                    border: `1px solid ${tab.badge === "LIVE" ? "rgba(239,68,68,0.35)" : "rgba(239,68,68,0.35)"}`,
                    color: "#ef4444",
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>5 EXAMS ACTIVE</span>
          </div>
          <div className="w-px h-4" style={{ background: "rgba(255,255,255,0.08)" }} />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "#162a44", border: "1px solid rgba(255,255,255,0.1)" }}>
              <span style={{ fontSize: "11px", fontWeight: 600, color: "#93c5fd" }}>AD</span>
            </div>
            <span style={{ fontSize: "12px", color: "#aabdd6" }}>A. Director</span>
          </div>
        </div>
      </nav>

      {/* Screen Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {active === "exam" && <CandidateExamScreen />}
        {active === "webcam" && <LiveWebcamPanel />}
        {active === "dashboard" && <AdminDashboard />}
        {active === "report" && <IntegrityReportScreen />}
      </div>
    </div>
  );
}
