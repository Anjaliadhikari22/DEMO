const { transporter } = require("../config/smtp");

const createEmailServiceError = (message) => {
  const error = new Error(message);
  error.statusCode = 503;
  error.code = "EMAIL_SERVICE_UNAVAILABLE";
  return error;
};

const sendEmail = async ({ to, subject, text, html }) => {
  if (!transporter) {
    throw createEmailServiceError("Email service is not configured");
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      text,
      html
    });

    return {
      delivered: true,
      mode: "smtp"
    };
  } catch (error) {
    console.error(`Email send failed: ${error.message}`);
    throw createEmailServiceError("Email service is not configured. Please contact admin.");
  }
};

module.exports = sendEmail;
