import { useState } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Download, Filter, ChevronDown, AlertTriangle, XCircle, CheckCircle, Eye, Clock, Smartphone, Monitor, Volume2, Users, ExternalLink, FileText } from "lucide-react";

const candidates = [
  { id: "2024-CS-201", name: "Omar Hassan", exam: "CS401-A", score: null, riskScore: 92, decision: "Under Review" },
  { id: "2024-CS-312", name: "James Okafor", exam: "CS401-A", score: null, riskScore: 78, decision: "Under Review" },
  { id: "2024-CS-056", name: "Dmitri Volkov", exam: "CS401-A", score: 71, riskScore: 42, decision: "Flagged" },
  { id: "2024-CS-112", name: "Marcus Webb", exam: "CS401-A", score: 68, riskScore: 31, decision: "Warning" },
];

const violationEvents: Record<string, Array<{ time: string; type: string; severity: "critical" | "high" | "medium"; detail: string; duration: string; icon: string }>> = {
  "2024-CS-201": [
    { time: "09:14:22", type: "Multiple Faces Detected", severity: "critical", detail: "2 faces detected in frame for 18 seconds. Proctor notified.", duration: "18s", icon: "users" },
    { time: "09:31:07", type: "Tab Switch Detected", severity: "high", detail: "Browser navigated away from exam portal. Returned in 4 seconds.", duration: "4s", icon: "monitor" },
    { time: "09:44:55", type: "Phone Usage Detected", severity: "critical", detail: "Mobile device visible in frame. Candidate placed it out of view.", duration: "31s", icon: "phone" },
    { time: "10:02:18", type: "Face Not Detected", severity: "high", detail: "Candidate face not visible for 12 seconds.", duration: "12s", icon: "eye-off" },
    { time: "10:18:41", type: "Unusual Noise", severity: "medium", detail: "Audio anomaly detected — possible whispering.", duration: "8s", icon: "volume" },
    { time: "10:33:09", type: "Tab Switch Detected", severity: "high", detail: "Exam portal lost focus. Candidate reopened within 2 seconds.", duration: "2s", icon: "monitor" },
  ],
  "2024-CS-312": [
    { time: "09:22:14", type: "Phone Usage Detected", severity: "critical", detail: "Smartphone visible in lower frame for 24 seconds.", duration: "24s", icon: "phone" },
    { time: "09:48:32", type: "Multiple Faces Detected", severity: "critical", detail: "Second individual entered frame briefly.", duration: "6s", icon: "users" },
    { time: "10:11:55", type: "Tab Switch Detected", severity: "high", detail: "Navigated away from exam for 3 seconds.", duration: "3s", icon: "monitor" },
  ],
  "2024-CS-056": [
    { time: "09:38:47", type: "Face Not Detected", severity: "high", detail: "Candidate looked away repeatedly. Total 4 instances.", duration: "22s", icon: "eye-off" },
    { time: "10:07:23", type: "Tab Switch Detected", severity: "high", detail: "Browser focus lost once.", duration: "2s", icon: "monitor" },
  ],
  "2024-CS-112": [
    { time: "09:51:33", type: "Looking Away", severity: "medium", detail: "Eye gaze consistently off-screen, 3 instances flagged.", duration: "9s", icon: "eye" },
    { time: "10:28:14", type: "Unusual Noise", severity: "medium", detail: "Keyboard noise pattern inconsistent with typing.", duration: "5s", icon: "volume" },
  ],
};

const riskRadarData = [
  { subject: "Identity", A: 90 },
  { subject: "Screen", A: 72 },
  { subject: "Audio", A: 45 },
  { subject: "Presence", A: 88 },
  { subject: "Behavior", A: 65 },
  { subject: "Device", A: 95 },
];

const severityConfig = {
  critical: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)", label: "CRITICAL" },
  high: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)", label: "HIGH" },
  medium: { color: "#8b5cf6", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.25)", label: "MEDIUM" },
};

const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={14} />,
  monitor: <Monitor size={14} />,
  phone: <Smartphone size={14} />,
  "eye-off": <Eye size={14} />,
  eye: <Eye size={14} />,
  volume: <Volume2 size={14} />,
};

const pieSeverity = [
  { name: "Critical", value: 4, color: "#ef4444" },
  { name: "High", value: 5, color: "#f59e0b" },
  { name: "Medium", value: 3, color: "#8b5cf6" },
];

const CustomPieTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-2" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.1)" }}>
      <p style={{ color: payload[0].payload.color, fontSize: "12px" }}>{payload[0].name}: <strong>{payload[0].value}</strong></p>
    </div>
  );
};

export function IntegrityReportScreen() {
  const [selectedId, setSelectedId] = useState("2024-CS-201");
  const [dropOpen, setDropOpen] = useState(false);

  const candidate = candidates.find((c) => c.id === selectedId)!;
  const events = violationEvents[selectedId] || [];

  const criticalCount = events.filter((e) => e.severity === "critical").length;
  const highCount = events.filter((e) => e.severity === "high").length;
  const mediumCount = events.filter((e) => e.severity === "medium").length;

  const riskColor = candidate.riskScore >= 75 ? "#ef4444" : candidate.riskScore >= 40 ? "#f59e0b" : "#10b981";

  return (
    <div className="h-full overflow-y-auto" style={{ fontFamily: "'Inter', sans-serif", background: "#08111e" }}>
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b" style={{ background: "#0a1628", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-3">
          <FileText size={18} style={{ color: "#2563eb" }} />
          <div>
            <h1 style={{ color: "#dde4ef", fontSize: "16px", fontWeight: 700 }}>Integrity Report</h1>
            <p style={{ color: "#6a84a4", fontSize: "12px" }}>CS401 · Session 2024-1117-A · Automated Analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "rgba(14,31,53,0.8)", border: "1px solid rgba(255,255,255,0.08)", color: "#aabdd6", fontSize: "12px", cursor: "pointer" }}>
            <Filter size={13} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.4)", color: "#93c5fd", fontSize: "12px", cursor: "pointer" }}>
            <Download size={13} />
            Export PDF
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Candidate Selector */}
        <div className="mb-6 flex items-center gap-4">
          <span style={{ color: "#6a84a4", fontSize: "13px", whiteSpace: "nowrap" }}>Viewing report for:</span>
          <div className="relative">
            <button
              onClick={() => setDropOpen(!dropOpen)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
              style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.1)", color: "#dde4ef", fontSize: "14px", cursor: "pointer", minWidth: "280px" }}
            >
              <div className="flex-1 text-left">
                <div style={{ fontWeight: 600 }}>{candidate.name}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>{candidate.id} · {candidate.exam}</div>
              </div>
              <ChevronDown size={15} style={{ color: "#6a84a4", transform: dropOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
            </button>
            {dropOpen && (
              <div className="absolute top-full mt-1 left-0 right-0 rounded-xl overflow-hidden z-20" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.1)" }}>
                {candidates.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { setSelectedId(c.id); setDropOpen(false); }}
                    className="w-full flex items-center justify-between px-4 py-3 transition-colors text-left"
                    style={{ background: c.id === selectedId ? "rgba(37,99,235,0.1)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer", border: "none" }}
                    onMouseEnter={(e) => { if (c.id !== selectedId) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                    onMouseLeave={(e) => { if (c.id !== selectedId) e.currentTarget.style.background = "transparent"; }}
                  >
                    <div>
                      <div style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 500 }}>{c.name}</div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>{c.id}</div>
                    </div>
                    <div className="px-2 py-0.5 rounded" style={{
                      background: c.riskScore >= 75 ? "rgba(239,68,68,0.1)" : c.riskScore >= 40 ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)",
                      border: `1px solid ${c.riskScore >= 75 ? "rgba(239,68,68,0.25)" : c.riskScore >= 40 ? "rgba(245,158,11,0.25)" : "rgba(16,185,129,0.25)"}`,
                    }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: c.riskScore >= 75 ? "#ef4444" : c.riskScore >= 40 ? "#f59e0b" : "#10b981" }}>
                        RISK {c.riskScore}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Left: Summary Panel */}
          <div className="flex flex-col gap-4">
            {/* Risk Score */}
            <div className="rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <span style={{ color: "#6a84a4", fontSize: "12px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>Risk Score</span>
                <div className="px-2 py-0.5 rounded" style={{ background: `${riskColor}18`, border: `1px solid ${riskColor}40` }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: riskColor, letterSpacing: "0.1em" }}>
                    {candidate.riskScore >= 75 ? "HIGH RISK" : candidate.riskScore >= 40 ? "MEDIUM" : "LOW RISK"}
                  </span>
                </div>
              </div>
              <div className="flex items-end gap-2 mb-3">
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "52px", fontWeight: 700, color: riskColor, lineHeight: 1 }}>{candidate.riskScore}</span>
                <span style={{ color: "#6a84a4", fontSize: "20px", fontWeight: 500, paddingBottom: "4px" }}>/100</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${candidate.riskScore}%`, background: `linear-gradient(to right, ${riskColor}88, ${riskColor})` }} />
              </div>
            </div>

            {/* Violation Summary */}
            <div className="rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <h3 style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 600, marginBottom: "12px" }}>Violation Summary</h3>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Critical", count: criticalCount, color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
                  { label: "High", count: highCount, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
                  { label: "Medium", count: mediumCount, color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between px-3 py-2 rounded-lg" style={{ background: item.count > 0 ? item.bg : "rgba(255,255,255,0.02)" }}>
                    <span style={{ fontSize: "12px", color: item.count > 0 ? item.color : "#4a6278" }}>{item.label}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "16px", fontWeight: 700, color: item.count > 0 ? item.color : "#2a3f58" }}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Radar Chart */}
            <div className="rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <h3 style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 600, marginBottom: "4px" }}>Risk Breakdown</h3>
              <p style={{ color: "#6a84a4", fontSize: "11px", marginBottom: "8px" }}>By detection category</p>
              <ResponsiveContainer width="100%" height={160}>
                <RadarChart data={riskRadarData} margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.06)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#6a84a4", fontSize: 9 }} />
                  <Radar name="Risk" dataKey="A" stroke={riskColor} fill={riskColor} fillOpacity={0.15} strokeWidth={1.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Decision */}
            <div className="rounded-xl p-4" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p style={{ color: "#6a84a4", fontSize: "11px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Current Decision</p>
              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
                <AlertTriangle size={16} style={{ color: "#f59e0b" }} />
                <span style={{ color: "#f59e0b", fontSize: "14px", fontWeight: 600 }}>{candidate.decision}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", color: "#10b981", fontSize: "12px", cursor: "pointer" }}>
                  <CheckCircle size={13} /> Clear
                </button>
                <button className="flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#ef4444", fontSize: "12px", cursor: "pointer" }}>
                  <XCircle size={13} /> Invalidate
                </button>
              </div>
            </div>
          </div>

          {/* Right: Event Timeline */}
          <div className="col-span-2 flex flex-col gap-4">
            {/* Severity Distribution */}
            <div className="rounded-xl p-5 flex items-center gap-8" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div>
                <h3 style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 600, marginBottom: "2px" }}>Severity Distribution</h3>
                <p style={{ color: "#6a84a4", fontSize: "11px" }}>{events.length} total violations recorded</p>
              </div>
              <div style={{ width: 100, height: 100 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieSeverity} cx="50%" cy="50%" innerRadius={28} outerRadius={44} paddingAngle={3} dataKey="value">
                      {pieSeverity.map((entry, index) => (
                        <Cell key={index} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-2">
                {pieSeverity.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ background: item.color }} />
                    <span style={{ fontSize: "12px", color: "#aabdd6" }}>{item.name}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: item.color, marginLeft: "auto", paddingLeft: "12px" }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-4 pl-6 border-l" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6a84a4", marginBottom: "4px" }}>EXAM PROGRESS</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "24px", fontWeight: 700, color: "#dde4ef" }}>60%</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6a84a4", marginBottom: "4px" }}>SCORE</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "24px", fontWeight: 700, color: "#6a84a4" }}>TBD</div>
                </div>
              </div>
            </div>

            {/* Event Log */}
            <div className="rounded-xl overflow-hidden flex-1" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <h3 style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 600 }}>Event Log</h3>
                <div className="flex items-center gap-2">
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>CHRONOLOGICAL · {events.length} EVENTS</span>
                  <button style={{ background: "transparent", border: "none", cursor: "pointer" }}>
                    <ExternalLink size={13} style={{ color: "#6a84a4" }} />
                  </button>
                </div>
              </div>

              <div className="relative px-5 py-4">
                {/* Timeline line */}
                <div className="absolute left-9 top-4 bottom-4" style={{ width: "1px", background: "rgba(255,255,255,0.06)" }} />

                <div className="flex flex-col gap-4">
                  {events.map((event, i) => {
                    const cfg = severityConfig[event.severity];
                    return (
                      <div key={i} className="flex items-start gap-4">
                        {/* Time */}
                        <div className="shrink-0 w-16">
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4", lineHeight: "20px" }}>{event.time.slice(0, 5)}</span>
                        </div>

                        {/* Icon dot */}
                        <div className="shrink-0 z-10 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: cfg.bg, border: `1.5px solid ${cfg.border}`, marginTop: "2px" }}>
                          <div style={{ color: cfg.color }}>
                            {iconMap[event.icon] || <Clock size={12} />}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 rounded-lg p-3 transition-colors" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 600 }}>{event.type}</span>
                              <div className="px-1.5 py-0.5 rounded" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "8px", color: cfg.color, letterSpacing: "0.1em" }}>{cfg.label}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <Clock size={10} style={{ color: "#6a84a4" }} />
                              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>{event.duration}</span>
                            </div>
                          </div>
                          <p style={{ color: "#6a84a4", fontSize: "12px", marginTop: "4px" }}>{event.detail}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#4a6278" }}>{event.time}</span>
                            <button style={{ background: "transparent", border: "none", cursor: "pointer", color: "#6a84a4", fontSize: "11px", display: "flex", alignItems: "center", gap: "4px" }}>
                              <Eye size={10} /> View footage
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
