const Customer = require('../models/Customer');
const Company = require('../models/Company');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {};
        const activeCompanyId = req.headers['x-company-id'];

        // If not SUPER_ADMIN, filter by permissions
        if (req.user && req.user.role !== 'SUPER_ADMIN') {
            // ... logic kept same ...
            const accessibleIds = req.user.permissions?.accessibleCustomers || [];
            const accessibleCompanyIds = req.user.permissions?.accessibleCompanies || [];

            // If user has no permissions at all (edge case), return empty
            // But existing logic handles it via empty arrays check in OR

            where = {
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } },
                    { companyId: { [Op.in]: accessibleCompanyIds } }
                ]
            };
        }

        // If a specific company header is passed (for filtering), enforce it
        if (activeCompanyId) {
            if (where[Op.or]) {
                where = {
                    [Op.and]: [
                        where,
                        { companyId: activeCompanyId }
                    ]
                };
            } else {
                where = { companyId: activeCompanyId };
            }
        }

        const customers = await Customer.findAll({
            where,
            include: [{
                model: Company,
                attributes: ['companyName']
            }],
            order: [['createdAt', 'DESC']]
        });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single customer
// @route   GET /api/customers/:id
// @access  Private
const getCustomerById = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCustomers || [];
            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } }
                ]
            };
        }

        const customer = await Customer.findOne({ where });
        if (customer) {
            res.json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found or access denied' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a customer
// @route   POST /api/customers
// @access  Private
const createCustomer = async (req, res) => {
    try {
        const customer = await Customer.create({
            ...req.body,
            userId: req.user.id
        });
        res.status(201).json(customer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a customer
// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleCompanyIds = req.user.permissions?.accessibleCompanies || [];
            const accessibleIds = req.user.permissions?.accessibleCustomers || [];

            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } },
                    { companyId: { [Op.in]: accessibleCompanyIds } }
                ]
            };
        }

        const customer = await Customer.findOne({ where });

        if (customer) {
            await customer.update(req.body);
            res.json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found or access denied' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a customer
// @route   DELETE /api/customers/:id
// @access  Private
const deleteCustomer = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleCompanyIds = req.user.permissions?.accessibleCompanies || [];
            const accessibleIds = req.user.permissions?.accessibleCustomers || [];

            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } },
                    { companyId: { [Op.in]: accessibleCompanyIds } }
                ]
            };
        }

        const customer = await Customer.findOne({ where });

        if (customer) {
            await customer.destroy();
            res.json({ message: 'Customer removed' });
        } else {
            res.status(404).json({ message: 'Customer not found or access denied' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer,
};
