const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
    action: { type: String, required: true }, // e.g., "CREATE_INVOICE", "UPDATE_SALARY"
    module: { type: String, required: true }, // e.g., "Invoices", "Payroll", "Branches"
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    details: { type: Object }, // Store the old and new values if applicable
    ipAddress: { type: String },
    timestamp: { type: Date, default: Date.now },
    severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Low' }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
