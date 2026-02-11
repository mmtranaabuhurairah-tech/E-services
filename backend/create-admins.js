const sequelize = require('./config/database');
const User = require('./models/User');

/**
 * 🎯 INSTRUCTIONS:
 * 1. Add user emails below in the respective arrays
 * 2. Run: node create-admins.js
 * 3. Users will be assigned their roles
 */

const createAdmins = async () => {
    try {
        console.log('🔄 Assigning roles to users...\n');

        // ✏️ EDIT THESE ARRAYS - Add emails of users you want to make ADMIN or SUPER_ADMIN
        const superAdminEmails = [
            'mmt.ranaabuhurairah@gmail.com',  // Already exists
            // 'another.superadmin@example.com',  // Add more here
        ];

        const adminEmails = [
            // 'admin1@example.com',  // Add admin emails here
            // 'admin2@example.com',
        ];

        // Process SUPER_ADMINs
        console.log('📌 Processing SUPER_ADMINs...');
        for (const email of superAdminEmails) {
            const user = await User.findOne({ where: { email } });
            if (user) {
                user.role = 'SUPER_ADMIN';
                await user.save();
                console.log(`   ✅ ${email} → SUPER_ADMIN`);
            } else {
                console.log(`   ⚠️  ${email} → User not found (needs to register first)`);
            }
        }

        // Process ADMINs
        console.log('\n📌 Processing ADMINs...');
        for (const email of adminEmails) {
            const user = await User.findOne({ where: { email } });
            if (user) {
                user.role = 'ADMIN';
                await user.save();
                console.log(`   ✅ ${email} → ADMIN`);
            } else {
                console.log(`   ⚠️  ${email} → User not found (needs to register first)`);
            }
        }

        // Display all users with roles
        const allUsers = await User.findAll({
            attributes: ['id', 'name', 'email', 'role'],
            order: [['id', 'ASC']]
        });

        console.log('\n📋 All Users in Database:');
        console.table(allUsers.map(u => ({
            ID: u.id,
            Name: u.name,
            Email: u.email,
            Role: u.role
        })));

        console.log('\n✅ Done! Roles assigned successfully.');
        console.log('\n💡 TIP: Users must LOGIN AGAIN to get their new role permissions!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

createAdmins();
