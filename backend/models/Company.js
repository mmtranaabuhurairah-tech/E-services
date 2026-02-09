const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Company = sequelize.define('Company', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    // Logo
    logo: {
        type: DataTypes.TEXT('long'), // Base64 strings can be large
        allowNull: true
    },
    // Basic Information
    companyName: { type: DataTypes.STRING, allowNull: false },
    registrationNumber: DataTypes.STRING,
    tradeName: DataTypes.STRING,
    businessAlias: DataTypes.STRING,
    industry: DataTypes.STRING,
    companyType: DataTypes.STRING,
    uniqueKey: DataTypes.STRING,
    companyStatus: {
        type: DataTypes.STRING,
        defaultValue: 'Active'
    },
    businessDescription: DataTypes.TEXT,

    // Contact Information
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    secondaryEmail: DataTypes.STRING,
    showEmailInvoice: { type: DataTypes.BOOLEAN, defaultValue: false },
    fax: DataTypes.STRING,
    whatsapp: DataTypes.STRING,
    showPhoneInvoice: { type: DataTypes.BOOLEAN, defaultValue: false },
    website: DataTypes.STRING,

    // Address Information
    country: DataTypes.STRING,
    state: DataTypes.STRING,
    city: DataTypes.STRING,
    streetAddress: DataTypes.STRING,
    postalCode: DataTypes.STRING,

    // Tax & Legal Information
    taxId: DataTypes.STRING,
    taxRate: DataTypes.FLOAT,
    vatNumber: DataTypes.STRING,
    legalStatus: DataTypes.STRING,
    fiscalYearEnd: DataTypes.DATEONLY,

    // Banking Information (Storing as JSON for simplicity)
    bankAccounts: {
        type: DataTypes.JSON,
        defaultValue: []
    },

    // Management & Employees
    ceo: DataTypes.STRING,
    chairman: DataTypes.STRING,
    cfo: DataTypes.STRING,
    coo: DataTypes.STRING,
    annualRevenue: DataTypes.STRING,

    // Shipping Details
    shippingName: DataTypes.STRING,
    shippingCountry: DataTypes.STRING,
    shippingState: DataTypes.STRING,
    shippingCity: DataTypes.STRING,
    shippingAddress: DataTypes.STRING,
    shippingPostalCode: DataTypes.STRING,

    // Metadata
    // user_id will be handled by associations or manual column if needed
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true // Keeping it true initially for transition, can be tightened later
    }
}, {
    timestamps: true
});

module.exports = Company;
