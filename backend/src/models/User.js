const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false
    },
    isEmailVerified: {
      type: Boolean,
      default: false
    },
    registerOtp: {
      type: String,
      select: false
    },
    registerOtpExpiresAt: {
      type: Date,
      select: false
    },
    loginOtp: {
      type: String,
      select: false
    },
    loginOtpExpiresAt: {
      type: Date,
      select: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
