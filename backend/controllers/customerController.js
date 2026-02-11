const Customer = require('../models/Customer');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {};
        const activeCompanyId = req.headers['x-company-id'];

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCustomers || [];
            where = {
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } }
                ]
            };

            if (activeCompanyId) {
                where = {
                    [Op.and]: [
                        where,
                        { companyId: activeCompanyId }
                    ]
                };
            }
        } else if (activeCompanyId) {
            where = { companyId: activeCompanyId };
        }

        const customers = await Customer.findAll({
            where,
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
        const customer = await Customer.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (customer) {
            await customer.update(req.body);
            res.json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found' });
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
        const customer = await Customer.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (customer) {
            await customer.destroy();
            res.json({ message: 'Customer removed' });
        } else {
            res.status(404).json({ message: 'Customer not found' });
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
