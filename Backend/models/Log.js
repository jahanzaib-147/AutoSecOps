const mongoose = require('mongoose');

const EndpointSchema = new mongoose.Schema(
  {
    ip: { type: String, trim: true },
    hostname: { type: String, trim: true },
    port: { type: Number },
    country: { type: String, trim: true },
    city: { type: String, trim: true },
    asn: { type: String, trim: true },
    organization: { type: String, trim: true },
    service: { type: String, trim: true },
  },
  { _id: false }
);

const EventSchema = new mongoose.Schema(
  {
    type: { type: String, trim: true },
    description: { type: String, trim: true },
    category: { type: String, trim: true },
    subCategory: { type: String, trim: true },
    id: { type: Number },           // Windows Event ID (e.g. 4624, 5157, 20001)
    mitreTactic: { type: String, trim: true },
  },
  { _id: false }
);

const LogSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },

    timestamp: { type: Date, required: true, index: true },
    severity: { type: String, required: true, enum: ['critical', 'high', 'medium', 'low'], index: true },

    source: { type: EndpointSchema, default: {} },
    destination: { type: EndpointSchema, default: {} },
    event: { type: EventSchema, default: {} },

    protocol: { type: String, trim: true },
    message: { type: String, required: true },
    ruleId: { type: String, trim: true },
    ruleMessage: { type: String, trim: true },

    tags: { type: [String], default: [] },
    correlationId: { type: String, trim: true },
    rawData: { type: mongoose.Schema.Types.Mixed },

    ingestedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

LogSchema.index({ company_id: 1, timestamp: -1 });

const Log = mongoose.model('Log', LogSchema);

module.exports = { Log };

