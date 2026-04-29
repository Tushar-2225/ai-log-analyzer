# 🔍 LogSense AI — Intelligent Log Analyzer

> An AI-powered full stack web application that analyzes server and application logs in real-time using Google Gemini AI — detecting anomalies, identifying patterns, suggesting root causes, and generating professional incident reports.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat&logo=node.js)
![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-4285F4?style=flat&logo=google)
![Deployed](https://img.shields.io/badge/Deployed-Live-00d4ff?style=flat)

---

## ✨ Features

- 📁 **File Upload** — Drag & drop .log, .txt, .out, .err files (up to 5MB)
- ✍️ **Paste & Analyze** — Paste raw log content directly
- 🤖 **AI Analysis** — Gemini AI detects errors, warnings, anomalies, and patterns
- 📊 **Visual Dashboard** — Severity scores, error counts, time ranges, pattern detection
- 🚨 **Anomaly Cards** — Each anomaly shows impact + recommended fix
- 📝 **Incident Report** — Auto-generated professional incident report
- 📥 **Export** — Download the full analysis as a .txt report
- 🔒 **Secure** — Logs never stored, rate limiting enabled

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS        |
| Backend    | Node.js, Express.js                 |
| AI Engine  | Google Gemini 1.5 Flash API         |
| File Upload| Multer (memory storage)             |
| Deployment | Vercel (frontend) + Render (backend)|

---

## 📁 Project Structure

```
ai-log-analyzer/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx         # Top navigation
│   │   │   ├── UploadPanel.jsx    # File upload & paste interface
│   │   │   ├── AnalysisReport.jsx # Full results dashboard
│   │   │   └── LoadingScreen.jsx  # Animated loading state
│   │   ├── utils/
│   │   │   └── api.js             # Axios API calls
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                    # Node.js backend
    ├── controllers/
    │   └── logController.js       # Gemini AI integration & logic
    ├── routes/
    │   └── logRoutes.js           # API route definitions
    ├── index.js                   # Express server entry point
    └── .env.example
```

---

## 🚀 Local Setup (Step by Step)

### Prerequisites
- Node.js v18+ installed
- Google Gemini API key (free at https://aistudio.google.com)

---

### Step 1 — Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-log-analyzer.git
cd ai-log-analyzer
```

---

### Step 2 — Setup the Backend

```bash
cd server
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Open `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

✅ Backend running at `http://localhost:5000`

---

### Step 3 — Setup the Frontend

Open a new terminal:
```bash
cd client
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Start the frontend:
```bash
npm run dev
```

✅ Frontend running at `http://localhost:5173`

---

### Step 4 — Test it!

1. Open `http://localhost:5173`
2. Click **"Paste Log"** tab
3. Click **"Load sample log"**
4. Click **"Analyze"**
5. See the full AI-powered analysis report!

---

## 🌐 Deployment Guide

### Deploy Backend to Render (Free)

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo → Select the `server` folder
4. Set these:
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
5. Add Environment Variables:
   - `GEMINI_API_KEY` = your key
   - `CLIENT_URL` = your Vercel frontend URL (add after deploying frontend)
6. Deploy! Copy your Render URL (e.g., `https://logsense-api.onrender.com`)

---

### Deploy Frontend to Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo → Set **Root Directory** to `client`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://your-render-url.onrender.com/api`
4. Deploy! 🎉

---

## 📡 API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | `/health`          | Health check             |
| POST   | `/api/logs/upload` | Analyze uploaded log file|
| POST   | `/api/logs/paste`  | Analyze pasted log text  |

### Sample Request — Paste
```json
POST /api/logs/paste
{
  "logContent": "2024-01-15 08:07:22 ERROR Cannot connect to Redis: ECONNREFUSED"
}
```

### Sample Response
```json
{
  "success": true,
  "filename": "pasted-log.txt",
  "analysis": {
    "summary": "The log shows a Redis connection failure...",
    "severity": "HIGH",
    "totalLines": 13,
    "errorCount": 6,
    "warningCount": 3,
    "infoCount": 4,
    "anomalies": [...],
    "patterns": [...],
    "recommendations": [...],
    "incidentReport": "..."
  }
}
```

---

## 🔒 Security Features

- ✅ Rate limiting (50 requests / 15 minutes)
- ✅ File type validation (.log, .txt, .out, .err only)
- ✅ File size limit (5MB max)
- ✅ No log data stored — processed in memory only
- ✅ CORS configured for specific frontend origin
- ✅ Environment variables for all secrets

---

## 🧠 How the AI Works

1. Log content is sent to **Gemini 1.5 Flash** with a structured prompt
2. The prompt instructs Gemini to act as a DevOps expert
3. Gemini returns a structured **JSON response** with:
   - Severity classification
   - Anomaly detection with root cause & fix
   - Pattern identification
   - Professional incident report
4. The JSON is parsed and rendered as a visual dashboard

---

## 💡 Future Enhancements

- [ ] MongoDB integration to save analysis history
- [ ] User authentication with JWT
- [ ] Support for cloud log streams (AWS CloudWatch, GCP Logging)
- [ ] Multi-file batch analysis
- [ ] Email incident report delivery
- [ ] Webhook alerts for critical severity

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [yourprofile](https://linkedin.com/in/yourprofile)

---

## 📄 License

MIT License — free to use and modify.
