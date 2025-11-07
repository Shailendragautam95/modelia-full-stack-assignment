import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import generationRoutes from "./routes/generations";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// 🔹 Routes
app.use("/auth", authRoutes);
app.use("/generations", generationRoutes);

// 🔹 Health check (optional)
app.get("/", (req, res) => res.send("Backend is running!"));

// 🔹 Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
