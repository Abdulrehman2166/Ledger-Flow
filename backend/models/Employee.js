const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    employeeId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    position: { type: String, required: true },
    baseSalary: { type: Number, required: true },
    branch: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch' },
    joiningDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
});

module.exports = mongoose.model('Employee', employeeSchema);
