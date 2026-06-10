const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    roleKey: { type: String, required: true, enum: ['admin', 'l1_analyst', 'l2_analyst', 'l3_analyst'], index: true },
    name: { type: String, required: true },
    permissionKeys: { type: [String], required: true, default: [] },
  },
  { timestamps: true }
);

RoleSchema.index({ company_id: 1, roleKey: 1 }, { unique: true });

const Role = mongoose.model('Role', RoleSchema);

module.exports = { Role };

