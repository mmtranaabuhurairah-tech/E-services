const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Invoice = sequelize.define('Invoice', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false
    },
    referenceNumber: DataTypes.STRING,
    invoiceDate: DataTypes.DATEONLY,
    dueDate: DataTypes.DATEONLY,
    status: {
        type: DataTypes.STRING,
        defaultValue: 'draft',
        // Common statuses: draft, paid, unpaid, overdue
    },

    // Biller Info
    billedBy: DataTypes.STRING, // Company Name Snapshot
    companyId: DataTypes.INTEGER, // Foreign Key

    // Customer Info
    customerId: DataTypes.INTEGER, // Foreign Key
    customerSnapshot: DataTypes.JSON, // Stores { name, email, address } at time of invoice

    currency: DataTypes.STRING,

    // Financials
    items: {
        type: DataTypes.JSON, // Array of objects: { product, quantity, rate, amount }
        defaultValue: []
    },
    additionalCharges: {
        type: DataTypes.JSON, // Array of objectsL { name, amount }
        defaultValue: []
    },
    globalDiscount: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    totalAmount: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    amountPaid: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    paymentMode: DataTypes.STRING,

    // Details
    notes: DataTypes.TEXT,
    terms: DataTypes.TEXT,
    bankAccount: DataTypes.STRING,
    signatureName: DataTypes.STRING,
    signatureUrl: DataTypes.TEXT('long'),

    // Recurring
    recurring: { type: DataTypes.BOOLEAN, defaultValue: false },
    recurringFrequency: DataTypes.STRING,
    recurringInterval: DataTypes.STRING,

    // Metadata
    type: {
        type: DataTypes.ENUM('invoice', 'quotation', 'sales_order', 'delivery_challan'),
        defaultValue: 'invoice'
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: false
    }

}, {
    timestamps: true
});

module.exports = Invoice;
