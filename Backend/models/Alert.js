const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], required: true, index: true },

    source: { type: mongoose.Schema.Types.Mixed, default: {} },
    destination: { type: mongoose.Schema.Types.Mixed, default: {} },
    timestamp: { type: Date, default: Date.now, index: true },

    ruleId: { type: String },
    status: { type: String, enum: ['active', 'resolved', 'suppressed'], default: 'active' },

    acknowledged: { type: Boolean, default: false, index: true },
    acknowledgedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    acknowledgedAt: { type: Date },

    resolved: { type: Boolean, default: false, index: true },
    resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    resolvedAt: { type: Date },
    
    // Optional free-form detail text added/updated when resolving/closing alerts
    detail: { type: String },
    classification: { type: String },
    trafficDirection: { type: String },
    actionsTaken: {
      firewallBlock: { type: Boolean, default: false },
      networkNotified: { type: Boolean, default: false },
      ipBlacklisted: { type: Boolean, default: false },
    },
    investigation: {
      ipReputation: { type: Boolean, default: false },
      exposureInvestigated: { type: Boolean, default: false },
      evidenceCollected: { type: Boolean, default: false },
    },
    remarks: { type: String },
    triageData: {
      classification: { type: String },
      trafficDirection: { type: String },
      actionsTaken: {
        firewallBlock: { type: Boolean, default: false },
        networkNotified: { type: Boolean, default: false },
        ipBlacklisted: { type: Boolean, default: false },
      },
      investigation: {
        ipReputation: { type: Boolean, default: false },
        exposureInvestigated: { type: Boolean, default: false },
        evidenceCollected: { type: Boolean, default: false },
      },
      remarks: { type: String },
    },
    assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  },
  { timestamps: true }
);

AlertSchema.index({ company_id: 1, timestamp: -1 });

const Alert = mongoose.model('Alert', AlertSchema);

module.exports = { Alert };

