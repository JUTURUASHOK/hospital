import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";

dotenv.config(); // Load .env file

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/appointments", appointmentRoutes);

// Server start
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(🚀 Server running on port ${PORT}));