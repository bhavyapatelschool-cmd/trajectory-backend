const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ─── Email Templates ─────────────────────────────────────────────────────────

const sendWelcomeEmail = async (to, name) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Welcome to Trajectory!',
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f1f5f9; padding: 40px; border-radius: 16px;">
        <h1 style="color: #818cf8;">Welcome to Trajectory, ${name}! 🚀</h1>
        <p style="color: #94a3b8;">You're now part of the intelligence infrastructure for strategic teams.</p>
        <p style="color: #94a3b8;">Your account is being set up. You'll receive your dashboard access details shortly.</p>
        <a href="${process.env.FRONTEND_URL}" style="display: inline-block; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 600; margin-top: 20px;">
          Visit Trajectory →
        </a>
        <p style="color: #475569; margin-top: 30px; font-size: 14px;">The Trajectory Team</p>
      </div>
    `,
  });
};

const sendDemoConfirmationEmail = async (to, name, date, time) => {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Your Trajectory Demo is Scheduled!',
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f1f5f9; padding: 40px; border-radius: 16px;">
        <h1 style="color: #818cf8;">Demo Scheduled! 🗓️</h1>
        <p style="color: #94a3b8;">Hi ${name}, your demo with the Trajectory team has been received.</p>
        <div style="background: #1e293b; border-radius: 12px; padding: 24px; margin: 24px 0; border-left: 4px solid #6366f1;">
          <p style="margin: 0; color: #94a3b8;"><strong style="color: #f1f5f9;">Date:</strong> ${formattedDate}</p>
          <p style="margin: 8px 0 0; color: #94a3b8;"><strong style="color: #f1f5f9;">Time:</strong> ${time}</p>
        </div>
        <p style="color: #94a3b8;">Our team will send you a calendar invite and meeting link shortly.</p>
        <p style="color: #475569; margin-top: 30px; font-size: 14px;">The Trajectory Team</p>
      </div>
    `,
  });
};

const sendDemoInternalNotification = async (data) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_USER,
    subject: `🆕 New Demo Request: ${data.company}`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background: #f8fafc; border-radius: 12px;">
        <h2>New Demo Request</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; color: #64748b;">Name</td><td style="padding: 8px; font-weight: 600;">${data.name}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Email</td><td style="padding: 8px;">${data.email}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Company</td><td style="padding: 8px;">${data.company}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Role</td><td style="padding: 8px;">${data.role}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Date</td><td style="padding: 8px;">${data.preferredDate}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Time</td><td style="padding: 8px;">${data.preferredTime}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Notes</td><td style="padding: 8px;">${data.notes || 'None'}</td></tr>
        </table>
      </div>
    `,
  });
};

const sendContactSalesNotification = async (data) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_USER,
    subject: `🆕 New Sales Lead: ${data.company}`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background: #f8fafc; border-radius: 12px;">
        <h2>New Contact Sales Submission</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; color: #64748b;">Name</td><td style="padding: 8px; font-weight: 600;">${data.name}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Email</td><td style="padding: 8px;">${data.email}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Company</td><td style="padding: 8px;">${data.company}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Phone</td><td style="padding: 8px;">${data.phone}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Company Size</td><td style="padding: 8px;">${data.companySize}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Message</td><td style="padding: 8px;">${data.message}</td></tr>
        </table>
      </div>
    `,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendDemoConfirmationEmail,
  sendDemoInternalNotification,
  sendContactSalesNotification,
};
