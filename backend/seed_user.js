
const { sequelize } = require('./src/config/db');
const { User } = require('./src/models');
const bcrypt = require('bcryptjs');

const seedUser = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection established.');

        const hashedPassword = await bcrypt.hash('admin', 10);

        const [user, created] = await User.findOrCreate({
            where: { email: 'admin' }, // Using 'admin' as username/email for simplicity as requested
            defaults: {
                name: 'Administrator',
                password_hash: hashedPassword,
                role: 'admin',
            },
        });

        if (created) {
            console.log('Admin user created: admin / admin');
        } else {
            console.log('Admin user already exists.');
            // Update password just in case
            user.password_hash = hashedPassword;
            await user.save();
            console.log('Admin password reset to: admin');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error seeding user:', error);
        process.exit(1);
    }
};

seedUser();
