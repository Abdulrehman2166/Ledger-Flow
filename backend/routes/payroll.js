const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Payroll = require('../models/Payroll');
const { auth } = require('../middleware/auth');

// Helper: strip empty strings so Mongoose doesn't try to cast "" as ObjectId
const sanitize = (body) => {
    const cleaned = { ...body };
    Object.keys(cleaned).forEach(key => {
        if (cleaned[key] === '' || cleaned[key] === null) {
            delete cleaned[key];
        }
    });
    return cleaned;
};

// ─── EMPLOYEES ───────────────────────────────────────────────────

// GET all employees
router.get('/employees', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const employees = await Employee.find(filter).populate('branch', 'name');
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create employee
router.post('/employees', auth, async (req, res) => {
    try {
        const employee = new Employee(sanitize(req.body));
        const saved = await employee.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update employee
router.put('/employees/:id', auth, async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            sanitize(req.body),
            { new: true }
        );
        res.json(employee);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE employee
router.delete('/employees/:id', auth, async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: 'Employee removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─── PAYROLL ─────────────────────────────────────────────────────

// GET all payroll records
router.get('/records', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const records = await Payroll.find(filter)
            .populate({ path: 'employee', populate: { path: 'branch', select: 'name' } })
            .populate('branch', 'name')
            .sort({ createdAt: -1 });
        res.json(records);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST process payroll for an employee
router.post('/process', auth, async (req, res) => {
    try {
        const { employeeId, month, year, bonus = 0, deductions = 0 } = req.body;
        const employee = await Employee.findById(employeeId);
        if (!employee) return res.status(404).json({ message: 'Employee not found' });

        const netSalary = employee.baseSalary + Number(bonus) - Number(deductions);

        const record = new Payroll({
            employee: employeeId,
            month,
            year,
            baseSalary: employee.baseSalary,
            bonus: Number(bonus),
            deductions: Number(deductions),
            netSalary,
            branch: employee.branch || undefined,
            paymentStatus: 'Paid',
            paymentDate: new Date()
        });
        const saved = await record.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
