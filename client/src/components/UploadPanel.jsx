import { useState, useRef } from "react";
import { Upload, FileText, ArrowRight, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { analyzeLogFile, analyzePastedLog } from "../utils/api";

const SAMPLE_LOG = `2024-01-15 08:00:01 INFO  Server started on port 3000
2024-01-15 08:01:12 INFO  Database connection established
2024-01-15 08:05:34 WARN  Memory usage at 75% — threshold approaching
2024-01-15 08:07:22 ERROR Cannot connect to Redis: ECONNREFUSED 127.0.0.1:6379
2024-01-15 08:07:23 ERROR Retry attempt 1/3 failed for Redis connection
2024-01-15 08:07:25 ERROR Retry attempt 2/3 failed for Redis connection
2024-01-15 08:07:28 FATAL Redis connection exhausted. Cache disabled.
2024-01-15 08:08:00 ERROR Unhandled exception in /api/users: TypeError: Cannot read property 'id' of undefined
2024-01-15 08:08:01 WARN  Response time exceeded 2000ms for GET /api/dashboard
2024-01-15 08:09:45 ERROR Database query timeout after 30000ms: SELECT * FROM orders WHERE status='pending'
2024-01-15 08:10:00 WARN  Memory usage at 89% — critical threshold
2024-01-15 08:10:30 INFO  Garbage collection triggered
2024-01-15 08:11:00 ERROR OutOfMemoryError: Java heap space`;

export default function UploadPanel({ onResult, setLoading }) {
  const [tab, setTab] = useState("upload");
  const [pastedLog, setPastedLog] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    setLoading(true);
    try {
      const data = await analyzeLogFile(file);
      onResult(data);
      toast.success("Log analyzed successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Analysis failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    if (!pastedLog.trim()) {
      toast.error("Please paste some log content first.");
      return;
    }
    setLoading(true);
    try {
      const data = await analyzePastedLog(pastedLog);
      onResult(data);
      toast.success("Log analyzed successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Analysis failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-12 pt-6">
        <div className="inline-flex items-center gap-2 bg-terminal-accent/10 border border-terminal-accent/20 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-terminal-accent rounded-full animate-pulse" />
          <span className="text-terminal-accent text-sm font-mono">
            AI-Powered • Real-time • Instant Insights
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Diagnose your logs
          <br />
          <span className="text-terminal-accent text-glow">instantly.</span>
        </h2>
        <p className="text-terminal-muted text-lg max-w-xl mx-auto font-body">
          Upload or paste any server log. Gemini AI detects anomalies, patterns,
          root causes, and generates a full incident report.
        </p>
      </div>

      {/* Tab selector */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex bg-terminal-surface border border-terminal-border rounded-xl p-1">
          {[
            { id: "upload", label: "Upload File", icon: Upload },
            { id: "paste", label: "Paste Log", icon: FileText },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === id
                  ? "bg-terminal-accent/15 text-terminal-accent border border-terminal-accent/30"
                  : "text-terminal-muted hover:text-terminal-text"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Upload zone */}
      <div className="max-w-2xl mx-auto">
        {tab === "upload" ? (
          <div
            className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
              dragging
                ? "border-terminal-accent bg-terminal-accent/10 glow-accent"
                : "border-terminal-border bg-terminal-surface hover:border-terminal-accent/50 hover:bg-terminal-accent/5"
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current.click()}
          >
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept=".log,.txt,.out,.err"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <div className="w-16 h-16 bg-terminal-accent/10 border border-terminal-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Upload size={28} className="text-terminal-accent" />
            </div>
            <p className="text-white font-display text-lg font-semibold mb-1">
              Drop your log file here
            </p>
            <p className="text-terminal-muted text-sm font-mono">
              .log • .txt • .out • .err — max 5MB
            </p>
          </div>
        ) : (
          <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-terminal-border bg-terminal-card">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-terminal-red/60" />
                <span className="w-3 h-3 rounded-full bg-terminal-yellow/60" />
                <span className="w-3 h-3 rounded-full bg-terminal-green/60" />
              </div>
              <span className="text-terminal-muted text-xs font-mono ml-2">
                paste-log.txt
              </span>
            </div>
            <textarea
              className="w-full h-64 bg-transparent p-4 text-terminal-green font-mono text-sm resize-none outline-none placeholder-terminal-muted/50"
              placeholder={`Paste your log content here...\n\nExample:\n2024-01-15 08:00:01 INFO Server started\n2024-01-15 08:05:34 WARN Memory usage at 75%\n2024-01-15 08:07:22 ERROR Connection refused`}
              value={pastedLog}
              onChange={(e) => setPastedLog(e.target.value)}
            />
            <div className="flex items-center justify-between px-4 py-3 border-t border-terminal-border">
              <button
                onClick={() => setPastedLog(SAMPLE_LOG)}
                className="text-terminal-muted text-xs font-mono hover:text-terminal-accent transition-colors"
              >
                Load sample log →
              </button>
              <button
                onClick={handlePaste}
                className="flex items-center gap-2 bg-terminal-accent text-terminal-bg font-semibold text-sm px-5 py-2 rounded-lg hover:bg-terminal-accent/90 transition-all glow-accent"
              >
                Analyze <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Info strip */}
        <div className="flex items-start gap-2 mt-4 p-3 bg-terminal-yellow/5 border border-terminal-yellow/20 rounded-xl">
          <AlertCircle size={14} className="text-terminal-yellow mt-0.5 shrink-0" />
          <p className="text-terminal-yellow/80 text-xs font-mono">
            Your logs are processed securely and never stored. Analysis powered by Google Gemini AI.
          </p>
        </div>
      </div>
    </div>
  );
}
