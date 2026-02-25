
const { sequelize } = require('./src/config/db');
const { Provider, Process, ProcessHistory } = require('./src/models');

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        // Find the duplicate provider (ID 2 based on previous output)
        const duplicateProviderId = 2;

        console.log(`Deleting processes for provider ${duplicateProviderId}...`);
        // Find processes for this provider
        const processes = await Process.findAll({ where: { provider_id: duplicateProviderId } });

        for (const process of processes) {
            // Delete history first
            await ProcessHistory.destroy({ where: { process_id: process.id } });
            // Delete process
            await process.destroy();
        }

        console.log(`Deleting provider ${duplicateProviderId}...`);
        await Provider.destroy({ where: { id: duplicateProviderId } });

        console.log('Duplicate removed successfully.');
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
})();
