const sequelize = require('./config/database');

const addRoleColumnManual = async () => {
    try {
        console.log('🔄 Adding role column manually...\n');

        // Add role column if it doesn't exist
        await sequelize.query(`
            ALTER TABLE Users 
            ADD COLUMN IF NOT EXISTS role VARCHAR(255) DEFAULT 'USER';
        `);

        console.log('✅ Role column added successfully!');

        // Update NULL roles to USER
        await sequelize.query(`
            UPDATE Users 
            SET role = 'USER' 
            WHERE role IS NULL OR role = '';
        `);

        console.log('✅ Default roles assigned!');

        // Show all users
        const [users] = await sequelize.query(`
            SELECT id, name, email, role 
            FROM Users 
            ORDER BY id;
        `);

        console.log('\n📋 Current Users:');
        console.table(users);

        console.log('\n💡 To assign roles, you can:');
        console.log('1. Edit assign-admin-roles.js with correct emails');
        console.log('2. Run: node assign-admin-roles.js');
        console.log('\nOr manually run SQL:');
        console.log('   UPDATE Users SET role = \'ADMIN\' WHERE email = \'your@email.com\';');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

addRoleColumnManual();
