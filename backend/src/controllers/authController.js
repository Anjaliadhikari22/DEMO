const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateOtp = require("../utils/generateOtp");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

const OTP_EXPIRES_IN_MINUTES = Number(process.env.OTP_EXPIRES_IN_MINUTES || 10);

const getOtpExpiry = () => {
  return new Date(Date.now() + OTP_EXPIRES_IN_MINUTES * 60 * 1000);
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  isEmailVerified: user.isEmailVerified
});

const buildOtpResponse = ({ message, otp, emailResult }) => {
  const response = {
    success: true,
    message
  };

  if (emailResult?.mode === "console" && process.env.NODE_ENV !== "production") {
    response.devOtp = otp;
    response.message = `${message} Demo OTP: ${otp}`;
  }

  return response;
};

const sendOtpUnavailableResponse = (res, error) => {
  if (error.code !== "EMAIL_SERVICE_UNAVAILABLE") {
    throw error;
  }

  return res.status(503).json({
    success: false,
    message: "Email service is not configured. OTP cannot be sent."
  });
};

const sendOtpEmail = async ({ email, name, otp, purpose }) => {
  const subject =
    purpose === "login" ? "Your login verification OTP" : "Verify your email address";
  const text = `Hi ${name}, your OTP is ${otp}. It will expire in ${OTP_EXPIRES_IN_MINUTES} minutes.`;

  return sendEmail({
    to: email,
    subject,
    text,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <p>Hi ${name},</p>
        <p>Your OTP is:</p>
        <h2 style="letter-spacing: 4px;">${otp}</h2>
        <p>This OTP will expire in ${OTP_EXPIRES_IN_MINUTES} minutes.</p>
      </div>
    `
  });
};

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser?.isEmailVerified) {
      return res.status(409).json({
        success: false,
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const user =
      existingUser ||
      new User({
        email: normalizedEmail
      });

    let emailResult;

    try {
      emailResult = await sendOtpEmail({
        email: normalizedEmail,
        name,
        otp,
        purpose: "register"
      });
    } catch (error) {
      return sendOtpUnavailableResponse(res, error);
    }

    user.name = name;
    user.password = hashedPassword;
    user.registerOtp = hashedOtp;
    user.registerOtpExpiresAt = getOtpExpiry();
    user.isEmailVerified = false;
    await user.save();

    res
      .status(201)
      .json(
        buildOtpResponse({
          message: "Registration successful. OTP sent to your email.",
          otp,
          emailResult
        })
      );
  } catch (error) {
    next(error);
  }
};

const verifyRegisterOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required"
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      "+registerOtp +registerOtpExpiresAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.registerOtp || !user.registerOtpExpiresAt) {
      return res.status(400).json({
        success: false,
        message: "No registration OTP found"
      });
    }

    if (user.registerOtpExpiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired"
      });
    }

    const isOtpValid = await bcrypt.compare(otp, user.registerOtp);

    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP"
      });
    }

    user.isEmailVerified = true;
    user.registerOtp = undefined;
    user.registerOtpExpiresAt = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully",
      token: generateToken(user._id),
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before login"
      });
    }

    const otp = generateOtp();

    let emailResult;

    try {
      emailResult = await sendOtpEmail({
        email: user.email,
        name: user.name,
        otp,
        purpose: "login"
      });
    } catch (error) {
      return sendOtpUnavailableResponse(res, error);
    }

    user.loginOtp = await bcrypt.hash(otp, 10);
    user.loginOtpExpiresAt = getOtpExpiry();
    await user.save();

    res.json(
      buildOtpResponse({
        message: "Login OTP sent to your email",
        otp,
        emailResult
      })
    );
  } catch (error) {
    next(error);
  }
};

const verifyLoginOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required"
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      "+loginOtp +loginOtpExpiresAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.loginOtp || !user.loginOtpExpiresAt) {
      return res.status(400).json({
        success: false,
        message: "No login OTP found"
      });
    }

    if (user.loginOtpExpiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired"
      });
    }

    const isOtpValid = await bcrypt.compare(otp, user.loginOtp);

    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP"
      });
    }

    user.loginOtp = undefined;
    user.loginOtpExpiresAt = undefined;
    await user.save();

    res.json({
      success: true,
      message: "Login verified successfully",
      token: generateToken(user._id),
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res) => {
  res.json({
    success: true,
    user: sanitizeUser(req.user)
  });
};

module.exports = {
  getProfile,
  login,
  register,
  verifyLoginOtp,
  verifyRegisterOtp
};
