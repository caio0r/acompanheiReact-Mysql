
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false,
    }
);

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        // Find the duplicate provider ID
        const duplicates = await sequelize.query(
            "SELECT id, cnpj FROM Providers WHERE cnpj = '00.000.000/0001-00'",
            { type: Sequelize.QueryTypes.SELECT }
        );

        if (duplicates.length > 1) {
            // Keep the first one, delete the rest
            const keepId = duplicates[0].id;
            const deleteIds = duplicates.slice(1).map(d => d.id);

            console.log(`Keeping Provider ID ${keepId}, deleting IDs: ${deleteIds.join(', ')}`);

            for (const idToDelete of deleteIds) {
                // Delete ProcessHistory first (linked to Process)
                // We need to find process IDs first
                const processes = await sequelize.query(
                    `SELECT id FROM Processes WHERE provider_id = ${idToDelete}`,
                    { type: Sequelize.QueryTypes.SELECT }
                );

                const processIds = processes.map(p => p.id);

                if (processIds.length > 0) {
                    console.log(`Deleting histories for processes: ${processIds.join(', ')}`);
                    await sequelize.query(
                        `DELETE FROM ProcessHistories WHERE process_id IN (${processIds.join(', ')})`
                    );

                    console.log(`Deleting processes: ${processIds.join(', ')}`);
                    await sequelize.query(
                        `DELETE FROM Processes WHERE id IN (${processIds.join(', ')})`
                    );
                }

                console.log(`Deleting Provider ID ${idToDelete}`);
                await sequelize.query(
                    `DELETE FROM Providers WHERE id = ${idToDelete}`
                );
            }
            console.log('Duplicates removed.');
        } else {
            console.log('No duplicates found.');
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
})();
