const sequelize = require('./config/database');
const queryInterface = sequelize.getQueryInterface();

async function cleanupIndices() {
    try {
        console.log('--- Cleaning up indices ---');
        const indices = await queryInterface.showIndex('Invoices');

        for (const index of indices) {
            if (index.name.startsWith('invoiceNumber') || index.name === 'user_invoice_num') {
                console.log(`Dropping index: ${index.name}`);
                try {
                    await queryInterface.removeIndex('Invoices', index.name);
                } catch (e) {
                    console.error(`Failed to drop ${index.name}:`, e.message);
                }
            }
        }

        console.log('--- Creating composite unique index ---');
        await queryInterface.addIndex('Invoices', ['invoiceNumber', 'userId'], {
            unique: true,
            name: 'user_invoice_num'
        });

        console.log('✅ Indices cleaned and composite index created');
    } catch (e) {
        console.error('❌ Error during cleanup:', e);
    } finally {
        process.exit();
    }
}

cleanupIndices();
