const express = require("express");
const router = express.Router();
const multer = require("multer");
const { analyzeLog, analyzePasted } = require("../controllers/logController");

// Multer config — store in memory, max 5MB
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [".log", ".txt", ".out", ".err"];
    const ext = "." + file.originalname.split(".").pop().toLowerCase();
    if (allowed.includes(ext) || file.mimetype === "text/plain") {
      cb(null, true);
    } else {
      cb(new Error("Only .log, .txt, .out, .err files are allowed"));
    }
  },
});

// POST /api/logs/upload  — file upload
router.post("/upload", upload.single("logfile"), analyzeLog);

// POST /api/logs/paste   — pasted text
router.post("/paste", analyzePasted);

module.exports = router;
