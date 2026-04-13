const mongoose = require('mongoose');

const ConditionSchema = new mongoose.Schema(
  {
    field: { type: String, required: true },
    operator: { type: String, enum: ['equals', 'contains', 'regex', 'greater_than', 'less_than'], required: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { _id: false }
);

const RuleSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], required: true },
    isEnabled: { type: Boolean, default: true, index: true },
    
    conditions: { type: [ConditionSchema], required: true },
    
    threshold: { type: Number, default: 1, min: 1 },
    timeWindow: { type: Number, default: 60, min: 1 }, // in seconds

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    lastTriggeredAt: { type: Date }
  },
  { timestamps: true }
);

RuleSchema.index({ company_id: 1, isEnabled: 1 });

const Rule = mongoose.model('Rule', RuleSchema);

module.exports = { Rule };
