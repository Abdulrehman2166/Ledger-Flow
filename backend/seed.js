const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Branch = require('./models/Branch');
const Product = require('./models/Product');
require('dotenv').config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Branch.deleteMany({});
        await Product.deleteMany({});

        // Create Main Branch
        const mainBranch = await Branch.create({
            name: 'Main Headquarters',
            location: 'New York, NY',
            contact: '+1 (555) 123-4567'
        });

        // Create Admin User
        const adminPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'System Admin',
            email: 'admin@ledgerflow.com',
            password: 'admin123', // Model pre-save will hash this
            role: 'Admin',
            branch: mainBranch._id
        });

        // Create Products
        await Product.create([
            { name: 'Premium Office Chair', sku: 'FUR-CH-001', price: 299.99, stock: 45, category: 'Furniture', branch: mainBranch._id },
            { name: 'Wireless Mechanical Keyboard', sku: 'ACC-KB-002', price: 129.50, stock: 8, category: 'Accessories', branch: mainBranch._id },
            { name: '4K UltraWide Monitor', sku: 'DSP-MN-003', price: 549.00, stock: 12, category: 'Electronics', branch: mainBranch._id }
        ]);

        console.log('Database seeded successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedData();
