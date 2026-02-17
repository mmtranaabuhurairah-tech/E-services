const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Customer = sequelize.define('Customer', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    // Basic Info
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: DataTypes.STRING,
    mobile: DataTypes.STRING,

    // Identifiers
    customerType: {
        type: DataTypes.STRING,
        defaultValue: 'Individual' // Individual or Business
    },
    companyName: DataTypes.STRING,
    businessAlias: DataTypes.STRING,
    industry: DataTypes.STRING,
    uniqueKey: DataTypes.STRING,
    referenceId: DataTypes.STRING,

    // Address (Billing)
    country: DataTypes.STRING,
    state: DataTypes.STRING,
    city: DataTypes.STRING,
    address: DataTypes.STRING,
    postalCode: DataTypes.STRING,

    // Address (Shipping)
    shippingName: DataTypes.STRING,
    shippingCountry: DataTypes.STRING,
    shippingState: DataTypes.STRING,
    shippingCity: DataTypes.STRING,
    shippingAddress: DataTypes.STRING,
    shippingPostalCode: DataTypes.STRING,

    // Financials
    currency: { type: DataTypes.STRING, defaultValue: 'PKR' },
    taxId: DataTypes.STRING,
    taxRate: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    openingBalance: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    creditLimit: { type: DataTypes.FLOAT, defaultValue: 0.0 },
    paymentTerms: DataTypes.STRING, // e.g., Net 30
    dueDateDays: { type: DataTypes.INTEGER, defaultValue: 30 },

    // Contact (Additional)
    whatsapp: DataTypes.STRING,
    secondaryEmail: DataTypes.STRING,
    website: DataTypes.STRING,
    showEmailInvoice: { type: DataTypes.BOOLEAN, defaultValue: false },
    showPhoneInvoice: { type: DataTypes.BOOLEAN, defaultValue: false },

    // Other
    notes: DataTypes.TEXT,
    status: {
        type: DataTypes.STRING,
        defaultValue: 'Active'
    },

    // Relationship
    companyId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    timestamps: true
});

module.exports = Customer;
