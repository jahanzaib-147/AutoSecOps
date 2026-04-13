const nodemailer = require('nodemailer');

const createTransporter = () => {
  // Use environment variables for SMTP configuration
  // For standard Gmail: SERVICE=gmail, USER=your@gmail.com, PASS=your-app-password
  // If not provided, it will log to console in development
  
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return {
      sendMail: async (options) => {
        console.log('--- EMAIL MOCK (No SMTP configured) ---');
        console.log('To:', options.to);
        console.log('Subject:', options.subject);
        console.log('Body:', options.text || options.html);
        console.log('---------------------------------------');
        return { messageId: 'mock-id' };
      }
    };
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const transporter = createTransporter();

/**
 * Sends an email notification
 * @param {Object} options 
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text content
 * @param {string} options.html - HTML content (optional)
 */
async function sendEmail({ to, subject, text, html }) {
  try {
    const info = await transporter.sendMail({
      from: `"Auto-SecOops SIEM" <${process.env.SMTP_USER || 'siem-alerts@system.local'}>`,
      to,
      subject,
      text,
      html,
    });
    console.log('Email sent: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Failed to send email:', error);
    // Don't throw error to prevent breaking the main flow
  }
}

/**
 * Notify analyst about a new assignment
 */
async function notifyAssignment(analyst, alert) {
  const subject = `[ASSIGNED] New Alert Assignment: ${alert.title}`;
  const text = `Hi ${analyst.name},\n\nYou have been assigned a new security alert in Auto-SecOops SIEM.\n\nAlert Title: ${alert.title}\nSeverity: ${alert.severity.toUpperCase()}\n\nPlease login to the dashboard to investigate.\n\nBest regards,\nSIEM System`;
  
  return sendEmail({ to: analyst.email, subject, text });
}

/**
 * Notify admin about a critical alert
 */
async function notifyCriticalAlert(adminEmail, alert) {
  const subject = `[CRITICAL] Security Alert Triggered: ${alert.title}`;
  const text = `A critical security alert has been triggered: ${alert.title}\n\nDescription: ${alert.description}\nSource: ${JSON.stringify(alert.source)}\n\nPlease investigate immediately.\n\nAuto-SecOops Alert Engine`;
  
  return sendEmail({ to: adminEmail, subject, text });
}

module.exports = {
  sendEmail,
  notifyAssignment,
  notifyCriticalAlert
};
