const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Get all users
// @route   GET /api/users
// @access  Private
const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private
const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a user
// @route   POST /api/users
// @access  Private
const createUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const createdUser = await User.findByPk(user.id, {
            attributes: { exclude: ['password'] }
        });

        res.status(201).json(createdUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a user
// @route   PUT /api/users/:id
// @access  Private
const updateUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const user = await User.findByPk(req.params.id);

        if (user) {
            user.name = name || user.name;
            user.email = email || user.email;

            if (password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(password, salt);
            }

            await user.save();

            const updatedUser = await User.findByPk(user.id, {
                attributes: { exclude: ['password'] }
            });

            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Private
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (user) {
            await user.destroy();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user stats (counts)
// @route   GET /api/users/stats
// @access  Private
const getUserStats = async (req, res) => {
    try {
        const companyCount = await require('../models/Company').count({
            where: { userId: req.user.id }
        });
        const customerCount = await require('../models/Customer').count({
            where: { userId: req.user.id }
        });

        const invoices = await require('../models/Invoice').findAll({
            where: { userId: req.user.id },
            attributes: ['totalAmount', 'amountPaid']
        });

        // Calculate totals
        let totalInvoiced = 0;
        let totalRevenue = 0;

        invoices.forEach(inv => {
            totalInvoiced += (inv.totalAmount || 0);
            totalRevenue += (inv.amountPaid || 0);
        });

        const outstandingAmount = totalInvoiced - totalRevenue;

        res.json({
            companies: companyCount,
            customers: customerCount,
            totalRevenue,
            totalInvoiced,
            outstandingAmount
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Request Password Reset (Send OTP)
// @route   POST /api/users/request-reset
// @access  Public
const requestPasswordReset = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await require('../models/User').findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

        user.otp = otp;
        user.otpExpires = otpExpires;
        await user.save();

        // Send Email
        const sendEmail = require('../utils/emailService');
        await sendEmail({
            email: user.email,
            subject: 'Password Reset Request',
            message: `Your password reset code is ${otp}`,
            html: `<h3>Password Reset Code</h3><h1>${otp}</h1><p>Valid for 10 minutes.</p>`
        });

        res.json({ message: 'OTP sent to email' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Reset Password with OTP
// @route   POST /api/users/reset-password
// @access  Public
const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;
    try {
        const user = await require('../models/User').findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.otp === otp && user.otpExpires > Date.now()) {
            const bcrypt = require('bcryptjs');
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(newPassword, salt);

            user.otp = null;
            user.otpExpires = null;
            await user.save();

            res.json({ message: 'Password updated successfully' });
        } else {
            res.status(400).json({ message: 'Invalid or expired OTP' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Export User Data (Excel)
// @route   GET /api/users/export
// @access  Private
const exportUserData = async (req, res) => {
    try {
        const ExcelJS = require('exceljs');
        const workbook = new ExcelJS.Workbook();
        workbook.creator = 'E-Services System';
        workbook.created = new Date();

        // 1. Companies Sheet
        const companies = await require('../models/Company').findAll({ where: { userId: req.user.id } });
        const companySheet = workbook.addWorksheet('Companies');
        companySheet.columns = [
            { header: 'ID', key: 'id', width: 10 },
            { header: 'Name', key: 'companyName', width: 30 },
            { header: 'Email', key: 'email', width: 25 },
            { header: 'Phone', key: 'phone', width: 15 },
            { header: 'Registration No', key: 'registrationNumber', width: 20 },
            { header: 'Status', key: 'companyStatus', width: 15 },
            { header: 'Created At', key: 'createdAt', width: 20 }
        ];
        companies.forEach(company => {
            companySheet.addRow(company.toJSON());
        });

        // 2. Customers Sheet
        const customers = await require('../models/Customer').findAll({ where: { userId: req.user.id } });
        const customerSheet = workbook.addWorksheet('Customers');
        customerSheet.columns = [
            { header: 'ID', key: 'id', width: 10 },
            { header: 'Name', key: 'name', width: 30 },
            { header: 'Email', key: 'email', width: 25 },
            { header: 'Phone', key: 'phone', width: 15 },
            { header: 'City', key: 'city', width: 15 },
            { header: 'Balance', key: 'openingBalance', width: 15 },
            { header: 'Created At', key: 'createdAt', width: 20 }
        ];
        customers.forEach(customer => {
            customerSheet.addRow(customer.toJSON());
        });

        // 3. Invoices Sheet
        const invoices = await require('../models/Invoice').findAll({ where: { userId: req.user.id } });
        const invoiceSheet = workbook.addWorksheet('Invoices');
        invoiceSheet.columns = [
            { header: 'ID', key: 'id', width: 10 },
            { header: 'Invoice #', key: 'invoiceNumber', width: 20 },
            { header: 'Date', key: 'invoiceDate', width: 15 },
            { header: 'Due Date', key: 'dueDate', width: 15 },
            { header: 'Customer', key: 'customerSnapshot', width: 30 }, // JSON
            { header: 'Total Amount', key: 'totalAmount', width: 15 },
            { header: 'Paid Amount', key: 'amountPaid', width: 15 },
            { header: 'Status', key: 'status', width: 15 }
        ];
        invoices.forEach(inv => {
            const row = inv.toJSON();
            // Flatten JSON for better readability if needed, or just keep as string
            if (row.customerSnapshot) row.customerSnapshot = JSON.stringify(row.customerSnapshot);
            invoiceSheet.addRow(row);
        });

        // 4. Payments Sheet
        const payments = await require('../models/Payment').findAll({ where: { userId: req.user.id } });
        const paymentSheet = workbook.addWorksheet('Payments');
        paymentSheet.columns = [
            { header: 'ID', key: 'id', width: 10 },
            { header: 'Invoice ID', key: 'invoiceId', width: 10 },
            { header: 'Amount', key: 'amount', width: 15 },
            { header: 'Date', key: 'paymentDate', width: 15 },
            { header: 'Method', key: 'paymentMethod', width: 15 },
            { header: 'Reference', key: 'reference', width: 20 }
        ];
        payments.forEach(payment => {
            paymentSheet.addRow(payment.toJSON());
        });

        // Response Headers for File Download
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=E_Services_Backup.xlsx');

        await workbook.xlsx.write(res);
        res.end();

    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ message: 'Failed to export data' });
    }
};

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserStats,
    requestPasswordReset,
    resetPassword,
    exportUserData
};
