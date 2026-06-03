const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    type: { type: String, enum: ['Income', 'Expense'], required: true },
    category: { type: String, required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    referenceId: { type: mongoose.Schema.Types.ObjectId }, // Link to Invoice or Expense
    branch: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch' },
    date: { type: Date, default: Date.now },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Transaction', transactionSchema);
