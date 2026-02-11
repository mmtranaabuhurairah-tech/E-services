const Company = require('../models/Company');
const Bank = require('../models/Bank');

// @desc    Get all companies
// @route   GET /api/companies
// @access  Private
const getCompanies = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {};

        // If not SUPER_ADMIN, filter by associated user or explicitly allowed IDs
        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                [Op.or]: [
                    { userId: req.user.id }, // Owned companies
                    { id: { [Op.in]: accessibleIds } } // Specifically assigned companies
                ]
            };
        }

        const companies = await Company.findAll({
            where,
            order: [['createdAt', 'DESC']],
            include: [{ model: Bank, as: 'banks' }]
        });
        res.json(companies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single company
// @route   GET /api/companies/:id
// @access  Private
const getCompanyById = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } }
                ]
            };
        }

        const company = await Company.findOne({
            where,
            include: [{ model: Bank, as: 'banks' }]
        });
        if (company) {
            res.json(company);
        } else {
            res.status(404).json({ message: 'Company not found or access denied' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a company
// @route   POST /api/companies
// @access  Private
const createCompany = async (req, res) => {
    try {
        console.log('Creating Company Payload:', JSON.stringify(req.body, null, 2));

        // Separate bankAccounts from the rest of the body to avoid confusion with the JSON column if it exists
        const { bankAccounts, ...companyData } = req.body;

        const company = await Company.create({
            ...companyData,
            userId: req.user.id
        });
        console.log('Company Created:', company.id);

        // If bank records are provided, create them in the Bank table
        if (bankAccounts && Array.isArray(bankAccounts) && bankAccounts.length > 0) {
            console.log('Processing Bank Accounts:', bankAccounts);
            const banks = bankAccounts.map(b => ({
                ...b,
                companyId: company.id
            }));
            await Bank.bulkCreate(banks);
        }

        // Fetch the complete object with banks
        const createdCompany = await Company.findByPk(company.id, {
            include: [{ model: Bank, as: 'banks' }]
        });

        res.status(201).json(createdCompany);
    } catch (error) {
        console.error('Error in createCompany:', error);
        res.status(400).json({ message: error.message, details: error.errors });
    }
};

// @desc    Update a company
// @route   PUT /api/companies/:id
// @access  Private
const updateCompany = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } }
                ]
            };
        }

        const company = await Company.findOne({ where });

        if (company) {
            const { bankAccounts, ...companyData } = req.body;

            await company.update(companyData);

            // Handle Bank Accounts update (Replace Strategy)
            if (bankAccounts && Array.isArray(bankAccounts)) {
                // Remove all existing banks for this company
                await Bank.destroy({ where: { companyId: company.id } });

                // Add new/updated banks
                if (bankAccounts.length > 0) {
                    const banks = bankAccounts.map(b => ({
                        ...b,
                        companyId: company.id
                    }));
                    await Bank.bulkCreate(banks);
                }
            }

            // Return updated company with banks
            const updatedCompany = await Company.findByPk(company.id, {
                include: [{ model: Bank, as: 'banks' }]
            });

            res.json(updatedCompany);
        } else {
            res.status(404).json({ message: 'Company not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a company
// @route   DELETE /api/companies/:id
// @access  Private
const deleteCompany = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = { id: req.params.id };

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            where = {
                id: req.params.id,
                [Op.or]: [
                    { userId: req.user.id },
                    { id: { [Op.in]: accessibleIds } }
                ]
            };
        }

        const company = await Company.findOne({ where });

        if (company) {
            // Banks will be deleted automatically due to generic ON DELETE CASCADE or we can force it conceptually, 
            // but Sequelize constraints usually handle it if defined in migration/sync. 
            // Since we use sync({alter:true}), check if explicit destroy is needed.
            // For safety:
            await Bank.destroy({ where: { companyId: company.id } });

            await company.destroy();
            res.json({ message: 'Company removed' });
        } else {
            res.status(404).json({ message: 'Company not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCompanies,
    getCompanyById,
    createCompany,
    updateCompany,
    deleteCompany,
};
