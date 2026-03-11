const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Lead = require('../models/Lead');
const { sendWelcomeEmail, sendContactSalesNotification } = require('../config/email');

// ─── POST /api/leads/dashboard ────────────────────────────────────────────────
// Dashboard trial / Get Started signup
router.post('/dashboard', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('company').notEmpty().withMessage('Company is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, company, industry, goals } = req.body;

    // Check for duplicate
    const existing = await Lead.findOne({ email, type: 'dashboard_trial' });
    if (existing) {
      return res.status(400).json({ success: false, message: 'This email is already registered for a dashboard trial' });
    }

    const lead = await Lead.create({
      name,
      email,
      company,
      industry,
      goals,
      type: 'dashboard_trial',
    });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email, name)
      .catch(err => console.error('Dashboard welcome email error:', err));

    res.status(201).json({
      success: true,
      message: 'Dashboard access requested! Check your email for login credentials.',
      data: { id: lead._id },
    });
  } catch (error) {
    console.error('Dashboard lead error:', error);
    res.status(500).json({ success: false, message: 'Server error, please try again' });
  }
});

// ─── POST /api/leads/contact ──────────────────────────────────────────────────
// Contact Sales form
router.post('/contact', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('company').notEmpty().withMessage('Company is required'),
  body('message').notEmpty().withMessage('Message is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, company, phone, companySize, message } = req.body;

    const lead = await Lead.create({
      name,
      email,
      company,
      phone,
      companySize,
      message,
      type: 'contact_sales',
    });

    // Notify your team (non-blocking)
    sendContactSalesNotification({ name, email, company, phone, companySize, message })
      .catch(err => console.error('Contact sales notification error:', err));

    res.status(201).json({
      success: true,
      message: 'Message sent! Our sales team will contact you within 24 hours.',
      data: { id: lead._id },
    });
  } catch (error) {
    console.error('Contact sales error:', error);
    res.status(500).json({ success: false, message: 'Server error, please try again' });
  }
});

module.exports = router;
