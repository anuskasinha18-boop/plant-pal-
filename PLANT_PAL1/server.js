import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(process.env.PORT, () => {
  console.log(`🌿 Plant Pal server running on port ${process.env.PORT}`);
});


dotenv.config();
connectDB();



// For __dirname compatibility in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/auth", authRoutes);

// Default route (registration page)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌿 Plant Pal server running on port ${PORT}`));
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully!" });
});
import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);
app.listen(4000, () => {
  console.log("Server running on port 4000");
});


