# AI-Powered Log Analyzer

> A full-stack tool using Google Gemini Pro to identify root causes in system logs. Built for the Cognizant Ace Team program.

## Live Demo & Links
- **Frontend (Vercel)**: https://ai-log-analyzer-swart.vercel.app/
- **Backend (Render)**: https://ai-log-analyzer-q7hj.onrender.com

## Key Features
- **Real-time log file parsing and AI analysis**: Effortlessly upload application or server logs and get instant architectural root-cause insights.
- **Production-ready error handling and rate limiting**: Hardened against high-volume requests and robustly mitigates third-party API quotas.
- **Monorepo architecture**: Cleanly separated front-end using Vite (React) and back-end using Express.

## Tech Stack
- **Node.js** & **Express** - Backend server and API handling
- **React** & **Vite** - High-performance frontend UI
- **Google Generative AI (Gemini)** - LLM log processing and insight generation
- **Axios** - Network requests

## Architecture Flow
```mermaid
graph LR
    A[Log File] -->|Upload via UI| B[React UI]
    B -->|Axios POST Request| C[Express Server]
    C -->|Secure Prompting| D[Gemini API]
    D -->|Parsed Analysis| C
    C -->|JSON Payload| B
    B -->|Rendered Insights| E[User]
```
*(Flow: Log File → React UI → Express Server → Gemini API → Response)*

## Local Setup Instructions

### Prerequisites
- Node.js (v18+)

### Installation
From the root directory, install all dependencies for both the client and the server using our built-in script:
```bash
npm run install:all
```

### Running the Application Locally
Start the backend server (runs on port `8080` by default):
```bash
npm run dev:server
```

In a new terminal window, start the frontend Vite client:
```bash
npm run dev:client
```

## Environment Variables
To run this project locally, you will need to define the following environment variables. Example files (`.env.example`) are provided in both directories.

**`server/.env`**:
- `GEMINI_API_KEY`: Your secure Google Gemini API Key.
- `PORT`: Server port (Default is `8080`).

**`client/.env`**:
- `VITE_API_URL`: The base URL pointing to the backend API (e.g., `http://localhost:8080`).
