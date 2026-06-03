const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const { auth, authorize } = require('../middleware/auth');

// @route   GET api/invoices
// @desc    Get all invoices
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const invoices = await Invoice.find(filter).populate('branch');
        res.json(invoices);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST api/invoices
// @desc    Create an invoice
router.post('/', auth, async (req, res) => {
    try {
        const newInvoice = new Invoice({
            ...req.body,
            branch: req.body.branch || req.user.branch
        });
        const invoice = await newInvoice.save();
        res.status(201).json(invoice);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   PUT api/invoices/:id
router.put('/:id', auth, async (req, res) => {
    try {
        const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(invoice);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   DELETE api/invoices/:id
router.delete('/:id', auth, async (req, res) => {
    try {
        await Invoice.findByIdAndDelete(req.params.id);
        res.json({ message: 'Invoice deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
