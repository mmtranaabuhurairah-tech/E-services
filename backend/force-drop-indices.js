const sequelize = require('./config/database');

async function forceCleanup() {
    try {
        console.log('--- Force cleaning Invoices indices ---');

        // Get all indices
        const [results] = await sequelize.query("SHOW INDEX FROM Invoices");
        const uniqueIndices = results
            .filter(idx => idx.Non_unique === 0 && idx.Key_name !== 'PRIMARY')
            .map(idx => idx.Key_name);

        // Add specific ones we know about
        const toDrop = new Set([...uniqueIndices]);
        toDrop.add('invoiceNumber');
        for (let i = 1; i <= 50; i++) toDrop.add(`invoiceNumber_${i}`);
        toDrop.add('user_invoice_num');
        toDrop.add('user_inv_unique_v2');

        console.log(`Found ${toDrop.size} potential indices to drop.`);

        for (const indexName of toDrop) {
            try {
                // Check if index exists before dropping to avoid "index does not exist" errors
                const [check] = await sequelize.query(`SHOW INDEX FROM Invoices WHERE Key_name = '${indexName}'`);
                if (check.length > 0) {
                    console.log(`Dropping: ${indexName}`);
                    await sequelize.query(`ALTER TABLE Invoices DROP INDEX ${indexName}`);
                }
            } catch (e) {
                // Ignore if it doesn't exist or other minor errors
                if (!e.message.includes("check that it exists")) {
                    console.error(`Error dropping ${indexName}:`, e.message);
                }
            }
        }

        console.log('✅ All unique indices removed from Invoices table.');
    } catch (e) {
        console.error('❌ Critical Error during force cleanup:', e);
    } finally {
        process.exit();
    }
}

forceCleanup();
