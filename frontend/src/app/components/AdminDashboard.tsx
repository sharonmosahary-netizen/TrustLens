import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { AlertTriangle, Users, Shield, Clock, TrendingUp, ChevronRight, BellRing, Eye, CheckCircle, XCircle } from "lucide-react";

const violationTimeline = [
  { time: "09:00", warnings: 1, flags: 0 },
  { time: "09:10", warnings: 2, flags: 0 },
  { time: "09:20", warnings: 3, flags: 1 },
  { time: "09:30", warnings: 2, flags: 0 },
  { time: "09:40", warnings: 5, flags: 2 },
  { time: "09:50", warnings: 4, flags: 1 },
  { time: "10:00", warnings: 7, flags: 3 },
  { time: "10:10", warnings: 6, flags: 2 },
  { time: "10:20", warnings: 4, flags: 1 },
  { time: "10:30", warnings: 8, flags: 4 },
  { time: "10:40", warnings: 5, flags: 2 },
  { time: "10:50", warnings: 3, flags: 1 },
];

const violationsByType = [
  { type: "Face Away", count: 18 },
  { type: "Multi-Face", count: 7 },
  { type: "Tab Switch", count: 24 },
  { type: "Phone Use", count: 5 },
  { type: "No Face", count: 12 },
  { type: "Noise", count: 9 },
];

const activeExams = [
  { id: "CS401-A", subject: "CS Comprehensive Assessment", candidates: 24, active: 23, warnings: 8, flagged: 2, duration: "90 min", timeLeft: "1h 20m", status: "active" },
  { id: "MATH201-B", subject: "Linear Algebra Mid-Term", candidates: 31, active: 30, warnings: 3, flagged: 0, duration: "60 min", timeLeft: "48 min", status: "active" },
  { id: "PHY301-C", subject: "Quantum Mechanics Exam", candidates: 18, active: 17, warnings: 12, flagged: 4, duration: "120 min", timeLeft: "2h 01m", status: "active" },
  { id: "ENG102-D", subject: "Technical Writing Assessment", candidates: 42, active: 42, warnings: 1, flagged: 0, duration: "45 min", timeLeft: "22 min", status: "active" },
  { id: "BIO210-E", subject: "Cell Biology Final Exam", candidates: 28, active: 26, warnings: 5, flagged: 1, duration: "90 min", timeLeft: "1h 05m", status: "active" },
];

const recentAlerts = [
  { id: 1, candidate: "Omar Hassan", exam: "CS401-A", type: "Multiple faces detected", severity: "critical", time: "2 min ago", resolved: false },
  { id: 2, candidate: "James Okafor", exam: "CS401-A", type: "Phone usage detected", severity: "critical", time: "4 min ago", resolved: false },
  { id: 3, candidate: "Marcus Webb", exam: "CS401-A", type: "Looking away from screen", severity: "warning", time: "6 min ago", resolved: false },
  { id: 4, candidate: "Sunita Rao", exam: "PHY301-C", type: "Browser tab switch", severity: "warning", time: "8 min ago", resolved: true },
  { id: 5, candidate: "Dmitri Volkov", exam: "CS401-A", type: "No face in frame", severity: "warning", time: "11 min ago", resolved: true },
  { id: 6, candidate: "Carlos Mendez", exam: "CS401-A", type: "Unusual eye movement", severity: "warning", time: "14 min ago", resolved: false },
];

const severityConfig = {
  critical: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)", label: "CRITICAL" },
  warning: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)", label: "WARNING" },
};

function StatCard({ icon, label, value, sub, color }: { icon: React.ReactNode; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg" style={{ background: `${color}18` }}>
          {icon}
        </div>
        <TrendingUp size={14} style={{ color: "#6a84a4" }} />
      </div>
      <div style={{ color: "#dde4ef", fontSize: "28px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ color: "#aabdd6", fontSize: "13px", fontWeight: 600, marginTop: "2px" }}>{label}</div>
      <div style={{ color: "#6a84a4", fontSize: "11px", marginTop: "4px" }}>{sub}</div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-3" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.1)" }}>
      <p style={{ color: "#6a84a4", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", marginBottom: "6px" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color, fontSize: "12px" }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  );
};

export function AdminDashboard() {
  return (
    <div className="h-full overflow-y-auto" style={{ fontFamily: "'Inter', sans-serif", background: "#08111e" }}>
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b" style={{ background: "#0a1628", borderColor: "rgba(255,255,255,0.08)" }}>
        <div>
          <h1 style={{ color: "#dde4ef", fontSize: "18px", fontWeight: 700 }}>Proctor Command Center</h1>
          <p style={{ color: "#6a84a4", fontSize: "12px", marginTop: "2px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Session 2024-1117 · </span>
            Thu, Nov 17 2024 · 10:47 AM
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}>
            <BellRing size={14} style={{ color: "#ef4444" }} />
            <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 600 }}>6 Active Alerts</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}>
            <Shield size={14} style={{ color: "#10b981" }} />
            <span style={{ color: "#10b981", fontSize: "12px", fontWeight: 600 }}>System Nominal</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard icon={<Users size={18} style={{ color: "#3b82f6" }} />} label="Active Candidates" value="143" sub="across 5 exams" color="#3b82f6" />
          <StatCard icon={<AlertTriangle size={18} style={{ color: "#f59e0b" }} />} label="Total Warnings" value="29" sub="+8 in last 30 min" color="#f59e0b" />
          <StatCard icon={<XCircle size={18} style={{ color: "#ef4444" }} />} label="Flagged Events" value="7" sub="2 require review" color="#ef4444" />
          <StatCard icon={<Clock size={18} style={{ color: "#8b5cf6" }} />} label="Avg Time Left" value="58m" sub="earliest ends 22 min" color="#8b5cf6" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Violation Timeline */}
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 600 }}>Violation Timeline</h3>
                <p style={{ color: "#6a84a4", fontSize: "11px" }}>Warnings and flags over the session</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5" style={{ background: "#f59e0b" }} />
                  <span style={{ fontSize: "11px", color: "#6a84a4" }}>Warnings</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5" style={{ background: "#ef4444" }} />
                  <span style={{ fontSize: "11px", color: "#6a84a4" }}>Flags</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={violationTimeline} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="warnGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="flagGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="time" tick={{ fill: "#6a84a4", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6a84a4", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="warnings" stroke="#f59e0b" strokeWidth={2} fill="url(#warnGrad)" name="Warnings" />
                <Area type="monotone" dataKey="flags" stroke="#ef4444" strokeWidth={2} fill="url(#flagGrad)" name="Flags" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Violations by Type */}
          <div className="rounded-xl p-5" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h3 style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>Violations by Type</h3>
            <p style={{ color: "#6a84a4", fontSize: "11px", marginBottom: "16px" }}>All sessions today</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={violationsByType} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 10 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="type" tick={{ fill: "#6a84a4", fontSize: 10 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} name="Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Exams Table */}
        <div className="rounded-xl overflow-hidden" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <h3 style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 600 }}>Active Exams</h3>
            <button className="flex items-center gap-1 text-xs" style={{ color: "#6a84a4", background: "transparent", border: "none", cursor: "pointer" }}>
              View all <ChevronRight size={12} />
            </button>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {["Exam ID", "Subject", "Candidates", "Warnings", "Flagged", "Time Left", ""].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4", letterSpacing: "0.08em", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeExams.map((exam, i) => (
                <tr
                  key={exam.id}
                  style={{ borderBottom: i < activeExams.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none" }}
                  className="transition-colors"
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#3b82f6" }}>{exam.id}</span>
                  </td>
                  <td style={{ padding: "12px 16px", color: "#dde4ef", fontSize: "13px" }}>{exam.subject}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#aabdd6" }}>
                      {exam.active}/{exam.candidates}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    {exam.warnings > 0 ? (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#f59e0b" }}>{exam.warnings}</span>
                    ) : (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#2a3f58" }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    {exam.flagged > 0 ? (
                      <span className="px-2 py-0.5 rounded" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#ef4444", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>{exam.flagged}</span>
                    ) : (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#10b981" }}>Clear</span>
                    )}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#aabdd6" }}>{exam.timeLeft}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <button className="flex items-center gap-1 px-2 py-1 rounded" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.25)", color: "#3b82f6", fontSize: "11px", cursor: "pointer" }}>
                      <Eye size={11} /> Monitor
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Alerts */}
        <div className="rounded-xl overflow-hidden" style={{ background: "#0e1f35", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <h3 style={{ color: "#dde4ef", fontSize: "14px", fontWeight: 600 }}>Recent Alerts</h3>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: "11px", color: "#6a84a4" }}>Auto-refreshing</span>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </div>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {recentAlerts.map((alert) => {
              const cfg = severityConfig[alert.severity as keyof typeof severityConfig];
              return (
                <div key={alert.id} className="flex items-center gap-4 px-5 py-3 transition-colors" style={{ opacity: alert.resolved ? 0.5 : 1 }}>
                  <div className="px-2 py-0.5 rounded shrink-0" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: cfg.color, letterSpacing: "0.08em" }}>{cfg.label}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 500 }}>{alert.candidate}</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4" }}>{alert.exam}</span>
                    </div>
                    <p style={{ color: "#6a84a4", fontSize: "12px" }}>{alert.type}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#4a6278" }}>{alert.time}</span>
                    {alert.resolved ? (
                      <div className="flex items-center gap-1">
                        <CheckCircle size={14} style={{ color: "#10b981" }} />
                        <span style={{ fontSize: "11px", color: "#10b981" }}>Resolved</span>
                      </div>
                    ) : (
                      <button className="px-2 py-1 rounded" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.25)", color: "#3b82f6", fontSize: "11px", cursor: "pointer" }}>
                        Review
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
