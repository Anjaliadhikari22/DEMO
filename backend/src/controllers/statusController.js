const mongoose = require("mongoose");
const { isSmtpConfigured } = require("../config/smtp");

const getHealth = (req, res) => {
  res.json({
    success: true,
    message: "Backend is running",
    environment: process.env.NODE_ENV || "development",
    emailService: isSmtpConfigured ? "configured" : "not_configured",
    services: {
      mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      cloudinary:
        process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET
          ? "configured"
          : "not_configured"
    }
  });
};

const getTestConnection = (req, res) => {
  res.json({
    success: true,
    message: "Frontend connected to backend successfully",
    data: {
      app: "Demo backend",
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = {
  getHealth,
  getTestConnection
};
