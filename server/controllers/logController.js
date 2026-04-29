const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ── Build the Gemini prompt ──────────────────────────────────────────────────
function buildPrompt(logContent) {
  return `You are an expert DevOps engineer and log analysis specialist. Analyze the following server/application log and provide a structured JSON response.

LOG CONTENT:
\`\`\`
${logContent.slice(0, 8000)}
\`\`\`

Respond ONLY with a valid JSON object (no markdown, no backticks, no extra text) in this exact structure:
{
  "summary": "2-3 sentence high-level summary of what this log represents",
  "severity": "CRITICAL | HIGH | MEDIUM | LOW | INFO",
  "totalLines": <number>,
  "errorCount": <number>,
  "warningCount": <number>,
  "infoCount": <number>,
  "logType": "Apache | Nginx | Node.js | Python | Java | System | Unknown",
  "timeRange": {
    "start": "first timestamp or null",
    "end": "last timestamp or null"
  },
  "anomalies": [
    {
      "type": "Error | Warning | Anomaly | Security",
      "message": "description of the anomaly",
      "line": "the exact or paraphrased log line",
      "impact": "what this could cause",
      "fix": "recommended fix"
    }
  ],
  "patterns": [
    {
      "pattern": "pattern name e.g. Memory Leak, High Error Rate",
      "description": "what the pattern means",
      "frequency": "how often it appears"
    }
  ],
  "recommendations": [
    "Actionable recommendation 1",
    "Actionable recommendation 2",
    "Actionable recommendation 3"
  ],
  "incidentReport": "A 4-6 sentence professional incident report summarizing the findings, impact, root cause hypothesis, and next steps."
}`;
}

// ── Retry with randomized exponential backoff ────────────────────────────────
const COOLDOWN_MS = 30_000; // 30-second cooldown for quota errors

async function retryWithBackoff(fn, { maxRetries = 3, baseDelayMs = 1000 } = {}) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      // ── 429 Quota Exceeded — enforce a 30-second cooldown ──────────────
      const isQuotaError =
        err.status === 429 ||
        err.message?.includes("429") ||
        err.message?.toLowerCase().includes("quota") ||
        err.message?.toLowerCase().includes("rate limit") ||
        err.message?.toLowerCase().includes("resource exhausted");

      if (isQuotaError) {
        if (attempt === maxRetries) {
          throw new Error(
            "AI is resting due to high demand, please try again in 30 seconds."
          );
        }
        console.warn(
          `⏳ Gemini API quota exceeded (429). Cooling down for ${COOLDOWN_MS / 1000}s ` +
          `(attempt ${attempt + 1}/${maxRetries + 1})...`
        );
        await new Promise((resolve) => setTimeout(resolve, COOLDOWN_MS));
        continue;
      }

      // ── 503 Service Unavailable — exponential backoff with jitter ──────
      const isRetryable =
        err.status === 503 ||
        err.message?.includes("503") ||
        err.message?.toLowerCase().includes("overloaded") ||
        err.message?.toLowerCase().includes("high demand") ||
        err.message?.toLowerCase().includes("service unavailable");

      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }

      // Randomized exponential backoff: baseDelay * 2^attempt * (0.5–1.5 jitter)
      const jitter = 0.5 + Math.random();
      const delay = baseDelayMs * Math.pow(2, attempt) * jitter;
      console.warn(
        `⚠️  Gemini API returned 503 (attempt ${attempt + 1}/${maxRetries + 1}). ` +
        `Retrying in ${Math.round(delay)}ms...`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

// ── Core analysis function ───────────────────────────────────────────────────
async function runAnalysis(logContent) {
  if (!logContent || logContent.trim().length < 10) {
    throw new Error("Log content is too short or empty.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const result = await retryWithBackoff(async () => {
    return await model.generateContent(buildPrompt(logContent));
  });

  const text = result.response.text();

  // Strip any accidental markdown fences
  const clean = text.replace(/```json|```/g, "").trim();

  let parsed;
  try {
    parsed = JSON.parse(clean);
  } catch {
    throw new Error("AI returned invalid JSON. Please try again.");
  }

  return parsed;
}

// ── Controllers ──────────────────────────────────────────────────────────────

// Handle file upload
const analyzeLog = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }
    const logContent = req.file.buffer.toString("utf-8");
    const analysis = await runAnalysis(logContent);
    res.json({ success: true, filename: req.file.originalname, analysis });
  } catch (err) {
    console.error("analyzeLog error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// Handle pasted text
const analyzePasted = async (req, res) => {
  try {
    const { logContent } = req.body;
    if (!logContent) {
      return res.status(400).json({ error: "No log content provided." });
    }
    const analysis = await runAnalysis(logContent);
    res.json({ success: true, filename: "pasted-log.txt", analysis });
  } catch (err) {
    console.error("analyzePasted error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { analyzeLog, analyzePasted };

