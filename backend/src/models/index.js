
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'analyst', 'viewer'), defaultValue: 'viewer' },
});

const Stage = sequelize.define('Stage', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    sla_hours: { type: DataTypes.INTEGER, defaultValue: 24 },
    order_index: { type: DataTypes.INTEGER, allowNull: false },
});

const Provider = sequelize.define('Provider', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    cnpj: { type: DataTypes.STRING, allowNull: false, unique: true },
    service_type: { type: DataTypes.STRING },
    contact_email: { type: DataTypes.STRING },

    // New Fields matching Excel
    unidade: { type: DataTypes.STRING }, // Unidade (e.g., Brasilia III e IV)
    representative_name: { type: DataTypes.STRING }, // Medico Representante
    crm: { type: DataTypes.STRING }, // CRM
    cnae: { type: DataTypes.STRING }, // CNAE
    contact_phone: { type: DataTypes.STRING }, // Phone if available
});

const Process = sequelize.define('Process', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    status: { type: DataTypes.STRING, defaultValue: 'Active' }, // Changed to STRING to match spreadsheet flexibility if needed, or keep ENUM
    contract_manager: { type: DataTypes.STRING },

    // New Fields matching Excel
    objeto_contrato: { type: DataTypes.STRING }, // Objeto do Contrato
    tipo_contrato: { type: DataTypes.STRING }, // Tipo de Contrato (e.g., Aditivo)
    observacao: { type: DataTypes.TEXT }, // Observação
    requisicao: { type: DataTypes.STRING }, // Requisição
    id_projeto: { type: DataTypes.STRING }, // ID(Cód. Proj) / CW / CRW
    vigencia_inicio: { type: DataTypes.DATEONLY }, // Inicio da Vigência
    vigencia_fim: { type: DataTypes.DATEONLY }, // Finalização da Vigência
    status_ariba: { type: DataTypes.STRING }, // Criação no Ariba / Finalização no Ariba
    finalizacao_ariba: { type: DataTypes.STRING }, // Finalização no Ariba
    centro_custo: { type: DataTypes.STRING }, // Centro de Custo

    // Additional Detailed Fields
    regra_repasse: { type: DataTypes.STRING },
    reajuste: { type: DataTypes.STRING },
    categoria: { type: DataTypes.STRING },
    administrador: { type: DataTypes.STRING },
    email_admin: { type: DataTypes.STRING },
    testemunha: { type: DataTypes.STRING },
    email_testemunha: { type: DataTypes.STRING },
    data_assinatura: { type: DataTypes.DATEONLY },

    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

const ProcessHistory = sequelize.define('ProcessHistory', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    status: { type: DataTypes.STRING, allowNull: false },
    enter_time: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    exit_time: { type: DataTypes.DATE },
    duration_seconds: { type: DataTypes.INTEGER },
});

// Associations
Process.belongsTo(Provider, { foreignKey: 'provider_id' });
Provider.hasMany(Process, { foreignKey: 'provider_id' });

Process.belongsTo(Stage, { foreignKey: 'current_stage_id' });
Stage.hasMany(Process, { foreignKey: 'current_stage_id' });

ProcessHistory.belongsTo(Process, { foreignKey: 'process_id' });
Process.hasMany(ProcessHistory, { foreignKey: 'process_id' });

ProcessHistory.belongsTo(Stage, { foreignKey: 'stage_id' });
Stage.hasMany(ProcessHistory, { foreignKey: 'stage_id' });

module.exports = { User, Stage, Provider, Process, ProcessHistory };
