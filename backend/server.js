const express = require("express");
const cors = require("cors");
require("dotenv").config();

// 🔥 Just importing firebase initializes it
require("./src/config/firebase");

// ROUTES IMPORT
const jobRoutes = require("./src/routes/jobRoutes");
const authRoutes = require("./src/routes/authRoutes");
const applicationRoutes = require("./src/routes/applicationRoutes");

const app = express();

// ✅ CORS CONFIG
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
      "http://localhost:5175",
      "http://127.0.0.1:5175",
      "http://localhost:5176",
      "http://127.0.0.1:5176",
      "https://www.stackcart.in",
    ],
    credentials: true,
  })
);

app.use(express.json());

// 👉 ROUTES
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/application", applicationRoutes);

// 👉 TEST ROUTE
app.get("/", (req, res) => {
  res.send("StackCart Career Backend Running");
});

// 👉 START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});