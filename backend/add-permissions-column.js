const sequelize = require('./config/database');
const User = require('./models/User');

const addPermissionsColumn = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // Get table description
        const tableDesc = await sequelize.getQueryInterface().describeTable('Users');

        if (!tableDesc.permissions) {
            console.log('Adding permissions column...');
            await sequelize.getQueryInterface().addColumn('Users', 'permissions', {
                type: sequelize.Sequelize.JSON,
                defaultValue: {
                    companies: { create: true, read: true, update: true, delete: false },
                    customers: { create: true, read: true, update: true, delete: false },
                    invoices: { create: true, read: true, update: true, delete: false },
                    payments: { create: true, read: true, update: true, delete: false }
                }
            });
            console.log('Permissions column added successfully.');
        } else {
            console.log('Permissions column already exists.');
        }

    } catch (error) {
        console.error('Unable to connect to the database or add column:', error);
    } finally {
        await sequelize.close();
    }
};

addPermissionsColumn();
