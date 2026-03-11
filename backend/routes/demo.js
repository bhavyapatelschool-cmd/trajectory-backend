const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const DemoRequest = require('../models/DemoRequest');
const { sendDemoConfirmationEmail, sendDemoInternalNotification } = require('../config/email');

// ─── POST /api/demo ───────────────────────────────────────────────────────────
router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('company').notEmpty().withMessage('Company is required'),
  body('role').notEmpty().withMessage('Role is required'),
  body('preferredDate').notEmpty().withMessage('Preferred date is required'),
  body('preferredTime').notEmpty().withMessage('Preferred time is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, company, role, preferredDate, preferredTime, notes } = req.body;

    // Save to database
    const demoRequest = await DemoRequest.create({
      name,
      email,
      company,
      role,
      preferredDate: new Date(preferredDate),
      preferredTime,
      notes,
    });

    // Send confirmation email to user (non-blocking)
    sendDemoConfirmationEmail(email, name, preferredDate, preferredTime)
      .catch(err => console.error('Demo confirmation email error:', err));

    // Notify your team (non-blocking)
    sendDemoInternalNotification({ name, email, company, role, preferredDate, preferredTime, notes })
      .catch(err => console.error('Demo internal notification error:', err));

    res.status(201).json({
      success: true,
      message: 'Demo scheduled successfully! Check your email for confirmation.',
      data: { id: demoRequest._id },
    });
  } catch (error) {
    console.error('Demo request error:', error);
    res.status(500).json({ success: false, message: 'Server error, please try again' });
  }
});

module.exports = router;
