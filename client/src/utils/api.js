import axios from "axios";

export const analyzeLogFile = async (file) => {
  const formData = new FormData();
  formData.append("logfile", file);
  const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/logs/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const analyzePastedLog = async (logContent) => {
  const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/logs/paste`, { logContent });
  return res.data;
};
