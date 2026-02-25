
const { sequelize } = require('./src/config/db');
const models = require('./src/models');

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection established.');

        // Sync all models (force: true will drop tables if they exist - use with caution in production)
        // For development, alter: true is safer to keep data but update schema
        await sequelize.sync({ alter: true });
        console.log('Database synchronized successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error synchronizing database:', error);
        process.exit(1);
    }
};

syncDatabase();
