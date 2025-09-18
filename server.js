import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ESM-friendly __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve your frontend from /public
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.get("/api/ping", (_req, res) => res.json({ ok: true, ts: Date.now() }));
app.post("/chat", (req, res) => {
  const { message } = req.body || {};
  res.json({ reply: `You said: ${message || ""}` });
});

// (Optional) SPA fallback
// app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
