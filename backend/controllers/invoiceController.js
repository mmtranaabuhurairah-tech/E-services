const Invoice = require('../models/Invoice');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(invoices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single invoice
// @route   GET /api/invoices/:id
// @access  Private
const getInvoiceById = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });
        if (invoice) {
            res.json(invoice);
        } else {
            res.status(404).json({ message: 'Invoice not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an invoice
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.create({
            ...req.body,
            userId: req.user.id
        });
        res.status(201).json(invoice);
    } catch (error) {
        console.error('Sequelize Invoice Create Error:', error);
        res.status(400).json({ message: error.message, errors: error.errors });
    }
};

// @desc    Update an invoice
// @route   PUT /api/invoices/:id
// @access  Private
const updateInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (invoice) {
            await invoice.update(req.body);
            res.json(invoice);
        } else {
            res.status(404).json({ message: 'Invoice not found' });
        }
    } catch (error) {
        console.error('Sequelize Invoice Update Error:', error);
        res.status(400).json({ message: error.message, errors: error.errors });
    }
};

// @desc    Delete an invoice
// @route   DELETE /api/invoices/:id
// @access  Private
const deleteInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (invoice) {
            await invoice.destroy();
            res.json({ message: 'Invoice removed' });
        } else {
            res.status(404).json({ message: 'Invoice not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Generate Next Invoice Number
// @route   GET /api/invoices/next-number
// @access  Private
const getNextInvoiceNumber = async (req, res) => {
    try {
        const lastInvoice = await Invoice.findOne({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });

        let nextNum = 'INV-001';
        if (lastInvoice && lastInvoice.invoiceNumber) {
            const parts = lastInvoice.invoiceNumber.split('-');
            if (parts.length === 2 && !isNaN(parts[1])) {
                const nextInt = parseInt(parts[1]) + 1;
                nextNum = `INV-${String(nextInt).padStart(3, '0')}`;
            }
        }

        res.json({ invoiceNumber: nextNum });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getInvoices,
    getInvoiceById,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    getNextInvoiceNumber
};
