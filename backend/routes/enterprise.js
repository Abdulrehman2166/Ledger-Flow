const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const AuditLog = require('../models/AuditLog');
const Notification = require('../models/Notification');
const Invoice = require('../models/Invoice');
const Expense = require('../models/Expense');
const Payroll = require('../models/Payroll');
const Branch = require('../models/Branch');
const Transaction = require('../models/Transaction');

// ─── AUDIT LOGS ──────────────────────────────────────────────────

router.get('/audit-logs', auth, authorize(['Admin', 'Auditor', 'Branch Director']), async (req, res) => {
    try {
        const logs = await AuditLog.find()
            .populate('user', 'name role')
            .sort({ timestamp: -1 })
            .limit(100);
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─── APPROVAL WORKFLOW ───────────────────────────────────────────

router.get('/pending-approvals', auth, authorize(['Admin', 'Approval Officer', 'Branch Director']), async (req, res) => {
    try {
        const filter = { approvalStatus: 'Pending' };
        if (req.user.role !== 'Admin' && req.user.role !== 'Branch Director') {
            filter.branch = req.user.branch;
        }

        const [invoices, expenses, payrolls] = await Promise.all([
            Invoice.find(filter).populate('branch', 'name').populate('createdBy', 'name'),
            Expense.find(filter).populate('branch', 'name').populate('recordedBy', 'name'),
            Payroll.find(filter).populate('employee', 'name').populate('branch', 'name')
        ]);

        res.json({ invoices, expenses, payrolls });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/approve', auth, authorize(['Admin', 'Approval Officer', 'Branch Director']), async (req, res) => {
    try {
        const { id, type, status } = req.body; // type: 'Invoice' | 'Expense' | 'Payroll'
        let Model;
        if (type === 'Invoice') Model = Invoice;
        else if (type === 'Expense') Model = Expense;
        else if (type === 'Payroll') Model = Payroll;

        const doc = await Model.findByIdAndUpdate(id, {
            approvalStatus: status,
            approvedBy: req.user._id
        }, { new: true });

        // Log the action
        await AuditLog.create({
            action: `${status.toUpperCase()}_${type.toUpperCase()}`,
            module: type,
            user: req.user._id,
            details: { id, status }
        });

        // Notify creator
        const creatorId = doc.createdBy || doc.recordedBy || (doc.employee ? doc.employee : null);
        if (creatorId) {
            await Notification.create({
                recipient: creatorId,
                title: `${type} ${status}`,
                message: `Your ${type.toLowerCase()} request has been ${status.toLowerCase()} by ${req.user.name}.`,
                type: status === 'Approved' ? 'Success' : 'Warning'
            });
        }

        res.json(doc);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─── ANALYTICS ───────────────────────────────────────────────────

router.get('/analytics/overview', auth, authorize(['Admin', 'Financial Analyst', 'Branch Director']), async (req, res) => {
    try {
        // Complex aggregation for branch comparison
        const branchPerformance = await Transaction.aggregate([
            {
                $group: {
                    _id: "$branch",
                    revenue: { $sum: { $cond: [{ $eq: ["$type", "Income"] }, "$amount", 0] } },
                    expenses: { $sum: { $cond: [{ $eq: ["$type", "Expense"] }, "$amount", 0] } }
                }
            },
            {
                $lookup: {
                    from: "branches",
                    localField: "_id",
                    foreignField: "_id",
                    as: "branchInfo"
                }
            },
            { $unwind: "$branchInfo" },
            {
                $project: {
                    name: "$branchInfo.name",
                    revenue: 1,
                    expenses: 1,
                    profit: { $subtract: ["$revenue", "$expenses"] }
                }
            }
        ]);

        res.json({ branchPerformance });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─── AI MONITORING & ANOMALIES ───────────────────────────────────

router.get('/ai/anomalies', auth, authorize(['Admin', 'Auditor', 'AI Monitoring Agent']), async (req, res) => {
    try {
        // Simulate Anomaly Detection Logic
        // Find expenses that are 3x the average for their category
        const expenses = await Expense.find();
        const anomalies = [];

        const categories = [...new Set(expenses.map(e => e.category))];
        categories.forEach(cat => {
            const catExpenses = expenses.filter(e => e.category === cat);
            const avg = catExpenses.reduce((sum, e) => sum + e.amount, 0) / catExpenses.length;
            
            catExpenses.forEach(e => {
                if (e.amount > avg * 2.5) {
                    anomalies.push({
                        type: 'High Expenditure',
                        item: e,
                        reason: `Amount ($${e.amount}) is significantly higher than category average ($${avg.toFixed(2)})`,
                        severity: 'High'
                    });
                }
            });
        });

        // Detect duplicate invoices (same amount and customer in last 24h)
        const recentInvoices = await Invoice.find({ date: { $gt: new Date(Date.now() - 24 * 60 * 60 * 1000) } });
        const seen = new Map();
        recentInvoices.forEach(inv => {
            const key = `${inv.customerName}-${inv.totalAmount}`;
            if (seen.has(key)) {
                anomalies.push({
                    type: 'Potential Duplicate',
                    item: inv,
                    reason: `Similar invoice detected recently for ${inv.customerName}`,
                    severity: 'Medium'
                });
            }
            seen.set(key, inv);
        });

        res.json(anomalies);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ─── NOTIFICATIONS ───────────────────────────────────────────────

router.get('/notifications', auth, async (req, res) => {
    try {
        const notifications = await Notification.find({
            $or: [
                { recipient: req.user._id },
                { role: req.user.role }
            ]
        }).sort({ timestamp: -1 }).limit(20);
        res.json(notifications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.put('/notifications/:id/read', auth, async (req, res) => {
    try {
        await Notification.findByIdAndUpdate(req.params.id, { read: true });
        res.json({ message: 'Marked as read' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
