const sequelize = require('./config/database');

const addRoleColumnDirect = async () => {
    try {
        console.log('🔄 Checking and adding role column...\n');

        // Check if column exists
        const [columns] = await sequelize.query(`
            SHOW COLUMNS FROM Users LIKE 'role';
        `);

        if (columns.length === 0) {
            console.log('📝 Role column does not exist. Adding...');

            await sequelize.query(`
                ALTER TABLE Users 
                ADD COLUMN role VARCHAR(255) DEFAULT 'USER';
            `);

            console.log('✅ Role column added successfully!');
        } else {
            console.log('✅ Role column already exists!');
        }

        // Update NULL or empty roles to USER
        const [updateResult] = await sequelize.query(`
            UPDATE Users 
            SET role = 'USER' 
            WHERE role IS NULL OR role = '';
        `);

        console.log(`✅ Updated ${updateResult.affectedRows || 0} users with default role!`);

        // Show all users
        const [users] = await sequelize.query(`
            SELECT id, name, email, role 
            FROM Users 
            ORDER BY id;
        `);

        console.log('\n📋 Current Users:');
        console.table(users);

        console.log('\n🎯 Next Steps:');
        console.log('1. Edit "assign-admin-roles.js" file');
        console.log('2. Change the email addresses to match your users');
        console.log('3. Run: node assign-admin-roles.js');
        console.log('\n💡 Or run SQL directly in your database:');
        console.log('   UPDATE Users SET role = \'ADMIN\' WHERE email = \'admin@example.com\';');
        console.log('   UPDATE Users SET role = \'SUPER_ADMIN\' WHERE email = \'super@example.com\';');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('\nFull error:', error);
        process.exit(1);
    }
};

addRoleColumnDirect();
