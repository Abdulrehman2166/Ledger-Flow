const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Specific user or null for broadcast
    role: { type: String }, // Notify all users of a certain role
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['Info', 'Success', 'Warning', 'Alert', 'Anomaly'], default: 'Info' },
    read: { type: Boolean, default: false },
    link: { type: String }, // Optional link to the relevant UI page
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);
