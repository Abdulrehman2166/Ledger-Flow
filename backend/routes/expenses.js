const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth');

// GET all expenses
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const expenses = await Expense.find(filter).populate('branch', 'name').populate('recordedBy', 'name').sort({ date: -1 });
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create expense
router.post('/', auth, async (req, res) => {
    try {
        const expense = new Expense({
            ...req.body,
            branch: req.body.branch || req.user.branch,
            recordedBy: req.user._id
        });
        const saved = await expense.save();

        // Auto-log to transaction journal
        await Transaction.create({
            type: 'Expense',
            category: req.body.category,
            amount: req.body.amount,
            description: req.body.title,
            referenceId: saved._id,
            branch: saved.branch,
            recordedBy: req.user._id
        });

        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update expense
router.put('/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(expense);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE expense
router.delete('/:id', auth, async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: 'Expense deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
