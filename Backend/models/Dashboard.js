const mongoose = require('mongoose');

const DashboardSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    widgets: { type: [mongoose.Schema.Types.Mixed], default: [] },
    layout: { type: mongoose.Schema.Types.Mixed, default: {} },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    savedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

DashboardSchema.index({ company_id: 1, updatedAt: -1 });

const Dashboard = mongoose.model('Dashboard', DashboardSchema);

module.exports = { Dashboard };

