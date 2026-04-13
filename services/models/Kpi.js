const mongoose = require('mongoose');

const KpiSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    field: { type: String, required: true, trim: true },
    aggregation: { type: String, required: true, enum: ['count', 'sum', 'avg', 'min', 'max', 'distinct'] },
    filters: { type: [mongoose.Schema.Types.Mixed], default: [] },
    groupBy: { type: String, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

KpiSchema.index({ company_id: 1, createdAt: -1 });

const Kpi = mongoose.model('Kpi', KpiSchema);

module.exports = { Kpi };

