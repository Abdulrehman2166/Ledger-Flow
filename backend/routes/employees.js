const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const { auth } = require('../middleware/auth');

// @route   GET api/employees
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'Admin' ? {} : { branch: req.user.branch };
        const employees = await Employee.find(filter).populate('branch');
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST api/employees
router.post('/', auth, async (req, res) => {
    try {
        const newEmployee = new Employee({
            ...req.body,
            branch: req.body.branch || req.user.branch
        });
        const employee = await newEmployee.save();
        res.status(201).json(employee);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   PUT api/employees/:id
router.put('/:id', auth, async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(employee);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   DELETE api/employees/:id
router.delete('/:id', auth, async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: 'Employee deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
