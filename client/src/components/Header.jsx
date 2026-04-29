import { Activity, Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-terminal-border bg-terminal-surface/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 bg-terminal-accent/10 border border-terminal-accent/30 rounded-lg flex items-center justify-center glow-accent">
              <Activity size={18} className="text-terminal-accent" />
            </div>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-terminal-green rounded-full animate-pulse" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-white leading-none">
              Log<span className="text-terminal-accent">Sense</span>
            </h1>
            <p className="text-terminal-muted text-xs font-mono mt-0.5">
              AI-Powered Log Analyzer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-terminal-green/10 border border-terminal-green/30 rounded-full px-3 py-1.5">
          <Zap size={12} className="text-terminal-green" />
          <span className="text-terminal-green text-xs font-mono font-medium">
            Gemini AI Active
          </span>
        </div>
      </div>
    </header>
  );
}
