require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const logRoutes = require("./routes/logRoutes");

const app = express();
const PORT = process.env.PORT || 8080;

// ── Health check (before all middleware — lets probes through instantly) ──────
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "AI Log Analyzer API is running",
    port: PORT,
    uptime: Math.floor(process.uptime()) + "s",
  });
});

// ── Rate limiting ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50,
  message: { error: "Too many requests, please try again later." },
});

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: [ 'http://localhost:5173', /\.vercel\.app$/ ] }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/api", limiter);

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/logs", logRoutes);

// ── 404 catch-all ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// ── Global error handler (must be last — 4 params) ──────────────────────────
app.use((err, req, res, next) => {
  const timestamp = new Date().toISOString();
  // Simplified error log to prevent leaking stack traces or sensitive data
  console.error(`[${timestamp}] Unhandled error on ${req.method} ${req.originalUrl} - ${err.message}`);

  const statusCode = err.status || err.statusCode || 500;
  res.status(statusCode).json({
    error: "Something went wrong!",
    message: process.env.NODE_ENV === "production"
      ? "An internal error occurred."
      : err.message,
  });
});

// ── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`❤️  Health check: http://localhost:${PORT}/health`);
});

