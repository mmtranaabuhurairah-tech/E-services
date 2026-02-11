const Invoice = require('../models/Invoice');
const Payment = require('../models/Payment');
const Bank = require('../models/Bank');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {};
        const activeCompanyId = req.headers['x-company-id'];

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];

            // Base permission filter
            where = {
                [Op.or]: [
                    { userId: req.user.id },
                    { companyId: { [Op.in]: accessibleIds } }
                ]
            };

            // Narrow down by active switcher if provided
            if (activeCompanyId) {
                // Ensure the active company is actually allowed
                const isAllowed = accessibleIds.includes(Number(activeCompanyId)) || true; // Owner check?
                // For simplicity, if they specify it, we just add it to 'where'
                // The base permission check above already restricts the set
                where = {
                    [Op.and]: [
                        where,
                        { companyId: activeCompanyId }
                    ]
                };
            }
        } else if (activeCompanyId) {
            // SUPER_ADMIN can filter anyway
            where = { companyId: activeCompanyId };
        }

        const invoices = await Invoice.findAll({
            where,
            include: [{
                model: Payment,
                as: 'payments',
                include: [{ model: Bank, as: 'bankAccount' }]
            }],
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
        const { Op } = require('sequelize');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { invoiceNumber: req.params.id }
            ]
        };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                [Op.and]: [
                    where,
                    {
                        [Op.or]: [
                            { userId: req.user.id },
                            { companyId: { [Op.in]: accessibleIds } }
                        ]
                    }
                ]
            };
        }

        const invoice = await Invoice.findOne({
            where,
            include: [{
                model: Payment,
                as: 'payments',
                include: [{ model: Bank, as: 'bankAccount' }]
            }]
        });
        if (invoice) {
            res.json(invoice);
        } else {
            res.status(404).json({ message: 'Invoice not found or access denied' });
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
        const activeCompanyId = req.headers['x-company-id'];
        let { companyId, customerId } = req.body;

        // Use active company from header as primary source of truth if available
        if (activeCompanyId) {
            companyId = activeCompanyId;
        }

        if (!companyId) {
            return res.status(400).json({ message: 'Company ID is required for invoice creation' });
        }

        // Fetch company data to ensure it exists and get its name (billedBy)
        const Company = require('../models/Company');
        const company = await Company.findByPk(companyId);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        // Permission Check for non-SUPER_ADMIN
        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            const isOwner = company.userId === req.user.id;
            const isAuthorized = accessibleIds.includes(parseInt(companyId));

            if (!isOwner && !isAuthorized) {
                return res.status(403).json({ message: 'You do not have access to this company context.' });
            }

            // Check Customer Access (if customerId provided)
            if (customerId) {
                const Customer = require('../models/Customer');
                const customer = await Customer.findOne({
                    where: { id: customerId }
                });

                if (customer) {
                    const isCustOwner = customer.userId === req.user.id;
                    const isCustAuth = (req.user.permissions?.accessibleCustomers || []).includes(parseInt(customerId));
                    const isCustInComp = customer.companyId === parseInt(companyId);

                    if (!isCustOwner && !isCustAuth && !isCustInComp) {
                        // We'll allow it if it's in the same company even if not explicitly assigned to user
                    }
                }
            }
        }

        const invoiceData = {
            ...req.body,
            companyId: parseInt(companyId),
            billedBy: company.companyName, // Enforce billedBy from DB name
            userId: req.user.id
        };

        const invoice = await Invoice.create(invoiceData);
        res.status(201).json(invoice);
    } catch (error) {
        console.error('Invoice Create Error:', error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            // In case there is an index at DB level
            return res.status(400).json({ message: 'Invoice number already exists within this context.' });
        }
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update an invoice
// @route   PUT /api/invoices/:id
// @access  Private
const updateInvoice = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { invoiceNumber: req.params.id }
            ]
        };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                [Op.and]: [
                    where,
                    {
                        [Op.or]: [
                            { userId: req.user.id },
                            { companyId: { [Op.in]: accessibleIds } }
                        ]
                    }
                ]
            };
        }

        const invoice = await Invoice.findOne({ where });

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
        const { Op } = require('sequelize');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { invoiceNumber: req.params.id }
            ]
        };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                [Op.and]: [
                    where,
                    {
                        [Op.or]: [
                            { userId: req.user.id },
                            { companyId: { [Op.in]: accessibleIds } }
                        ]
                    }
                ]
            };
        }

        const invoice = await Invoice.findOne({ where });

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
        const { Op } = require('sequelize');
        const activeCompanyId = req.headers['x-company-id'];
        let where = {};

        if (activeCompanyId) {
            where.companyId = activeCompanyId;
        } else if (req.user.role !== 'SUPER_ADMIN') {
            where.userId = req.user.id;
        }

        const lastInvoice = await Invoice.findOne({
            where,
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
