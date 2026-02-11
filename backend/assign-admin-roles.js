const sequelize = require('./config/database');
const User = require('./models/User');

const assignAdminRoles = async () => {
    try {
        console.log('🔄 Assigning admin roles...\n');

        // You can modify these emails to match your users
        const adminEmail = 'mmt.ranaabuhurairah@gmail.com';  // This will be ADMIN
        const superAdminEmail = 'mmt.ranaabuhurairah@gmail.com';  // This will be SUPER_ADMIN (same user for now)

        // Find and update ADMIN
        const adminUser = await User.findOne({ where: { email: adminEmail } });
        if (adminUser) {
            adminUser.role = 'ADMIN';
            await adminUser.save();
            console.log(`✅ ${adminEmail} is now ADMIN`);
        } else {
            console.log(`⚠️  User ${adminEmail} not found`);
        }

        // Find and update SUPER_ADMIN
        const superAdminUser = await User.findOne({ where: { email: superAdminEmail } });
        if (superAdminUser) {
            superAdminUser.role = 'SUPER_ADMIN';
            await superAdminUser.save();
            console.log(`✅ ${superAdminEmail} is now SUPER_ADMIN`);
        } else {
            console.log(`⚠️  User ${superAdminEmail} not found`);
        }

        // Display all users
        const allUsers = await User.findAll({
            attributes: ['id', 'name', 'email', 'role'],
            order: [['id', 'ASC']]
        });

        console.log('\n📋 All Users with Roles:');
        console.table(allUsers.map(u => ({
            ID: u.id,
            Name: u.name,
            Email: u.email,
            Role: u.role
        })));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

assignAdminRoles();
