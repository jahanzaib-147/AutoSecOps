const mongoose = require('mongoose');

const TicketMessageSchema = new mongoose.Schema(
  {
    fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const SupportTicketSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['open', 'in_progress', 'closed'], default: 'open', index: true },
    messages: { type: [TicketMessageSchema], default: [] },
  },
  { timestamps: true }
);

SupportTicketSchema.index({ company_id: 1, status: 1, createdAt: -1 });

const SupportTicket = mongoose.model('SupportTicket', SupportTicketSchema);

module.exports = { SupportTicket };

