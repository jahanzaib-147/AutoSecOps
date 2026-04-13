const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema(
  {
    byUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    notes: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const AskAiMlSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    input: { type: mongoose.Schema.Types.Mixed, default: {} },
    usedLogIds: { type: [mongoose.Schema.Types.ObjectId], default: [] },
    model: { type: String },
    output: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['completed', 'failed'], required: true },
    error: { type: String },
    feedback: { type: [FeedbackSchema], default: [] },
  },
  { timestamps: true }
);

AskAiMlSchema.index({ company_id: 1, createdAt: -1 });

const AskAiMl = mongoose.model('AskAiMl', AskAiMlSchema);

module.exports = { AskAiMl };

