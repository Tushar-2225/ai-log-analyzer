import {
  AlertTriangle, CheckCircle, XCircle, Info,
  RefreshCw, Download, FileText, Clock,
  TrendingUp, Shield, Lightbulb, Activity
} from "lucide-react";

const SEVERITY_CONFIG = {
  CRITICAL: { color: "text-terminal-red", bg: "bg-terminal-red/10", border: "border-terminal-red/30", glow: "glow-red" },
  HIGH:     { color: "text-orange-400",   bg: "bg-orange-400/10",   border: "border-orange-400/30", glow: "" },
  MEDIUM:   { color: "text-terminal-yellow", bg: "bg-terminal-yellow/10", border: "border-terminal-yellow/30", glow: "" },
  LOW:      { color: "text-terminal-accent", bg: "bg-terminal-accent/10", border: "border-terminal-accent/30", glow: "" },
  INFO:     { color: "text-terminal-green", bg: "bg-terminal-green/10", border: "border-terminal-green/30", glow: "" },
};

const ANOMALY_ICONS = {
  Error:    <XCircle size={14} className="text-terminal-red" />,
  Warning:  <AlertTriangle size={14} className="text-terminal-yellow" />,
  Anomaly:  <Activity size={14} className="text-terminal-purple" />,
  Security: <Shield size={14} className="text-orange-400" />,
};

function StatCard({ label, value, color }) {
  return (
    <div className="bg-terminal-card border border-terminal-border rounded-xl p-4 text-center">
      <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
      <p className="text-terminal-muted text-xs font-mono mt-1">{label}</p>
    </div>
  );
}

export default function AnalysisReport({ analysis, filename, onReset }) {
  const sev = SEVERITY_CONFIG[analysis.severity] || SEVERITY_CONFIG.INFO;

  const handleDownload = () => {
    const report = `AI LOG ANALYSIS REPORT
Generated: ${new Date().toLocaleString()}
File: ${filename}

SUMMARY
${analysis.summary}

SEVERITY: ${analysis.severity}

STATISTICS
Total Lines: ${analysis.totalLines}
Errors: ${analysis.errorCount}
Warnings: ${analysis.warningCount}
Info: ${analysis.infoCount}
Log Type: ${analysis.logType}

ANOMALIES DETECTED
${analysis.anomalies?.map((a, i) => `${i + 1}. [${a.type}] ${a.message}\n   Line: ${a.line}\n   Impact: ${a.impact}\n   Fix: ${a.fix}`).join("\n\n")}

PATTERNS
${analysis.patterns?.map((p) => `• ${p.pattern}: ${p.description} (${p.frequency})`).join("\n")}

RECOMMENDATIONS
${analysis.recommendations?.map((r, i) => `${i + 1}. ${r}`).join("\n")}

INCIDENT REPORT
${analysis.incidentReport}
`;
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `log-analysis-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fade-in space-y-6 pb-12">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <FileText size={16} className="text-terminal-muted" />
          <span className="text-terminal-text font-mono text-sm">{filename}</span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${sev.color} ${sev.bg} ${sev.border}`}>
            {analysis.severity}
          </span>
          <span className="text-terminal-muted text-xs font-mono bg-terminal-surface border border-terminal-border px-2 py-1 rounded-lg">
            {analysis.logType}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 border border-terminal-border text-terminal-text text-sm px-4 py-2 rounded-lg hover:border-terminal-accent/50 transition-colors"
          >
            <Download size={14} /> Export Report
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 bg-terminal-accent/10 border border-terminal-accent/30 text-terminal-accent text-sm px-4 py-2 rounded-lg hover:bg-terminal-accent/20 transition-colors"
          >
            <RefreshCw size={14} /> New Analysis
          </button>
        </div>
      </div>

      {/* Summary card */}
      <div className={`p-5 rounded-2xl border ${sev.bg} ${sev.border} ${sev.glow}`}>
        <div className="flex items-start gap-3">
          <Info size={18} className={`${sev.color} mt-0.5 shrink-0`} />
          <div>
            <p className={`text-xs font-mono font-bold uppercase mb-1 ${sev.color}`}>AI Summary</p>
            <p className="text-terminal-text text-sm leading-relaxed">{analysis.summary}</p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Total Lines" value={analysis.totalLines ?? "—"} color="text-terminal-text" />
        <StatCard label="Errors" value={analysis.errorCount ?? 0} color="text-terminal-red" />
        <StatCard label="Warnings" value={analysis.warningCount ?? 0} color="text-terminal-yellow" />
        <StatCard label="Info" value={analysis.infoCount ?? 0} color="text-terminal-green" />
      </div>

      {/* Time range */}
      {(analysis.timeRange?.start || analysis.timeRange?.end) && (
        <div className="flex items-center gap-3 p-4 bg-terminal-surface border border-terminal-border rounded-xl">
          <Clock size={15} className="text-terminal-muted" />
          <div className="flex gap-4 text-sm font-mono">
            <span className="text-terminal-muted">From: <span className="text-terminal-text">{analysis.timeRange.start || "N/A"}</span></span>
            <span className="text-terminal-muted">To: <span className="text-terminal-text">{analysis.timeRange.end || "N/A"}</span></span>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Anomalies */}
        <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-terminal-border">
            <AlertTriangle size={16} className="text-terminal-yellow" />
            <h3 className="font-display font-semibold text-white text-sm">
              Anomalies Detected
            </h3>
            <span className="ml-auto bg-terminal-yellow/10 text-terminal-yellow text-xs font-mono px-2 py-0.5 rounded-full border border-terminal-yellow/20">
              {analysis.anomalies?.length ?? 0}
            </span>
          </div>
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {analysis.anomalies?.length ? (
              analysis.anomalies.map((a, i) => (
                <div key={i} className="bg-terminal-card border border-terminal-border rounded-xl p-4 animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="flex items-center gap-2 mb-2">
                    {ANOMALY_ICONS[a.type] || <AlertTriangle size={14} />}
                    <span className="text-terminal-text text-xs font-semibold">{a.type}</span>
                    <span className="text-terminal-muted text-xs font-mono ml-auto">#{i + 1}</span>
                  </div>
                  <p className="text-terminal-text text-sm mb-2">{a.message}</p>
                  <div className="font-mono text-xs text-terminal-green bg-terminal-bg rounded-lg p-2 mb-2 truncate">
                    {a.line}
                  </div>
                  <div className="space-y-1">
                    <p className="text-terminal-red text-xs"><span className="font-semibold">Impact:</span> {a.impact}</p>
                    <p className="text-terminal-green text-xs"><span className="font-semibold">Fix:</span> {a.fix}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center py-8 text-terminal-muted">
                <CheckCircle size={24} className="text-terminal-green mb-2" />
                <p className="text-sm font-mono">No anomalies detected</p>
              </div>
            )}
          </div>
        </div>

        {/* Patterns + Recommendations */}
        <div className="space-y-4">
          {/* Patterns */}
          <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-terminal-border">
              <TrendingUp size={16} className="text-terminal-purple" />
              <h3 className="font-display font-semibold text-white text-sm">Patterns Found</h3>
            </div>
            <div className="p-4 space-y-2">
              {analysis.patterns?.length ? (
                analysis.patterns.map((p, i) => (
                  <div key={i} className="p-3 bg-terminal-card border border-terminal-border rounded-xl">
                    <p className="text-terminal-purple text-xs font-mono font-semibold mb-1">{p.pattern}</p>
                    <p className="text-terminal-text text-xs">{p.description}</p>
                    <p className="text-terminal-muted text-xs font-mono mt-1">Frequency: {p.frequency}</p>
                  </div>
                ))
              ) : (
                <p className="text-terminal-muted text-sm text-center py-4 font-mono">No patterns detected</p>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-terminal-border">
              <Lightbulb size={16} className="text-terminal-yellow" />
              <h3 className="font-display font-semibold text-white text-sm">Recommendations</h3>
            </div>
            <div className="p-4 space-y-2">
              {analysis.recommendations?.map((r, i) => (
                <div key={i} className="flex gap-3 items-start p-3 bg-terminal-card border border-terminal-border rounded-xl">
                  <span className="text-terminal-yellow font-mono text-xs font-bold shrink-0 mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-terminal-text text-xs leading-relaxed">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Incident Report */}
      <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-terminal-border">
          <FileText size={16} className="text-terminal-accent" />
          <h3 className="font-display font-semibold text-white text-sm">AI Incident Report</h3>
          <span className="ml-auto text-terminal-muted text-xs font-mono">
            Generated {new Date().toLocaleTimeString()}
          </span>
        </div>
        <div className="p-5">
          <p className="text-terminal-text text-sm leading-relaxed font-body">
            {analysis.incidentReport}
          </p>
        </div>
      </div>
    </div>
  );
}
