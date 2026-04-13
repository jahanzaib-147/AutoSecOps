const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    timeRange: { type: String }, // e.g., '24h', '7d'
    filters: { type: mongoose.Schema.Types.Mixed },
    stats: {
      logCount: { type: Number, default: 0 },
      alertCount: { type: Number, default: 0 },
      criticalCount: { type: Number, default: 0 },
    },
    status: { type: String, enum: ['generating', 'completed', 'failed'], default: 'completed' },
    fileUrl: { type: String }, // Optional if we store files
  },
  { timestamps: true }
);

ReportSchema.index({ company_id: 1, createdAt: -1 });

const Report = mongoose.model('Report', ReportSchema);

module.exports = { Report };
