const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, unique: true },
    notifications: {
      emailEnabled: { type: Boolean, default: false },
      criticalOnly: { type: Boolean, default: true },
      digestFrequency: { type: String, enum: ['daily', 'weekly', 'none'], default: 'none' },
    },
    security: {
      mfaRequired: { type: Boolean, default: false },
      sessionTimeout: { type: Number, default: 60 }, // minutes
    },
    retention: {
      logDays: { type: Number, default: 30 },
      alertDays: { type: Number, default: 90 },
    },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Setting = mongoose.model('Setting', SettingSchema);

module.exports = { Setting };
