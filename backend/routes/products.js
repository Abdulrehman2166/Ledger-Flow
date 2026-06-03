const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');

// Helper: strip empty strings so Mongoose doesn't cast "" as ObjectId
const sanitize = (body) => {
    const cleaned = { ...body };
    Object.keys(cleaned).forEach(key => {
        if (cleaned[key] === '' || cleaned[key] === null) {
            delete cleaned[key];
        }
    });
    return cleaned;
};

// GET all products
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const products = await Product.find(filter).populate('branch', 'name');
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create product
router.post('/', auth, async (req, res) => {
    try {
        const product = new Product(sanitize(req.body));
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update product
router.put('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            sanitize(req.body),
            { new: true }
        );
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE product
router.delete('/:id', auth, async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
