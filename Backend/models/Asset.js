const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    ip: {
      type: String,
      required: false,
      trim: true,
      match: [/^((([0-9]{1,3}\.){3}[0-9]{1,3})|([a-fA-F0-9:]+))$/, 'Invalid IP address'],
    },
    hostname: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    description: { type: String, default: '' },
    status: { type: String, enum: ['active', 'inactive', 'decommissioned'], default: 'active' },
  },
  { timestamps: true }
);

AssetSchema.index({ company_id: 1, name: 1 }, { unique: true });

module.exports = mongoose.model('Asset', AssetSchema);
