const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // Personal Details
    phoneNumber: DataTypes.STRING,
    address: DataTypes.STRING,
    city: DataTypes.STRING,
    country: DataTypes.STRING,
    cnic: DataTypes.STRING,

    // Security / OTP
    otp: DataTypes.STRING,
    otpExpires: DataTypes.DATE,
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'USER',
        validate: {
            isIn: [['USER', 'ADMIN', 'SUPER_ADMIN']]
        }
    },
    permissions: {
        type: DataTypes.JSON,
        defaultValue: {
            // Module-level permissions
            companies: { create: true, read: true, update: true, delete: false },
            customers: { create: true, read: true, update: true, delete: false },
            invoices: { create: true, read: true, update: true, delete: false },
            payments: { create: true, read: true, update: true, delete: false },
            // Data-level access (IDs allowed)
            accessibleCompanies: [], // Array of Company IDs
            accessibleCustomers: []  // Array of Customer IDs
        }
    }
}, {
    timestamps: true
});

module.exports = User;
