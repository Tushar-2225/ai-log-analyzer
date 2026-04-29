import { useEffect, useState } from "react";

const steps = [
  "Parsing log structure...",
  "Detecting anomalies and patterns...",
  "Running root cause analysis...",
  "Generating incident report...",
  "Finalizing recommendations...",
];

export default function LoadingScreen() {
  const [step, setStep] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStep((s) => (s < steps.length - 1 ? s + 1 : s));
    }, 1800);
    const dotTimer = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "" : d + "."));
    }, 400);
    return () => { clearInterval(stepTimer); clearInterval(dotTimer); };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      {/* Animated rings */}
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-2 border-terminal-accent/20 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-terminal-accent rounded-full animate-spin" />
        <div className="absolute inset-3 border-2 border-transparent border-t-terminal-green rounded-full animate-spin" style={{ animationDuration: "1.5s", animationDirection: "reverse" }} />
        <div className="absolute inset-6 border-2 border-transparent border-t-terminal-purple rounded-full animate-spin" style={{ animationDuration: "2s" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-terminal-accent rounded-full animate-pulse" />
        </div>
      </div>

      <p className="font-display text-2xl text-white font-bold mb-2">
        Analyzing Logs
      </p>
      <p className="text-terminal-accent font-mono text-sm mb-8">
        Gemini AI is processing your data{dots}
      </p>

      {/* Steps */}
      <div className="w-full max-w-sm space-y-2">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-2.5 rounded-lg transition-all duration-500 ${
              i === step
                ? "bg-terminal-accent/10 border border-terminal-accent/30"
                : i < step
                ? "opacity-40"
                : "opacity-20"
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${
              i < step ? "bg-terminal-green" : i === step ? "bg-terminal-accent animate-pulse" : "bg-terminal-border"
            }`} />
            <span className={`text-sm font-mono ${i === step ? "text-terminal-accent" : "text-terminal-muted"}`}>
              {s}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
