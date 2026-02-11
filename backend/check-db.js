const sequelize = require('./config/database');
const queryInterface = sequelize.getQueryInterface();

async function checkIndices() {
    try {
        const indices = await queryInterface.showIndex('Invoices');
        console.log('INDICES:', JSON.stringify(indices, null, 2));
    } catch (e) {
        console.error(e);
    } finally {
        process.exit();
    }
}

checkIndices();
