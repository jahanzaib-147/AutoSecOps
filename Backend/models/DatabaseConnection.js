const mongoose = require('mongoose');

const DatabaseConnectionSchema = new mongoose.Schema(
  {
    company_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['postgresql', 'mysql', 'mongodb', 'mssql', 'oracle'], required: true },
    host: { type: String, required: true, trim: true },
    port: { type: Number, required: true },
    database: { type: String, required: true, trim: true },
    username: { type: String, trim: true },
    password: { type: String }, // clear text for local dev SIEM dashboard integration
    ssl: { type: Boolean, default: false },
    status: { type: String, enum: ['connected', 'disconnected'], default: 'disconnected' },
    lastConnected: { type: Date },
    importedTables: { type: [String], default: [] }, // Tables/collections selected for log sync
    lastSyncedAt: { type: Map, of: Date, default: {} }, // Tracks last synced log timestamp per table
  },
  { timestamps: true }
);

const DatabaseConnection = mongoose.model('DatabaseConnection', DatabaseConnectionSchema);

module.exports = { DatabaseConnection };
