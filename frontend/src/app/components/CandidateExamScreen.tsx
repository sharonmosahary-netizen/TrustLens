import { useState, useEffect, useRef } from "react";
import { Clock, ChevronLeft, ChevronRight, Flag, AlertTriangle, Monitor, Wifi, Camera } from "lucide-react";

const questions = [
  {
    id: 1,
    section: "Data Structures",
    text: "Which data structure would be most efficient for implementing a priority queue where both insertion and deletion operations need to be performed in O(log n) time?",
    options: ["A. Linked List", "B. Binary Heap", "C. Stack", "D. Hash Table"],
    answered: 2,
  },
  {
    id: 2,
    section: "Algorithms",
    text: "In the context of dynamic programming, what is the primary advantage of memoization over tabulation?",
    options: ["A. It always uses less memory", "B. It avoids computing subproblems that aren't needed", "C. It has better worst-case complexity", "D. It is easier to implement in all cases"],
    answered: null,
  },
  {
    id: 3,
    section: "Algorithms",
    text: "Which sorting algorithm has the best average-case time complexity when sorting arrays with many repeated elements?",
    options: ["A. Merge Sort", "B. Quick Sort", "C. 3-Way Quick Sort", "D. Heap Sort"],
    answered: null,
  },
  {
    id: 4,
    section: "Operating Systems",
    text: "In a round-robin scheduling algorithm with a quantum of 10ms, a process requiring 45ms of CPU time will be context-switched how many times before completion?",
    options: ["A. 3 times", "B. 4 times", "C. 5 times", "D. 6 times"],
    answered: 1,
  },
  {
    id: 5,
    section: "Networks",
    text: "TCP's three-way handshake establishes a reliable connection. In which order do the following steps occur?",
    options: ["A. SYN → ACK → SYN-ACK", "B. SYN → SYN-ACK → ACK", "C. ACK → SYN → SYN-ACK", "D. SYN-ACK → SYN → ACK"],
    answered: null,
  },
  {
    id: 6,
    section: "Networks",
    text: "What is the maximum number of IP addresses available in a /26 subnet?",
    options: ["A. 32", "B. 62", "C. 64", "D. 128"],
    answered: 3,
  },
  {
    id: 7,
    section: "Database",
    text: "Which normal form eliminates transitive dependencies from a relation?",
    options: ["A. 1NF", "B. 2NF", "C. 3NF", "D. BCNF"],
    answered: null,
  },
  {
    id: 8,
    section: "Database",
    text: "In an ACID-compliant database, which property ensures that once a transaction is committed, it remains so even in the event of a system failure?",
    options: ["A. Atomicity", "B. Consistency", "C. Isolation", "D. Durability"],
    answered: null,
  },
  {
    id: 9,
    section: "Software Engineering",
    text: "Which design pattern allows an object to alter its behavior when its internal state changes, appearing to change its class?",
    options: ["A. Observer Pattern", "B. Strategy Pattern", "C. State Pattern", "D. Command Pattern"],
    answered: null,
  },
  {
    id: 10,
    section: "Software Engineering",
    text: "In the SOLID principles, what does the Liskov Substitution Principle state about derived classes?",
    options: [
      "A. They must implement all interface methods",
      "B. They should be substitutable for their base classes without altering program correctness",
      "C. They should depend on abstractions, not concretions",
      "D. They must not have more than one responsibility",
    ],
    answered: null,
  },
];

export function CandidateExamScreen() {
  const [currentQ, setCurrentQ] = useState(1);
  const [answers, setAnswers] = useState<Record<number, number | null>>({
    1: 2, 4: 1, 6: 3,
  });
  const [flagged, setFlagged] = useState<Set<number>>(new Set([3]));
  const [timeLeft, setTimeLeft] = useState(4823);
  const [camActive] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }).catch(() => {});
    }
  }, []);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const q = questions[currentQ - 1];
  const answered = Object.keys(answers).length;
  const pct = (answered / questions.length) * 100;

  const toggleFlag = () => {
    const next = new Set(flagged);
    next.has(currentQ) ? next.delete(currentQ) : next.add(currentQ);
    setFlagged(next);
  };

  const isWarning = timeLeft < 900;

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "'Inter', sans-serif", background: "#08111e" }}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b" style={{ background: "#0a1628", borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6a84a4", fontSize: "11px", letterSpacing: "0.08em" }}>EXAM ACTIVE</span>
          </div>
          <div style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.08)" }} />
          <div>
            <span style={{ color: "#dde4ef", fontSize: "13px", fontWeight: 600 }}>CS401 — Computer Science Comprehensive Assessment</span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Monitor size={14} style={{ color: "#6a84a4" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6a84a4", fontSize: "11px" }}>1 SCREEN</span>
          </div>
          <div className="flex items-center gap-2">
            <Camera size={14} style={{ color: "#10b981" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#10b981", fontSize: "11px" }}>CAM OK</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi size={14} style={{ color: "#10b981" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#10b981", fontSize: "11px" }}>CONNECTED</span>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded`} style={{ background: isWarning ? "rgba(239,68,68,0.15)" : "rgba(37,99,235,0.15)", border: `1px solid ${isWarning ? "rgba(239,68,68,0.4)" : "rgba(37,99,235,0.4)"}` }}>
            <Clock size={14} style={{ color: isWarning ? "#ef4444" : "#3b82f6" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: isWarning ? "#ef4444" : "#3b82f6", fontSize: "16px", fontWeight: 600, letterSpacing: "0.05em" }}>{fmt(timeLeft)}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Left: Question Panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Section Label */}
          <div className="px-8 pt-5 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6a84a4", letterSpacing: "0.1em" }}>SECTION · {q.section.toUpperCase()}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6a84a4" }}>Q{currentQ} OF {questions.length}</span>
            </div>
            <button
              onClick={toggleFlag}
              className="flex items-center gap-2 px-3 py-1.5 rounded transition-all"
              style={{
                background: flagged.has(currentQ) ? "rgba(245,158,11,0.15)" : "transparent",
                border: `1px solid ${flagged.has(currentQ) ? "rgba(245,158,11,0.4)" : "rgba(255,255,255,0.1)"}`,
                color: flagged.has(currentQ) ? "#f59e0b" : "#6a84a4",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              <Flag size={12} />
              {flagged.has(currentQ) ? "Flagged for Review" : "Flag for Review"}
            </button>
          </div>

          {/* Question Text */}
          <div className="px-8 pb-6 flex-1 flex flex-col">
            <p style={{ color: "#dde4ef", fontSize: "17px", lineHeight: "1.7", marginBottom: "32px", fontWeight: 400 }}>
              {q.text}
            </p>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {q.options.map((opt, i) => {
                const selected = answers[currentQ] === i;
                return (
                  <button
                    key={i}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ]: i }))}
                    className="text-left p-4 rounded-lg transition-all"
                    style={{
                      background: selected ? "rgba(37,99,235,0.15)" : "rgba(14,31,53,0.8)",
                      border: `1.5px solid ${selected ? "#2563eb" : "rgba(255,255,255,0.08)"}`,
                      color: selected ? "#93c5fd" : "#aabdd6",
                      fontSize: "15px",
                      cursor: "pointer",
                      transform: selected ? "translateX(4px)" : "none",
                    }}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", marginRight: "12px", opacity: 0.6, fontSize: "12px" }}>
                      {["A", "B", "C", "D"][i]}
                    </span>
                    {opt.slice(3)}
                  </button>
                );
              })}
            </div>

            {/* Nav Buttons */}
            <div className="flex items-center justify-between mt-auto pt-8">
              <button
                onClick={() => setCurrentQ((v) => Math.max(1, v - 1))}
                disabled={currentQ === 1}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all"
                style={{ background: "rgba(14,31,53,0.8)", border: "1px solid rgba(255,255,255,0.08)", color: currentQ === 1 ? "#2a3f58" : "#aabdd6", cursor: currentQ === 1 ? "not-allowed" : "pointer", fontSize: "14px" }}
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <div className="flex items-center gap-2">
                <span style={{ color: "#6a84a4", fontSize: "13px" }}>{answered} of {questions.length} answered</span>
                <div className="w-32 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "#2563eb" }} />
                </div>
              </div>
              <button
                onClick={() => setCurrentQ((v) => Math.min(questions.length, v + 1))}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all"
                style={{ background: currentQ === questions.length ? "rgba(37,99,235,0.2)" : "#2563eb", border: "1px solid rgba(37,99,235,0.5)", color: "#ffffff", cursor: "pointer", fontSize: "14px" }}
              >
                {currentQ === questions.length ? "Review All" : "Next"}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-64 flex flex-col border-l" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#0a1628" }}>
          {/* Webcam Feed */}
          <div className="p-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: "4/3", background: "#0e1f35" }}>
              <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
              {!camActive && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera size={28} style={{ color: "#2a3f58" }} />
                </div>
              )}
              <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: "rgba(0,0,0,0.6)" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#fff", letterSpacing: "0.1em" }}>LIVE</span>
              </div>
              <div className="absolute bottom-2 left-2 right-2">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: "rgba(0,0,0,0.6)" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#6a84a4" }}>Priya Nair · 2024-CS-089</span>
                </div>
              </div>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="flex-1 overflow-y-auto p-3">
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6a84a4", letterSpacing: "0.1em" }}>QUESTION MAP</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((_, i) => {
                const num = i + 1;
                const isAnswered = answers[num] !== undefined;
                const isCurrent = num === currentQ;
                const isFlagged = flagged.has(num);
                return (
                  <button
                    key={num}
                    onClick={() => setCurrentQ(num)}
                    className="relative rounded transition-all"
                    style={{
                      aspectRatio: "1",
                      background: isCurrent
                        ? "#2563eb"
                        : isAnswered
                        ? "rgba(37,99,235,0.2)"
                        : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${isCurrent ? "#2563eb" : isAnswered ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.08)"}`,
                      color: isCurrent ? "#fff" : isAnswered ? "#93c5fd" : "#6a84a4",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {num}
                    {isFlagged && (
                      <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              {[
                { color: "#2563eb", label: "Current" },
                { color: "rgba(37,99,235,0.2)", label: "Answered" },
                { color: "rgba(255,255,255,0.04)", label: "Unanswered" },
                { color: "#f59e0b", label: "Flagged", dot: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  {item.dot ? (
                    <div className="w-3 h-3 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                    </div>
                  ) : (
                    <div className="w-3 h-3 rounded" style={{ background: item.color, border: "1px solid rgba(255,255,255,0.1)" }} />
                  )}
                  <span style={{ fontSize: "11px", color: "#6a84a4" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <button
              className="w-full py-2.5 rounded-lg transition-all"
              style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.35)", color: "#f87171", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
            >
              Submit Exam
            </button>
            <div className="flex items-center gap-1.5 mt-2 justify-center">
              <AlertTriangle size={11} style={{ color: "#f59e0b" }} />
              <span style={{ fontSize: "10px", color: "#6a84a4" }}>7 questions unanswered</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
