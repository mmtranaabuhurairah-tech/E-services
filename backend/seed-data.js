const sequelize = require('./config/database');
const User = require('./models/User');
const Company = require('./models/Company');
const Customer = require('./models/Customer');
const Invoice = require('./models/Invoice');
const Bank = require('./models/Bank');
const bcrypt = require('bcryptjs');

async function seed() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // 1. Create Users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const usersData = [
            {
                name: 'Super Admin',
                email: 'superadmin@example.com',
                password: hashedPassword,
                role: 'SUPER_ADMIN',
                isVerified: true,
                permissions: {}
            },
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'ADMIN',
                isVerified: true,
                permissions: {
                    companies: { create: true, read: true, update: true, delete: false },
                    customers: { create: true, read: true, update: true, delete: false },
                    accessibleCompanies: [],
                    accessibleCustomers: []
                }
            },
            {
                name: 'Regular User',
                email: 'user@example.com',
                password: hashedPassword,
                role: 'USER',
                isVerified: true,
                permissions: {
                    companies: { create: true, read: true, update: true, delete: false },
                    customers: { create: true, read: true, update: true, delete: false },
                    accessibleCompanies: [],
                    accessibleCustomers: []
                }
            }
        ];

        const users = [];
        for (const u of usersData) {
            const [user] = await User.findOrCreate({
                where: { email: u.email },
                defaults: u
            });
            users.push(user);
            console.log(`User ${user.email} ready.`);
        }

        const superAdmin = users[0];
        const regularUser = users[2];

        // 2. Create Companies
        const companiesData = [
            {
                companyName: 'Mighty Media Tech',
                email: 'info@mightymediatech.com',
                phone: '03001234567',
                address: 'Main Boulevard, Gulberg III',
                city: 'Lahore',
                country: 'Pakistan',
                userId: superAdmin.id,
                status: 'Active'
            },
            {
                companyName: 'Alpha Solutions',
                email: 'contact@alpha.com',
                phone: '03217654321',
                address: 'I.I Chundrigar Road',
                city: 'Karachi',
                country: 'Pakistan',
                userId: regularUser.id,
                status: 'Active'
            }
        ];

        const companies = [];
        for (const c of companiesData) {
            const [company] = await Company.findOrCreate({
                where: { companyName: c.companyName },
                defaults: c
            });
            companies.push(company);
            console.log(`Company ${company.companyName} ready.`);

            // Add a bank account for each company
            await Bank.findOrCreate({
                where: { companyId: company.id },
                defaults: {
                    bankName: 'HBL Bank',
                    accountName: company.companyName,
                    accountNumber: '12345678901234',
                    branchCode: '0012',
                    companyId: company.id
                }
            });
        }

        // 3. Create Customers
        const customersData = [
            {
                name: 'Zia Khan',
                email: 'zia@gmail.com',
                phone: '03331112223',
                companyId: companies[0].id,
                userId: superAdmin.id,
                status: 'Active',
                customerType: 'Individual'
            },
            {
                name: 'Ahmed Ali',
                email: 'ahmed@yahoo.com',
                phone: '03456667778',
                companyId: companies[0].id,
                userId: superAdmin.id,
                status: 'Active',
                customerType: 'Individual'
            },
            {
                name: 'Business Client A',
                email: 'client@business.com',
                phone: '02135554443',
                companyId: companies[1].id,
                userId: regularUser.id,
                status: 'Active',
                customerType: 'Business'
            }
        ];

        const customers = [];
        for (const cust of customersData) {
            const [customer] = await Customer.findOrCreate({
                where: { email: cust.email, companyId: cust.companyId },
                defaults: cust
            });
            customers.push(customer);
            console.log(`Customer ${customer.name} ready.`);
        }

        // 4. Create Invoices
        const invoicesData = [
            {
                invoiceNumber: 'INV-001',
                invoiceDate: new Date(),
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                status: 'paid',
                billedBy: companies[0].companyName,
                customerName: customers[0].name,
                customerEmail: customers[0].email,
                currency: 'PKR',
                items: JSON.stringify([{ id: 1, product: 'Web Development', quantity: 1, rate: 50000, amount: 50000 }]),
                totalAmount: 50000,
                subtotal: 50000,
                tax: 0,
                discount: 0,
                companyId: companies[0].id,
                userId: superAdmin.id,
                customerId: customers[0].id
            },
            {
                invoiceNumber: 'INV-002',
                invoiceDate: new Date(),
                status: 'unpaid',
                billedBy: companies[0].companyName,
                customerName: customers[1].name,
                customerEmail: customers[1].email,
                currency: 'PKR',
                items: JSON.stringify([{ id: 1, product: 'UI/UX Design', quantity: 2, rate: 15000, amount: 30000 }]),
                totalAmount: 30000,
                subtotal: 30000,
                tax: 0,
                discount: 0,
                companyId: companies[0].id,
                userId: superAdmin.id,
                customerId: customers[1].id
            },
            {
                invoiceNumber: 'INV-001', // Regular user's first invoice
                invoiceDate: new Date(),
                status: 'draft',
                billedBy: companies[1].companyName,
                customerName: customers[2].name,
                customerEmail: customers[2].email,
                currency: 'USD',
                items: JSON.stringify([{ id: 1, product: 'Consulting', quantity: 5, rate: 100, amount: 500 }]),
                totalAmount: 500,
                subtotal: 500,
                tax: 0,
                discount: 0,
                companyId: companies[1].id,
                userId: regularUser.id,
                customerId: customers[2].id
            }
        ];

        for (const inv of invoicesData) {
            await Invoice.findOrCreate({
                where: { invoiceNumber: inv.invoiceNumber, companyId: inv.companyId },
                defaults: inv
            });
            console.log(`Invoice ${inv.invoiceNumber} for ${inv.billedBy} ready.`);
        }

        console.log('--- SEEDING COMPLETED SUCCESSFULLY ---');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
