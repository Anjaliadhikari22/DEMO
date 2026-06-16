require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const statusRoutes = require("./routes/statusRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

const allowedOrigins = [
  process.env.FRONTEND_URL,
  ...(process.env.CORS_ORIGINS || "").split(",")
]
  .filter(Boolean)
  .map((origin) => origin.trim());

const isLocalDevOrigin = (origin) => {
  return process.env.NODE_ENV !== "production" && /^http:\/\/localhost:\d+$/.test(origin);
};

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || isLocalDevOrigin(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Demo backend API is running"
  });
});

app.use("/api", statusRoutes);
app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

app.use(errorMiddleware);

module.exports = app;
