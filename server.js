import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRouters from "./routes/users.js";
import cors from "cors";

dotenv.config(); // <- MUST be here BEFORE using process.env

const app = express(); // <- express app initialized first

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/users", userRouters);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Mongoose connect AFTER dotenv and express
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection error:", err));

console.log("MONGO_URI:", process.env.MONGO_URI);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
