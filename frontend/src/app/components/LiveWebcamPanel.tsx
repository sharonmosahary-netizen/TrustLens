import { useState } from "react";
import { Search, Filter, AlertTriangle, Camera, CameraOff, Maximize2, Volume2, VolumeX, Users, Grid3X3, LayoutGrid, Eye } from "lucide-react";

type Status = "clear" | "warning" | "flagged" | "disconnected";

const candidates = [
  { id: "2024-CS-089", name: "Priya Nair", initials: "PN", status: "clear" as Status, progress: 70, color: "#1a3a5e", alerts: 0 },
  { id: "2024-CS-112", name: "Arjun Singh", initials: "AS", status: "warning" as Status, progress: 45, color: "#1e3a1a", alerts: 2 },
  { id: "2024-CS-034", name: "Aryan Patel", initials: "AP", status: "clear" as Status, progress: 80, color: "#1a2e4a", alerts: 0 },
  { id: "2024-CS-201", name: "Omar Hassan", initials: "OH", status: "flagged" as Status, progress: 60, color: "#3a1a1a", alerts: 5 },
  { id: "2024-CS-178", name: "Lishanu Roy", initials: "LR", status: "clear" as Status, progress: 55, color: "#1a3035", alerts: 0 },
  { id: "2024-CS-056", name: "Rushabh Vel", initials: "RV", status: "warning" as Status, progress: 30, color: "#2e2a1a", alerts: 1 },
  { id: "2024-CS-299", name: "Aisha Patel", initials: "AP", status: "clear" as Status, progress: 90, color: "#1a1a3a", alerts: 0 },
  { id: "2024-CS-143", name: "Jett Sage", initials: "JS", status: "clear" as Status, progress: 65, color: "#1a2e2e", alerts: 0 },
  { id: "2024-CS-067", name: "Fatima Ali", initials: "FA", status: "disconnected" as Status, progress: 20, color: "#1e1e1e", alerts: 0 },
  { id: "2024-CS-312", name: "Sudipta Roy", initials: "SR", status: "flagged" as Status, progress: 75, color: "#3a1a1a", alerts: 3 },
  { id: "2024-CS-088", name: "Ninu Singh", initials: "NS", status: "clear" as Status, progress: 85, color: "#1a3a4a", alerts: 0 },
  { id: "2024-CS-224", name: "Carlos Ancelotti", initials: "CA", status: "warning" as Status, progress: 50, color: "#2a2a1a", alerts: 1 },
];

const statusConfig = {
  clear: { label: "CLEAR", color: "#10b981", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.3)" },
  warning: { label: "WARNING", color: "#f59e0b", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)" },
  flagged: { label: "FLAGGED", color: "#ef4444", bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)" },
  disconnected: { label: "OFFLINE", color: "#6a84a4", bg: "rgba(106,132,164,0.12)", border: "rgba(106,132,164,0.3)" },
};

function WebcamTile({ candidate, large = false }: { candidate: typeof candidates[0]; large?: boolean }) {
  const [muted, setMuted] = useState(true);
  const cfg = statusConfig[candidate.status];
  const pulseFlag = candidate.status === "flagged";

  return (
    <div
      className="relative rounded-xl overflow-hidden transition-all"
      style={{
        background: candidate.color,
        border: `1.5px solid ${candidate.status === "flagged" ? "rgba(239,68,68,0.5)" : candidate.status === "warning" ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.06)"}`,
        aspectRatio: "16/10",
        boxShadow: pulseFlag ? "0 0 0 2px rgba(239,68,68,0.2)" : "none",
      }}
    >
      {/* Simulated video feed — gradient + initials */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ background: `radial-gradient(ellipse at center, ${candidate.color} 0%, #08111e 100%)` }}>
        {candidate.status === "disconnected" ? (
          <div className="flex flex-col items-center gap-2">
            <CameraOff size={large ? 32 : 20} style={{ color: "#2a3f58" }} />
            <span style={{ color: "#2a3f58", fontSize: large ? "13px" : "10px", fontFamily: "'JetBrains Mono', monospace" }}>NO SIGNAL</span>
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-full" style={{ width: large ? 72 : 44, height: large ? 72 : 44, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <span style={{ color: "#aabdd6", fontSize: large ? "24px" : "15px", fontWeight: 600 }}>{candidate.initials}</span>
          </div>
        )}
      </div>

      {/* Alert pulse ring */}
      {pulseFlag && (
        <div className="absolute inset-0 rounded-xl animate-pulse" style={{ border: "2px solid rgba(239,68,68,0.4)" }} />
      )}

      {/* Top row */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-2">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded" style={{ background: "rgba(0,0,0,0.65)" }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: candidate.status === "disconnected" ? "#4a5568" : "#ef4444" }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#aabdd6", letterSpacing: "0.08em" }}>
            {candidate.status === "disconnected" ? "OFFLINE" : "LIVE"}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMuted(!muted)}
            className="p-1 rounded"
            style={{ background: "rgba(0,0,0,0.5)", cursor: "pointer", border: "none" }}
          >
            {muted ? <VolumeX size={10} style={{ color: "#6a84a4" }} /> : <Volume2 size={10} style={{ color: "#aabdd6" }} />}
          </button>
          <button className="p-1 rounded" style={{ background: "rgba(0,0,0,0.5)", cursor: "pointer", border: "none" }}>
            <Maximize2 size={10} style={{ color: "#6a84a4" }} />
          </button>
        </div>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-2" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)" }}>
        <div className="flex items-center justify-between">
          <div>
            <div style={{ color: "#dde4ef", fontSize: large ? "13px" : "11px", fontWeight: 600 }}>{candidate.name}</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6a84a4", fontSize: "9px" }}>{candidate.id}</div>
          </div>
          <div className="flex items-center gap-1.5">
            {candidate.alerts > 0 && (
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.3)" }}>
                <AlertTriangle size={9} style={{ color: "#ef4444" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#ef4444" }}>{candidate.alerts}</span>
              </div>
            )}
            <div className="px-1.5 py-0.5 rounded" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: cfg.color, letterSpacing: "0.08em" }}>{cfg.label}</span>
            </div>
          </div>
        </div>
        <div className="mt-1.5 w-full h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div className="h-full rounded-full" style={{ width: `${candidate.progress}%`, background: "#2563eb" }} />
        </div>
      </div>
    </div>
  );
}

export function LiveWebcamPanel() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Status | "all">("all");
  const [layout, setLayout] = useState<"grid-4" | "grid-3">("grid-4");

  const filtered = candidates.filter((c) => {
    const matchSearch = search === "" || c.name.toLowerCase().includes(search.toLowerCase()) || c.id.includes(search);
    const matchFilter = filter === "all" || c.status === filter;
    return matchSearch && matchFilter;
  });

  const counts = {
    clear: candidates.filter((c) => c.status === "clear").length,
    warning: candidates.filter((c) => c.status === "warning").length,
    flagged: candidates.filter((c) => c.status === "flagged").length,
    disconnected: candidates.filter((c) => c.status === "disconnected").length,
  };

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', sans-serif", background: "#08111e" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b" style={{ background: "#0a1628", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-3">
          <Eye size={18} style={{ color: "#2563eb" }} />
          <div>
            <h2 style={{ color: "#dde4ef", fontSize: "16px", fontWeight: 600 }}>Live Monitoring</h2>
            <p style={{ color: "#6a84a4", fontSize: "12px" }}>CS401 · Session #2024-1117-A · {candidates.length} candidates</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Status filter pills */}
          {(["all", "clear", "warning", "flagged", "disconnected"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className="px-3 py-1 rounded-full transition-all"
              style={{
                background: filter === s ? (s === "all" ? "rgba(37,99,235,0.2)" : `${statusConfig[s as Status]?.bg || "rgba(37,99,235,0.2)"}`) : "transparent",
                border: `1px solid ${filter === s ? (s === "all" ? "rgba(37,99,235,0.5)" : statusConfig[s as Status]?.border || "rgba(37,99,235,0.5)") : "rgba(255,255,255,0.08)"}`,
                color: filter === s ? (s === "all" ? "#93c5fd" : statusConfig[s as Status]?.color || "#93c5fd") : "#6a84a4",
                fontSize: "11px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {s === "all" ? `All (${candidates.length})` : `${s.charAt(0).toUpperCase() + s.slice(1)} (${counts[s as Status]})`}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 px-6 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-2 flex-1 max-w-xs px-3 py-2 rounded-lg" style={{ background: "rgba(14,31,53,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <Search size={14} style={{ color: "#6a84a4" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or ID…"
            style={{ background: "transparent", border: "none", outline: "none", color: "#dde4ef", fontSize: "13px", width: "100%" }}
          />
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <button
            onClick={() => setLayout("grid-4")}
            className="p-2 rounded-lg transition-all"
            style={{ background: layout === "grid-4" ? "rgba(37,99,235,0.15)" : "transparent", border: `1px solid ${layout === "grid-4" ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.08)"}`, cursor: "pointer" }}
          >
            <Grid3X3 size={14} style={{ color: layout === "grid-4" ? "#3b82f6" : "#6a84a4" }} />
          </button>
          <button
            onClick={() => setLayout("grid-3")}
            className="p-2 rounded-lg transition-all"
            style={{ background: layout === "grid-3" ? "rgba(37,99,235,0.15)" : "transparent", border: `1px solid ${layout === "grid-3" ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.08)"}`, cursor: "pointer" }}
          >
            <LayoutGrid size={14} style={{ color: layout === "grid-3" ? "#3b82f6" : "#6a84a4" }} />
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-4 pl-4 border-l" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-2">
            <Users size={13} style={{ color: "#6a84a4" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#6a84a4" }}>{filtered.length} shown</span>
          </div>
          {counts.flagged > 0 && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}>
              <AlertTriangle size={12} style={{ color: "#ef4444" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#ef4444" }}>{counts.flagged} FLAGGED</span>
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: layout === "grid-4" ? "repeat(4, 1fr)" : "repeat(3, 1fr)",
          }}
        >
          {filtered.map((c) => (
            <WebcamTile key={c.id} candidate={c} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <Camera size={28} style={{ color: "#2a3f58" }} />
            <span style={{ color: "#6a84a4", fontSize: "14px" }}>No candidates match your filter</span>
          </div>
        )}
      </div>
    </div>
  );
}
