const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const User = require('../models/User');
const Company = require('../models/Company');
const Customer = require('../models/Customer');
const Invoice = require('../models/Invoice');
const Bank = require('../models/Bank');

const seedData = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        const salt = await bcrypt.genSalt(10);
        const commonPassword = await bcrypt.hash('password123', salt);

        console.log('Cleaning up existing test data (optional, but ensuring fresh IDs)...');
        // Uncomment below if you want to clear tables first
        // await Invoice.destroy({ where: {} });
        // await Customer.destroy({ where: {} });
        // await Company.destroy({ where: {} });
        // await User.destroy({ where: { email: { [require('sequelize').Op.like]: '%@test.com' } } });

        // 1. CREATE 10 USERS WITH DIFFERENT PERMISSIONS
        const usersData = [
            { name: 'Admin User', email: 'admin@test.com', role: 'ADMIN', perms: { companies: { read: true, create: true, update: true, delete: true }, customers: { read: true, create: true, update: true, delete: true }, invoices: { read: true, create: true, update: true, delete: true }, payments: { read: true, create: true, update: true, delete: true } } },
            { name: 'Read Only User', email: 'readonly@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: false, update: false, delete: false }, invoices: { read: true, create: false, update: false, delete: false }, payments: { read: true, create: false, update: false, delete: false } } },
            { name: 'Company Manager', email: 'company@test.com', role: 'USER', perms: { companies: { read: true, create: true, update: true, delete: false }, customers: { read: false, create: false, update: false, delete: false }, invoices: { read: false, create: false, update: false, delete: false }, payments: { read: false, create: false, update: false, delete: false } } },
            { name: 'Customer Manager', email: 'customer@test.com', role: 'USER', perms: { companies: { read: false, create: false, update: false, delete: false }, customers: { read: true, create: true, update: true, delete: false }, invoices: { read: false, create: false, update: false, delete: false }, payments: { read: false, create: false, update: false, delete: false } } },
            { name: 'Invoice Creator', email: 'invoice@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: false, update: false, delete: false }, invoices: { read: true, create: true, update: true, delete: false }, payments: { read: true, create: false, update: false, delete: false } } },
            { name: 'Payment Collector', email: 'payment@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: false, update: false, delete: false }, invoices: { read: true, create: false, update: false, delete: false }, record_payment: { read: true } } },
            { name: 'Sales Agent', email: 'sales@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: true, update: true, delete: false }, invoices: { read: true, create: true, update: false, delete: false }, send_invoice: { read: true } } },
            { name: 'Business Access 1', email: 'business1@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: false, update: false, delete: false }, invoices: { read: true, create: false, update: false, delete: false }, accessibleCompanies: [] } },
            { name: 'Business Access 2', email: 'business2@test.com', role: 'USER', perms: { companies: { read: true, create: false, update: false, delete: false }, customers: { read: true, create: false, update: false, delete: false }, invoices: { read: true, create: false, update: false, delete: false }, accessibleCompanies: [] } },
            { name: 'Strict User', email: 'strict@test.com', role: 'USER', perms: { companies: { read: false, create: false, update: false, delete: false }, customers: { read: false, create: false, update: false, delete: false }, invoices: { read: false, create: false, update: false, delete: false } } }
        ];

        const users = [];
        for (const u of usersData) {
            const user = await User.create({
                name: u.name,
                email: u.email,
                password: commonPassword,
                role: u.role,
                permissions: u.perms,
                isVerified: true
            });
            users.push(user);
        }
        console.log('10 Users created.');

        // 2. CREATE 10 COMPANIES
        const companies = [];
        for (let i = 1; i <= 10; i++) {
            const company = await Company.create({
                companyName: `Test Company ${i}`,
                email: `info@company${i}.com`,
                phone: `0300000000${i}`,
                industry: i % 2 === 0 ? 'Technology' : 'Manufacturing',
                country: 'Pakistan',
                city: 'Karachi',
                streetAddress: `Main St #${i}`,
                userId: users[0].id, // All owned by Admin for testing cross-access
                companyStatus: 'Active'
            });

            // Add a bank account for each company
            await Bank.create({
                bankName: 'HBL Bank',
                accountName: `Company ${i} Operations`,
                accountNumber: `456789000${i}`,
                companyId: company.id
            });

            companies.push(company);
        }
        console.log('10 Companies created.');

        // Assign some companies to specific users
        const busUser1 = users.find(u => u.email === 'business1@test.com');
        const busUser2 = users.find(u => u.email === 'business2@test.com');

        await busUser1.update({ permissions: { ...busUser1.permissions, accessibleCompanies: [companies[0].id, companies[1].id] } });
        await busUser2.update({ permissions: { ...busUser2.permissions, accessibleCompanies: [companies[2].id, companies[3].id] } });

        // 3. CREATE 10 CUSTOMERS
        const customers = [];
        for (let i = 1; i <= 10; i++) {
            const customer = await Customer.create({
                name: `Test Customer ${i}`,
                email: `customer${i}@example.com`,
                phone: `0311223344${i}`,
                customerType: i % 3 === 0 ? 'Business' : 'Individual',
                companyName: i % 3 === 0 ? `B2B Client ${i}` : null,
                country: 'Pakistan',
                city: 'Lahore',
                address: `Customer Area #${i}`,
                userId: users[0].id,
                companyId: companies[i - 1].id // One customer per company
            });
            customers.push(customer);
        }
        console.log('10 Customers created.');

        // 4. CREATE 20 INVOICES
        for (let i = 1; i <= 20; i++) {
            const compIdx = (i - 1) % 10;
            const custIdx = (i - 1) % 10;

            const total = 5000 + (i * 100);

            await Invoice.create({
                invoiceNumber: `INV-TEST-${String(i).padStart(3, '0')}`,
                invoiceDate: new Date(),
                dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
                status: i % 4 === 0 ? 'paid' : (i % 3 === 0 ? 'partially-paid' : 'unpaid'),
                companyId: companies[compIdx].id,
                customerId: customers[custIdx].id,
                billedBy: companies[compIdx].companyName,
                customerSnapshot: { name: customers[custIdx].name, email: customers[custIdx].email },
                currency: 'PKR',
                totalAmount: total,
                amountPaid: i % 4 === 0 ? total : (i % 3 === 0 ? total / 2 : 0),
                items: [
                    { product: 'Consultation Fee', quantity: 1, rate: 2000, amount: 2000 },
                    { product: 'Annual Service', quantity: 1, rate: total - 2000, amount: total - 2000 }
                ],
                userId: users[0].id
            });
        }
        console.log('20 Invoices created.');

        console.log('------------------------------------------------');
        console.log('SEEDING COMPLETED SUCCESSFULLY!');
        console.log('Test Users Credentials:');
        console.log('Email: admin@test.com, readonly@test.com, company@test.com, etc.');
        console.log('Password: password123');
        console.log('------------------------------------------------');

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
