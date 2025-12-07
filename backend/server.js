const express = require("express");
const cors = require("cors");
const uploadRoute = require("./routes/uploadRoute");
const analyzeRoute = require("./routes/analyzeRoute");
const mongoose = require("mongoose");
const historyRoute = require("./routes/historyRoute");
const authRoute = require("./routes/authRoute");



const app = express();

// ----------------------
// 🔵 CONNECT TO MONGODB
// ----------------------
mongoose.connect(
  "mongodb+srv://varthuceg_db_user:YeGqA7sL52nxZrlU@cluster0.mdfhm4y.mongodb.net/resumeAnalyzer?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("💚 MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB connection error:", err));


// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/upload", uploadRoute);
app.use("/api/analyze", analyzeRoute);
app.use("/api/history", historyRoute);
app.use("/api/auth", authRoute);

// Test Route
app.get("/ping", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
