import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import dotenv from "dotenv";
import orderRoutes from "./routes/orderRoutes.js";
import { connectDB, onExitCloseDB } from "./db.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());
app.use(compression());
app.use(morgan("tiny"));

app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));

app.use("/api/orders", orderRoutes);

// 404
app.use((req, res) => res.status(404).json({ error: "Not found" }));

// Error handler (Express 5)
app.use((err, _req, res, _next) => {
  console.error("❌", err);
  res.status(500).json({ error: "Server error", detail: err.message });
});

const PORT = process.env.PORT || 4000;

// Start server only after DB is connected
(async () => {
  await connectDB(process.env.MONGODB_URI);
  onExitCloseDB();
  app.listen(PORT, () => console.log(`✅ API on http://localhost:${PORT}`));
})();
