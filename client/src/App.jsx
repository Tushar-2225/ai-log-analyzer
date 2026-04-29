import { useState } from "react";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import UploadPanel from "./components/UploadPanel";
import AnalysisReport from "./components/AnalysisReport";
import LoadingScreen from "./components/LoadingScreen";

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [filename, setFilename] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResult = (data) => {
    setAnalysis(data.analysis);
    setFilename(data.filename);
  };

  const handleReset = () => {
    setAnalysis(null);
    setFilename("");
  };

  return (
    <div className="min-h-screen grid-bg scanline">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#131c2e",
            color: "#c8d8f0",
            border: "1px solid #1e2d45",
            fontFamily: '"DM Sans", sans-serif',
          },
        }}
      />
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <LoadingScreen />
        ) : analysis ? (
          <AnalysisReport
            analysis={analysis}
            filename={filename}
            onReset={handleReset}
          />
        ) : (
          <UploadPanel
            onResult={handleResult}
            setLoading={setLoading}
          />
        )}
      </main>
    </div>
  );
}
