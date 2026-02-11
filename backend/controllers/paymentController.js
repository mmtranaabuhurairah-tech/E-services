const Payment = require('../models/Payment');
const Invoice = require('../models/Invoice');

// @desc    Record a new payment
// @route   POST /api/payments
// @access  Private
const addPayment = async (req, res) => {
    const { invoiceId, amount, paymentDate, paymentMethod, note, reference, bankAccountId } = req.body;

    try {
        const { Op } = require('sequelize');
        // 0. Verify Invoice exists and User has access to it
        let where = { id: invoiceId };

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

        const targetInvoice = await Invoice.findOne({ where });

        if (!targetInvoice) {
            return res.status(403).json({ message: 'Unauthorized to record payment for this invoice' });
        }

        // 1. Create Payment Record
        const payment = await Payment.create({
            invoiceId,
            amount,
            paymentDate,
            paymentMethod,
            note,
            reference,
            bankAccountId,
            userId: req.user.id
        });

        // 2. Update Invoice Status & Paid Amount
        const invoice = await Invoice.findByPk(invoiceId);
        if (invoice) {
            const newPaidAmount = (parseFloat(invoice.amountPaid) || 0) + parseFloat(amount);
            let newStatus = invoice.status;

            if (newPaidAmount >= invoice.totalAmount) {
                newStatus = 'paid';
            } else if (newPaidAmount > 0) {
                newStatus = 'partially-paid';
            }

            await invoice.update({
                amountPaid: newPaidAmount,
                status: newStatus
            });
        }

        res.status(201).json(payment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get payments for a specific invoice
// @route   GET /api/payments/:invoiceId
// @access  Private
const getPaymentsByInvoice = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        // Verify Invoice access
        let where = { id: req.params.invoiceId };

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
        if (!invoice) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const payments = await Payment.findAll({
            where: { invoiceId: req.params.invoiceId },
            order: [['paymentDate', 'DESC']]
        });
        res.json(payments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addPayment,
    getPaymentsByInvoice
};
