
const { sequelize } = require('./src/config/db');
const { Stage } = require('./src/models');

const seedData = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    const stages = [
      { name: 'Recebimento de Documentos', sla_hours: 24, order_index: 1 },
      { name: 'Análise Jurídica', sla_hours: 48, order_index: 2 },
      { name: 'Negociação (se necessário)', sla_hours: 72, order_index: 3 },
      { name: 'Assinatura Prestador', sla_hours: 48, order_index: 4 },
      { name: 'Assinatura Contratante', sla_hours: 48, order_index: 5 },
      { name: 'Cadastro SAP', sla_hours: 24, order_index: 6 },
      { name: 'Ativação', sla_hours: 24, order_index: 7 },
    ];

    for (const stage of stages) {
      await Stage.findOrCreate({
        where: { name: stage.name },
        defaults: stage,
      });
    }

    console.log('Stages seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
