const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth');

// GET all transactions (journal)
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const transactions = await Transaction.find(filter)
            .populate('branch', 'name')
            .populate('recordedBy', 'name')
            .sort({ date: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create transaction manually
router.post('/', auth, async (req, res) => {
    try {
        const txn = new Transaction({
            ...req.body,
            branch: req.body.branch || req.user.branch,
            recordedBy: req.user._id
        });
        const saved = await txn.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
