const mongoose = require('mongoose');
const User = require('./models/User');
const Branch = require('./models/Branch');
const Product = require('./models/Product');
const Invoice = require('./models/Invoice');
const Expense = require('./models/Expense');
const Payroll = require('./models/Payroll');
require('dotenv').config();

const enterpriseSeed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for Enterprise Seeding...');

        // Wipe data
        await User.deleteMany({});
        await Branch.deleteMany({});
        await Product.deleteMany({});
        await Invoice.deleteMany({});
        await Expense.deleteMany({});
        await Payroll.deleteMany({});

        // 1. Create Branches
        const nyBranch = await Branch.create({ name: 'NY Headquarters', location: 'New York, USA', contact: 'ny@ledgerflow.com' });
        const londonBranch = await Branch.create({ name: 'London Node', location: 'London, UK', contact: 'ldn@ledgerflow.com' });
        const tokyoBranch = await Branch.create({ name: 'Tokyo Node', location: 'Tokyo, JP', contact: 'tk@ledgerflow.com' });

        // 2. Create Users for each Role
        const roles = [
            { name: 'System Admin', email: 'admin@ledgerflow.com', role: 'Admin' },
            { name: 'Branch Manager', email: 'manager@ledgerflow.com', role: 'Manager' },
            { name: 'Senior Accountant', email: 'accountant@ledgerflow.com', role: 'Accountant' },
            { name: 'Chief Auditor', email: 'auditor@ledgerflow.com', role: 'Auditor' },
            { name: 'Lead Analyst', email: 'analyst@ledgerflow.com', role: 'Financial Analyst' },
            { name: 'Compliance Officer', email: 'approver@ledgerflow.com', role: 'Approval Officer' },
            { name: 'Global Director', email: 'director@ledgerflow.com', role: 'Branch Director' },
            { name: 'AI Sentinel', email: 'ai@ledgerflow.com', role: 'AI Monitoring Agent' }
        ];

        for (const r of roles) {
            await User.create({
                name: r.name,
                email: r.email,
                password: 'password123',
                role: r.role,
                branch: nyBranch._id
            });
        }

        // 3. Seed some Transactions for Analytics
        const mockInvoices = [
            { 
                invoiceNumber: 'INV-001', 
                customerName: 'Global Tech Corp', 
                items: [{ name: 'Cloud Consulting', quantity: 1, price: 50000, total: 50000 }], 
                subTotal: 50000, 
                totalAmount: 50000, 
                branch: nyBranch._id, 
                createdBy: (await User.findOne({role: 'Accountant'}))._id 
            },
            { 
                invoiceNumber: 'INV-002', 
                customerName: 'Nexus Digital', 
                items: [{ name: 'System Audit', quantity: 1, price: 35000, total: 35000 }], 
                subTotal: 35000, 
                totalAmount: 35000, 
                branch: londonBranch._id, 
                createdBy: (await User.findOne({role: 'Accountant'}))._id 
            },
            { 
                invoiceNumber: 'INV-003', 
                customerName: 'Future Soft', 
                items: [{ name: 'Enterprise License', quantity: 1, price: 80000, total: 80000 }], 
                subTotal: 80000, 
                totalAmount: 80000, 
                branch: tokyoBranch._id, 
                createdBy: (await User.findOne({role: 'Accountant'}))._id 
            },
        ];
        await Invoice.insertMany(mockInvoices.map(inv => ({ ...inv, status: 'Paid', approvalStatus: 'Approved' })));

        const mockExpenses = [
            { title: 'Server Infrastructure', amount: 12000, category: 'Technology', branch: nyBranch._id, recordedBy: (await User.findOne({role: 'Manager'}))._id },
            { title: 'Office Rent', amount: 8000, category: 'Facilities', branch: londonBranch._id, recordedBy: (await User.findOne({role: 'Manager'}))._id },
            { title: 'Marketing Campaign', amount: 15000, category: 'Marketing', branch: tokyoBranch._id, recordedBy: (await User.findOne({role: 'Manager'}))._id },
        ];
        await Expense.insertMany(mockExpenses.map(exp => ({ ...exp, status: 'Approved', approvalStatus: 'Approved' })));

        console.log('Enterprise Database Seeded Successfully!');
        console.log('Login with: admin@ledgerflow.com / password123');
        console.log('Login with: analyst@ledgerflow.com / password123 (for Analytics)');
        console.log('Login with: approver@ledgerflow.com / password123 (for Approvals)');
        
        process.exit();
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

enterpriseSeed();
