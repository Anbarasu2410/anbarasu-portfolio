import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import profileRouter from "./routes/profile.js";
import contactRouter from "./routes/contact.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "https://anbarasu2410.github.io",
  "http://localhost:5173",
];
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) cb(null, true);
    else cb(new Error("Not allowed by CORS"));
  }
}));
app.use(express.json());

// Routes
app.use("/api/profile", profileRouter);
app.use("/api/contact", contactRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Portfolio API running" });
});

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
