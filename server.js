import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

console.log(
  "🔑 GROQ_API_KEY loaded:",
  process.env.GROQ_API_KEY ? "YES" : "NO"
);

app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Smart AI Backend is running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
