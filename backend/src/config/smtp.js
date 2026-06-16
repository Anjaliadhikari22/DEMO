const nodemailer = require("nodemailer");

const requiredSmtpEnv = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "SMTP_FROM"];

const missingSmtpEnv = requiredSmtpEnv.filter((key) => !process.env[key]);
const isSmtpConfigured = missingSmtpEnv.length === 0;

if (!isSmtpConfigured) {
  console.warn(
    `SMTP is not configured. Missing: ${missingSmtpEnv.join(
      ", "
    )}. Email OTP APIs will return 503 until SMTP env variables are added.`
  );
}

const createTransporter = () => {
  if (!isSmtpConfigured) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT);

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

const transporter = createTransporter();

const verifySmtpSafely = async () => {
  if (!transporter) {
    console.warn("SMTP verification skipped because SMTP is not configured.");
    return false;
  }

  try {
    await transporter.verify();
    console.log("SMTP connection verified.");
    return true;
  } catch (error) {
    console.warn(`SMTP verification failed: ${error.message}`);
    return false;
  }
};

module.exports = {
  isSmtpConfigured,
  missingSmtpEnv,
  transporter,
  verifySmtpSafely
};
