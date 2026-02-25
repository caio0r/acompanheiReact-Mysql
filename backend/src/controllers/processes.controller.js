
const { Process, ProcessHistory, Provider, Stage } = require('../models');

exports.create = async (req, res) => {
    try {
        const {
            provider_id, provider_name, representative_name, cnpj, contact_email, unidade, tipo_servico, crm,
            current_stage_id, contract_manager,
            objeto_contrato, tipo_contrato, observacao,
            requisicao, id_projeto, vigencia_inicio, vigencia_fim,
            status_ariba, centro_custo,
            finalizacao_ariba, regra_repasse, reajuste, categoria,
            administrador, email_admin, testemunha, email_testemunha, data_assinatura
        } = req.body;

        let final_provider_id = provider_id;

        if (provider_name) {
            const actualCnpj = cnpj || `PENDING-${Date.now()}`;
            let [provider] = await Provider.findOrCreate({
                where: { name: provider_name },
                defaults: {
                    name: provider_name,
                    representative_name: representative_name || '',
                    cnpj: actualCnpj,
                    contact_email: contact_email || '',
                    unidade: unidade || '',
                    service_type: tipo_servico || '',
                    crm: crm || ''
                }
            });

            // Update existing provider if new data is provided
            let changed = false;
            if (provider) {
                if (representative_name && provider.representative_name !== representative_name) { provider.representative_name = representative_name; changed = true; }
                if (cnpj && provider.cnpj.startsWith('PENDING')) { provider.cnpj = cnpj; changed = true; }
                if (contact_email && provider.contact_email !== contact_email) { provider.contact_email = contact_email; changed = true; }
                if (unidade && provider.unidade !== unidade) { provider.unidade = unidade; changed = true; }
                if (tipo_servico && provider.service_type !== tipo_servico) { provider.service_type = tipo_servico; changed = true; }
                if (crm && provider.crm !== crm) { provider.crm = crm; changed = true; }
                if (changed) await provider.save();
            }
            final_provider_id = provider.id;
        }

        const processObj = await Process.create({
            provider_id: final_provider_id,
            current_stage_id,
            contract_manager,
            objeto_contrato,
            tipo_contrato,
            observacao,
            requisicao,
            id_projeto,
            vigencia_inicio,
            vigencia_fim,
            status_ariba,
            finalizacao_ariba,
            centro_custo,
            regra_repasse,
            reajuste,
            categoria,
            administrador,
            email_admin,
            testemunha,
            email_testemunha,
            data_assinatura: data_assinatura || null
        });

        // Record initial history
        const stage = await Stage.findByPk(current_stage_id);
        await ProcessHistory.create({
            process_id: processObj.id,
            stage_id: current_stage_id,
            status: 'Entered Stage',
            enter_time: new Date(),
        });

        res.status(201).json(processObj);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.findAll = async (req, res) => {
    try {
        const processes = await Process.findAll({
            include: [Provider, Stage],
        });
        res.json(processes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateStage = async (req, res) => {
    try {
        const { id } = req.params;
        const { new_stage_id } = req.body;

        const process = await Process.findByPk(id);
        if (!process) {
            return res.status(404).json({ error: 'Process not found' });
        }

        const old_stage_id = process.current_stage_id;

        // Update history for outgoing stage
        const lastHistory = await ProcessHistory.findOne({
            where: { process_id: id, stage_id: old_stage_id, exit_time: null },
            order: [['enter_time', 'DESC']]
        });

        if (lastHistory) {
            const exitTime = new Date();
            lastHistory.exit_time = exitTime;
            lastHistory.duration_seconds = Math.floor((exitTime - lastHistory.enter_time) / 1000);
            await lastHistory.save();
        }

        // Update process
        process.current_stage_id = new_stage_id;
        await process.save();

        // Create history for new stage
        await ProcessHistory.create({
            process_id: id,
            stage_id: new_stage_id,
            status: 'Entered Stage',
            enter_time: new Date(),
        });

        res.json(process);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const processItem = await Process.findByPk(id);
        if (!processItem) {
            return res.status(404).json({ error: 'Process not found' });
        }

        processItem.status = status;
        await processItem.save();

        res.json(processItem);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
