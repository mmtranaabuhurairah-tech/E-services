const Invoice = require('../models/Invoice');
const Payment = require('../models/Payment');
const Bank = require('../models/Bank');
const Company = require('../models/Company');
const Customer = require('../models/Customer');
const sendEmail = require('../utils/emailService');
const PDFDocument = require('pdfkit');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
// @desc    Get all documents (invoices, quotations, or sales orders)
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        const { type = 'invoice' } = req.query;
        let where = { type };
        const activeCompanyId = req.headers['x-company-id'];

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];

            // Base permission filter
            where = {
                ...where,
                [Op.or]: [
                    { userId: req.user.id },
                    { companyId: { [Op.in]: accessibleIds } }
                ]
            };

            // Narrow down by active switcher if provided
            if (activeCompanyId) {
                where = {
                    [Op.and]: [
                        where,
                        { companyId: activeCompanyId }
                    ]
                };
            }
        } else if (activeCompanyId) {
            where.companyId = activeCompanyId;
        }

        const invoices = await Invoice.findAll({
            where,
            include: [
                {
                    model: Payment,
                    as: 'payments',
                    include: [{ model: Bank, as: 'bankAccount' }]
                },
                {
                    model: Company,
                    as: 'company'
                },
                {
                    model: Customer,
                    as: 'customer'
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(invoices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single document
// @route   GET /api/invoices/:id
// @access  Private
const getInvoiceById = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        const Customer = require('../models/Customer');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { number: req.params.id }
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
            include: [
                {
                    model: Payment,
                    as: 'payments',
                    include: [{ model: Bank, as: 'bankAccount' }]
                },
                {
                    model: Customer,
                    as: 'customer'
                },
                {
                    model: Company,
                    as: 'company'
                }
            ]
        });
        if (invoice) {
            res.json(invoice);
        } else {
            res.status(404).json({ message: 'Document not found or access denied' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a document
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
    try {
        const activeCompanyId = req.headers['x-company-id'];
        let { companyId, customerId, type = 'invoice' } = req.body;

        if (activeCompanyId) {
            companyId = activeCompanyId;
        }

        if (!companyId) {
            return res.status(400).json({ message: 'Company ID is required' });
        }

        const Company = require('../models/Company');
        const company = await Company.findByPk(companyId);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        if (req.user.role !== 'SUPER_ADMIN') {
            const accessibleIds = req.user.permissions?.accessibleCompanies || [];
            const isOwner = company.userId === req.user.id;
            const isAuthorized = accessibleIds.includes(parseInt(companyId));

            if (!isOwner && !isAuthorized) {
                return res.status(403).json({ message: 'Access denied' });
            }
        }

        const invoiceData = {
            ...req.body,
            type,
            companyId: parseInt(companyId),
            billedBy: company.companyName,
            userId: req.user.id
        };

        const invoice = await Invoice.create(invoiceData);
        res.status(201).json(invoice);
    } catch (error) {
        console.error('Document Create Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a document
// @route   PUT /api/invoices/:id
// @access  Private
const updateInvoice = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { number: req.params.id }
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
            res.status(404).json({ message: 'Document not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a document
// @route   DELETE /api/invoices/:id
// @access  Private
const deleteInvoice = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        let where = {
            [Op.or]: [
                { id: req.params.id },
                { number: req.params.id }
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
            res.json({ message: 'Document removed' });
        } else {
            res.status(404).json({ message: 'Document not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Generate Next Number
// @route   GET /api/invoices/next-number
// @access  Private
const getNextInvoiceNumber = async (req, res) => {
    try {
        const { type = 'invoice' } = req.query;
        const { Op } = require('sequelize');
        const activeCompanyId = req.headers['x-company-id'];
        let where = { type };

        if (activeCompanyId) {
            where.companyId = activeCompanyId;
        } else if (req.user.role !== 'SUPER_ADMIN') {
            where.userId = req.user.id;
        }

        const lastInvoice = await Invoice.findOne({
            where,
            order: [['createdAt', 'DESC']]
        });

        const prefixes = {
            invoice: 'INV',
            quotation: 'QUT',
            sales_order: 'SO',
            delivery_challan: 'DC'
        };

        const prefix = prefixes[type] || 'INV';
        let nextNum = `${prefix}-001`;

        if (lastInvoice && lastInvoice.number) {
            const parts = lastInvoice.number.split('-');
            if (parts.length === 2 && !isNaN(parts[1])) {
                const nextInt = parseInt(parts[1]) + 1;
                nextNum = `${prefix}-${String(nextInt).padStart(3, '0')}`;
            }
        }

        res.json({ number: nextNum });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const sendDocumentEmailInternal = async ({ invoice, recipientEmail, recipientName, isReceipt, company, protocol, host }) => {
    const Payment = require('../models/Payment');
    const payments = isReceipt ? await Payment.findAll({ where: { invoiceId: invoice.id }, order: [['paymentDate', 'ASC']] }) : [];

    const docType = isReceipt ? 'Payment Receipt' : (
        invoice.type === 'quotation' ? 'Quotation' :
            invoice.type === 'sales_order' ? 'Sales Order' :
                invoice.type === 'delivery_challan' ? 'Delivery Challan' : 'Invoice'
    );
    const customerSnapshot = invoice.customerSnapshot || { name: recipientName || 'Customer' };
    const items = invoice.items || [];

    // Generate PDF in memory using PDFKit
    const pdfBuffer = await new Promise((resolve, reject) => {
        const doc = new PDFDocument({ margin: 50, size: 'A4' });
        const chunks = [];
        doc.on('data', chunk => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // --- Header ---
        doc.fontSize(24).fillColor('#0066CC').text(docType.toUpperCase(), 50, 40);
        doc.moveDown(0.5);

        // Company Info
        doc.fontSize(11).fillColor('#000');
        doc.text(company?.companyName || invoice.billedBy || 'My Company', 50, 75);
        doc.fontSize(9).fillColor('#555');
        if (company?.streetAddress) doc.text(company.streetAddress);
        if (company?.city || company?.state) doc.text(`${company?.city || ''}, ${company?.state || ''} ${company?.postalCode || ''}`);
        if (company?.email || company?.phone) doc.text(`${company?.email || ''} | ${company?.phone || ''}`);

        // Document Info (right side)
        doc.fontSize(10).fillColor('#000');
        const rightX = 380;
        doc.text(`${isReceipt ? 'Receipt for INV' : docType} #: ${invoice.number}`, rightX, 75);
        doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, rightX, 90);
        doc.text(`Status: ${isReceipt ? (parseFloat(invoice.amountPaid) >= parseFloat(invoice.totalAmount) ? 'FULLY PAID' : 'PARTIAL') : (invoice.status || 'draft').toUpperCase()}`, rightX, 105);

        // --- Bill To ---
        const billToY = 145;
        doc.fontSize(11).fillColor('#0066CC').text(isReceipt ? 'Receipt For:' : 'Bill To:', 50, billToY);
        doc.fontSize(10).fillColor('#000');
        doc.text(customerSnapshot.name || 'Customer', 50, billToY + 16);
        if (customerSnapshot.email) doc.text(customerSnapshot.email, 50, billToY + 30);

        let tableY = billToY + 70;

        if (isReceipt) {
            // Receipt Specific Table (Installments)
            doc.rect(50, tableY, 500, 22).fill('#1a1a2e');
            doc.fontSize(9).fillColor('#fff');
            doc.text('Date', 55, tableY + 6);
            doc.text('Method', 150, tableY + 6);
            doc.text('Reference', 300, tableY + 6);
            doc.text('Amount Paid', 460, tableY + 6);
            tableY += 22;

            payments.forEach((p, i) => {
                const bgColor = i % 2 === 0 ? '#f8f9fa' : '#ffffff';
                doc.rect(50, tableY, 500, 20).fill(bgColor);
                doc.fontSize(9).fillColor('#333');
                doc.text(p.paymentDate ? new Date(p.paymentDate).toLocaleDateString('en-GB') : 'N/A', 55, tableY + 5);
                doc.text(p.paymentMethod || 'Cash', 150, tableY + 5);
                doc.text(p.reference || '-', 300, tableY + 5);
                doc.text(`Rs ${parseFloat(p.amount).toLocaleString()}`, 460, tableY + 5);
                tableY += 20;
            });

            tableY += 20;
            doc.fontSize(11).fillColor('#000');
            doc.text('Summary:', 380, tableY);
            doc.fontSize(10);
            doc.text(`Invoice Amount: Rs ${parseFloat(invoice.totalAmount).toLocaleString()}`, 380, tableY + 15);
            doc.fillColor('#28a745').text(`Total Paid: Rs ${parseFloat(invoice.amountPaid).toLocaleString()}`, 380, tableY + 30);
            const balance = parseFloat(invoice.totalAmount) - parseFloat(invoice.amountPaid);
            doc.fillColor('#dc3545').text(`Balance Due: Rs ${balance.toLocaleString()}`, 380, tableY + 45);

            if (balance <= 0) {
                doc.fontSize(16).fillColor('#28a745').text('FULLY PAID & SETTLED', 50, tableY + 60, { align: 'center', width: 500 });
            }
        } else {
            // Standard Invoice Table
            doc.rect(50, tableY, 500, 22).fill('#1a1a2e');
            doc.fontSize(9).fillColor('#fff');
            doc.text('Product', 55, tableY + 6);
            doc.text('Qty', 240, tableY + 6);
            doc.text('Rate', 300, tableY + 6);
            doc.text('Tax %', 380, tableY + 6);
            doc.text('Amount', 460, tableY + 6);
            tableY += 22;

            items.forEach((item, i) => {
                const bgColor = i % 2 === 0 ? '#f8f9fa' : '#ffffff';
                doc.rect(50, tableY, 500, 20).fill(bgColor);
                doc.fontSize(9).fillColor('#333');
                doc.text(item.product || '', 55, tableY + 5, { width: 180 });
                doc.text(String(item.quantity || 0), 240, tableY + 5);
                doc.text(`Rs ${parseFloat(item.rate || 0).toLocaleString()}`, 300, tableY + 5);
                doc.text(`${item.tax || 0}%`, 380, tableY + 5);
                doc.text(`Rs ${parseFloat(item.amount || 0).toLocaleString()}`, 460, tableY + 5);
                tableY += 20;
            });

            tableY += 15;
            doc.fontSize(10).fillColor('#000');
            doc.text('Total:', 380, tableY);
            doc.font('Helvetica-Bold').text(`Rs ${parseFloat(invoice.totalAmount || 0).toLocaleString()}`, 460, tableY);
        }

        // --- Footer ---
        doc.fontSize(8).fillColor('#999');
        doc.text('Thank you for your business!', 50, doc.page.height - 60);
        doc.text(`${company?.companyName || invoice.billedBy || ''}`, 50, doc.page.height - 48);

        doc.end();
    });

    const nodemailer = require('nodemailer');
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'mmt.ranaabuhurairah@gmail.com',
            pass: process.env.EMAIL_PASS
        }
    });

    const fileName = `${invoice.number || 'document'}_${docType.toLowerCase().replace(' ', '_')}.pdf`;

    const mailOptions = {
        from: '"E-Services" <mmt.ranaabuhurairah@gmail.com>',
        to: recipientEmail,
        subject: `${docType} ${invoice.number} from ${company?.companyName || invoice.billedBy || 'E-Services'}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
                    <h1 style="color: #fff; margin: 0;">${docType}</h1>
                    <p style="color: #a8b2c1; margin: 10px 0 0;">${invoice.number}</p>
                </div>
                <div style="padding: 30px; background: #f8f9fa; border: 1px solid #e9ecef;">
                    <p>Dear <strong>${customerSnapshot.name || 'Customer'}</strong>,</p>
                    <p>Please find attached your ${docType.toLowerCase()} <strong>${invoice.number}</strong> for the amount of <strong>Rs ${parseFloat(invoice.totalAmount || 0).toLocaleString()}</strong>.</p>
                    <div style="background: #fff; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; margin: 20px 0;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr><td style="padding: 8px 0; color: #666;">Document #</td><td style="text-align: right; font-weight: bold;">${invoice.number}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;">Date</td><td style="text-align: right;">${invoice.invoiceDate ? new Date(invoice.invoiceDate).toLocaleDateString('en-GB') : 'N/A'}</td></tr>
                            <tr style="border-top: 2px solid #0066CC;"><td style="padding: 12px 0; color: #0066CC; font-weight: bold;">Total Amount</td><td style="text-align: right; font-weight: bold; color: #0066CC; font-size: 18px;">Rs ${parseFloat(invoice.totalAmount || 0).toLocaleString()}</td></tr>
                        </table>
                    </div>
                    <p style="color: #666; font-size: 14px;">If you have any questions, please don't hesitate to reach out.</p>
                    ${(invoice.type === 'quotation' || invoice.type === 'sales_order') ? `
                    <div style="text-align: center; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
                        <p style="font-weight: bold; color: #1a1a2e;">Ready to proceed?</p>
                        <a href="${protocol}://${host}/api/invoices/public/approve/${invoice.id}" 
                           style="display: inline-block; background: #28a745; color: #fff; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 0 10px;">
                           APPROVE ${invoice.type === 'quotation' ? 'QUOTATION' : 'SALES ORDER'}
                        </a>
                    </div>
                    ` : ''}
                </div>
                <div style="text-align: center; padding: 20px; background: #1a1a2e; border-radius: 0 0 10px 10px;">
                    <p style="color: #a8b2c1; margin: 0; font-size: 12px;">Sent from ${company?.companyName || invoice.billedBy || 'E-Services'}</p>
                </div>
            </div>
        `,
        attachments: [{
            filename: fileName,
            content: pdfBuffer,
            contentType: 'application/pdf'
        }]
    };

    return transporter.sendMail(mailOptions);
};

// @desc    Send document via email with PDF attachment
// @route   POST /api/invoices/:id/send-email
// @access  Private
const sendDocumentEmail = async (req, res) => {
    try {
        const { recipientEmail, recipientName, isReceipt } = req.body;
        if (!recipientEmail) {
            return res.status(400).json({ message: 'Recipient email is required' });
        }

        const Company = require('../models/Company');
        const invoice = await Invoice.findByPk(req.params.id);

        if (!invoice) {
            return res.status(404).json({ message: 'Document not found' });
        }

        let company = null;
        if (invoice.companyId) {
            company = await Company.findByPk(invoice.companyId);
        }

        await sendDocumentEmailInternal({
            invoice,
            recipientEmail,
            recipientName,
            isReceipt,
            company,
            protocol: req.protocol,
            host: req.get('host')
        });

        const docType = isReceipt ? 'Payment Receipt' : (invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Sales Order' : 'Invoice');
        res.json({ message: `${docType} sent successfully to ${recipientEmail}` });
    } catch (error) {
        console.error('Send Email Error:', error);
        res.status(500).json({ message: 'Failed to send email: ' + error.message });
    }
};

// @desc    Approve document via public link (Quotation or Sales Order)
// @route   GET /api/invoices/public/approve/:id
// @access  Public
const approvePublicDocument = async (req, res) => {
    try {
        const document = await Invoice.findByPk(req.params.id);

        if (!document || (document.type !== 'quotation' && document.type !== 'sales_order')) {
            return res.status(404).send('<h1>Error: Document not found or cannot be approved</h1>');
        }

        const docTypeLabel = document.type === 'quotation' ? 'Quotation' : 'Sales Order';

        if (document.status === 'approved') {
            // Already approved
            return res.send(`
                <div style="text-align: center; font-family: Arial; padding: 50px;">
                    <h1 style="color: #28a745;">${docTypeLabel} already approved!</h1>
                    <p>This ${docTypeLabel.toLowerCase()} has already been accepted and converted to an invoice.</p>
                </div>
            `);
        }

        // Update status
        await document.update({ status: 'approved' });

        // Generate INV Number
        const { Op } = require('sequelize');
        const lastInvoice = await Invoice.findOne({
            where: { type: 'invoice', companyId: document.companyId },
            order: [['createdAt', 'DESC']]
        });

        let nextNum = 'INV-001';
        if (lastInvoice && lastInvoice.number) {
            const parts = lastInvoice.number.split('-');
            if (parts.length === 2 && !isNaN(parts[1])) {
                nextNum = `INV-${String(parseInt(parts[1]) + 1).padStart(3, '0')}`;
            }
        }

        // Create Invoice from Document
        const invoiceData = {
            ...document.toJSON(),
            id: undefined,
            type: 'invoice',
            status: 'unpaid',
            number: nextNum,
            invoiceDate: new Date(),
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default 7 days
            amountPaid: 0,
            createdAt: undefined,
            updatedAt: undefined
        };

        const newInvoice = await Invoice.create(invoiceData);

        // Fetch company for internal email helper
        const company = await Company.findByPk(newInvoice.companyId);

        // Send the new invoice to the customer automatically
        if (newInvoice.customerSnapshot?.email) {
            try {
                await sendDocumentEmailInternal({
                    invoice: newInvoice,
                    recipientEmail: newInvoice.customerSnapshot.email,
                    recipientName: newInvoice.customerSnapshot.name,
                    isReceipt: false,
                    company,
                    protocol: req.protocol,
                    host: req.get('host')
                });
            } catch (mailErr) {
                console.error('Auto-send Invoice Error:', mailErr);
            }
        }

        // Success Response
        res.send(`
            <div style="text-align: center; font-family: Arial; padding: 50px;">
                <h1 style="color: #28a745;">${docTypeLabel} Approved!</h1>
                <p>Thank you! Your ${docTypeLabel.toLowerCase()} has been approved and converted to Invoice <strong>${nextNum}</strong>.</p>
                <p>An updated invoice has been sent to your email.</p>
            </div>
        `);
    } catch (error) {
        console.error('Approve Error:', error);
        res.status(500).send('<h1>Error approving document</h1>');
    }
};

module.exports = {
    getInvoices,
    getInvoiceById,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    getNextInvoiceNumber,
    sendDocumentEmail,
    approvePublicDocument
};
