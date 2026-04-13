const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    ingestionApiKeyHash: { type: String, required: true },

    // Encrypted plaintext ingestion key so admins can download a .bat.
    ingestionApiKeyEnc: { type: String, required: true },
    ingestionApiKeyEncMeta: {
      iv: { type: String, required: true },
      tag: { type: String, required: true },
    },
    ingestionKeyUpdatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Company = mongoose.model('Company', CompanySchema);

module.exports = { Company };

