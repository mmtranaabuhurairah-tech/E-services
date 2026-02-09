const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    invoiceId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    amount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    paymentDate: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    paymentMethod: {
        type: DataTypes.STRING,
        defaultValue: 'Cash'
    },
    note: DataTypes.TEXT,
    reference: DataTypes.STRING,
    bankAccountId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'Banks',
            key: 'id'
        }
    },

    // Who recorded it
    userId: DataTypes.INTEGER

}, {
    timestamps: true
});

module.exports = Payment;
