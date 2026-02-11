const sequelize = require('./config/database');
const User = require('./models/User');

const addRoleColumn = async () => {
    try {
        console.log('🔄 Starting role column migration...');

        // Sync the User model with force: false (won't drop table)
        await User.sync({ alter: true });

        console.log('✅ Role column added successfully!');

        // Update existing users to have default role
        const usersWithoutRole = await User.findAll({
            where: {
                role: null
            }
        });

        if (usersWithoutRole.length > 0) {
            console.log(`📝 Found ${usersWithoutRole.length} users without role. Setting default role...`);

            for (const user of usersWithoutRole) {
                user.role = 'USER';
                await user.save();
            }

            console.log('✅ All users updated with default role!');
        } else {
            console.log('✅ All users already have roles assigned.');
        }

        // Display all users with their roles
        const allUsers = await User.findAll({
            attributes: ['id', 'name', 'email', 'role']
        });

        console.log('\n📋 Current Users:');
        console.table(allUsers.map(u => ({
            ID: u.id,
            Name: u.name,
            Email: u.email,
            Role: u.role
        })));

        console.log('\n💡 To make a user ADMIN, run:');
        console.log('   UPDATE Users SET role = \'ADMIN\' WHERE email = \'user@example.com\';');
        console.log('\n💡 To make a user SUPER_ADMIN, run:');
        console.log('   UPDATE Users SET role = \'SUPER_ADMIN\' WHERE email = \'user@example.com\';');

        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

addRoleColumn();
