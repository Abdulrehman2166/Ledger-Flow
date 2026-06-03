const express = require('express');
const router = express.Router();
const Branch = require('../models/Branch');
const { auth, authorize } = require('../middleware/auth');

// Helper: remove empty-string values so MongoDB doesn't try to cast "" as ObjectId
const sanitize = (body) => {
    const cleaned = { ...body };
    Object.keys(cleaned).forEach(key => {
        if (cleaned[key] === '' || cleaned[key] === null) {
            delete cleaned[key];
        }
    });
    return cleaned;
};

// GET all branches
router.get('/', auth, async (req, res) => {
    try {
        const branches = await Branch.find().populate('manager', 'name email');
        res.json(branches);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create a branch
router.post('/', [auth, authorize('Admin')], async (req, res) => {
    try {
        const newBranch = new Branch(sanitize(req.body));
        const branch = await newBranch.save();
        res.status(201).json(branch);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update a branch
router.put('/:id', [auth, authorize('Admin')], async (req, res) => {
    try {
        const update = sanitize(req.body);
        // If manager was explicitly cleared, unset it
        if (req.body.manager === '') {
            update.$unset = { manager: 1 };
        }
        const branch = await Branch.findByIdAndUpdate(req.params.id, update, { new: true });
        res.json(branch);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a branch
router.delete('/:id', [auth, authorize('Admin')], async (req, res) => {
    try {
        await Branch.findByIdAndDelete(req.params.id);
        res.json({ message: 'Branch deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
