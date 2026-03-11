const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  company: {
    type: String,
    required: [true, 'Company is required'],
    trim: true,
  },
  // Dashboard trial fields
  industry: {
    type: String,
    enum: ['tech', 'finance', 'healthcare', 'retail', 'manufacturing', 'other'],
  },
  goals: {
    type: String,
    trim: true,
  },
  // Contact sales fields
  phone: {
    type: String,
    trim: true,
  },
  companySize: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
  },
  message: {
    type: String,
    trim: true,
  },
  // Type of lead
  type: {
    type: String,
    enum: ['dashboard_trial', 'contact_sales'],
    required: true,
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'qualified', 'converted', 'lost'],
    default: 'new',
  },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
