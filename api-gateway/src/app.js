import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { globalLimiter } from "./middleware/rateLimiter.js";
import registerProxyRoutes from "./routes/proxy.js";

dotenv.config();

const app = express();

// ── Global Middleware ──────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
// ⚠️ Do NOT add express.json() here — it would consume the request body
// stream before http-proxy-middleware can forward it to the downstream service.
app.use(globalLimiter);

// ── Health Check ───────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "api-gateway" });
});

// ── Proxy Routes ───────────────────────────────────────
registerProxyRoutes(app);

// ── 404 Fallback ───────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

export default app;
