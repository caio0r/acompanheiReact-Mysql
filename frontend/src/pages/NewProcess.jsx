import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const NewProcess = () => {
    const navigate = useNavigate();
    const [stages, setStages] = useState([]);

    // Comprehensive state matching db models and user requirements
    const [formData, setFormData] = useState({
        provider_name: '',
        representative_name: '',
        cnpj: '',
        contact_email: '',
        unidade: '',
        tipo_servico: '',
        current_stage_id: '',
        status: 'AGUARDANDO FORMALIZAÇÃO', // default status
        contract_manager: '',
        objeto_contrato: '',
        tipo_contrato: '',
        observacao: '',
        requisicao: '',
        id_projeto: '',
        vigencia_inicio: '',
        vigencia_fim: '',
        status_ariba: 'ARIBA - JURÍDICO', // default ariba status
        centro_custo: '',
        crm: '',
        finalizacao_ariba: '',
        regra_repasse: '',
        reajuste: '',
        categoria: '',
        administrador: '',
        email_admin: '',
        testemunha: '',
        email_testemunha: '',
        data_assinatura: ''
    });

    const aribaOptions = [
        "ARIBA - JURÍDICO",
        "REGRAS DE REPASSE",
        "PENDENTE - DOCUMENTAÇÃO",
        "ARIBA - ASSINATURAS",
        "ARIBA - REVISÃO DE CONTRAPARTE",
        "EM NEGOCIAÇÃO",
        "COMPRAS",
        "VIGÊNCIA SUPERIOR Á 120 DIAS",
        "ARIBA - REVISÃO COM COMPRADOR",
        "ACIONADO ÁREA SOLICITANTE",
        "ARIBA - REVISÃO DO SOLICITANTE",
        "ARIBA - SUPRIMENTOS",
        "VIGÊNCIA INFERIOR Á 120 DIAS",
        "CONTRATO VITALÍCIO"
    ];

    const statusOptions = [
        "AGUARDANDO FORMALIZAÇÃO",
        "EM FORMALIZAÇÃO",
        "FORMALIZADO"
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [stagesRes] = await Promise.all([
                    api.get('/stages'),
                ]);
                setStages(stagesRes.data);

                if (stagesRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, current_stage_id: stagesRes.data[0].id }));
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/processes', formData);
            navigate('/processes');
        } catch (error) {
            console.error('Error creating process:', error);
            alert('Erro ao criar processo');
        }
    };

    return (
        <div className="max-w-5xl mx-auto bg-white p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Novo Processo de Credenciamento</h2>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Section 1: Basic Info */}
                <div className="bg-gray-50 p-4 rounded border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">Informações Básicas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Empresa (Prestador) *</label>
                            <input
                                type="text"
                                required
                                name="provider_name"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.provider_name}
                                onChange={handleChange}
                                placeholder="Nome da Empresa"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Médico Representante</label>
                            <input
                                type="text"
                                name="representative_name"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.representative_name}
                                onChange={handleChange}
                                placeholder="Nome do Médico"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ</label>
                            <input
                                type="text"
                                name="cnpj"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.cnpj}
                                onChange={handleChange}
                                placeholder="00.000.000/0000-00 (Opcional)"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail do Representante</label>
                            <input
                                type="email"
                                name="contact_email"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.contact_email}
                                onChange={handleChange}
                                placeholder="email@exemplo.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">CRM do Representante</label>
                            <input
                                type="text"
                                name="crm"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.crm}
                                onChange={handleChange}
                                placeholder="CRM"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Unidade</label>
                            <input
                                type="text"
                                name="unidade"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.unidade}
                                onChange={handleChange}
                                placeholder="Ex: Brasília III e IV"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Serviço</label>
                            <input
                                type="text"
                                name="tipo_servico"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.tipo_servico}
                                onChange={handleChange}
                                placeholder="Ex: Serviços Médicos"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Etapa Atual no Sistema *</label>
                            <input
                                type="text"
                                disabled
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-gray-100 text-gray-500 cursor-not-allowed"
                                value="Em Andamento"
                            />
                        </div>
                    </div>
                </div>

                {/* Section 2: Contract Details */}
                <div className="bg-gray-50 p-4 rounded border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">Detalhes do Contrato</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status Ariba</label>
                            <select
                                name="status_ariba"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.status_ariba}
                                onChange={handleChange}
                            >
                                {aribaOptions.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status do Contrato</label>
                            <select
                                name="status"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                {statusOptions.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Contrato</label>
                            <input
                                type="text"
                                name="tipo_contrato"
                                placeholder="Ex: Novo, Aditivo"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.tipo_contrato}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="md:col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Objeto do Contrato</label>
                            <textarea
                                name="objeto_contrato"
                                rows="2"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.objeto_contrato}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Gestor do Contrato *</label>
                            <input
                                type="text"
                                required
                                name="contract_manager"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.contract_manager}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Requisição</label>
                            <input
                                type="text"
                                name="requisicao"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.requisicao}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ID (Cód. Proj) / CW / CRW</label>
                            <input
                                type="text"
                                name="id_projeto"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.id_projeto}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Início da Vigência</label>
                            <input
                                type="date"
                                name="vigencia_inicio"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.vigencia_inicio}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Término da Vigência</label>
                            <input
                                type="date"
                                name="vigencia_fim"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.vigencia_fim}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Centro de Custo</label>
                            <input
                                type="text"
                                name="centro_custo"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.centro_custo}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Finalização no Ariba</label>
                            <input
                                type="text"
                                name="finalizacao_ariba"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.finalizacao_ariba}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Regra de Repasse</label>
                            <input
                                type="text"
                                name="regra_repasse"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.regra_repasse}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Reajuste (Índice)</label>
                            <input
                                type="text"
                                name="reajuste"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.reajuste}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                            <input
                                type="text"
                                name="categoria"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.categoria}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Data de Assinatura</label>
                            <input
                                type="date"
                                name="data_assinatura"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.data_assinatura}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* Section 3: Assinaturas e Responsáveis */}
                <div className="bg-gray-50 p-4 rounded border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800">Assinaturas e Responsáveis</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Administrador</label>
                            <input
                                type="text"
                                name="administrador"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.administrador}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail do Administrador</label>
                            <input
                                type="email"
                                name="email_admin"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.email_admin}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Testemunha</label>
                            <input
                                type="text"
                                name="testemunha"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.testemunha}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail da Testemunha</label>
                            <input
                                type="email"
                                name="email_testemunha"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.email_testemunha}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="md:col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Observação</label>
                            <textarea
                                name="observacao"
                                rows="2"
                                className="block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                value={formData.observacao}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={() => navigate('/processes')}
                        className="mr-4 px-6 py-2 border border-gray-300 text-gray-700 bg-white rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 border border-transparent text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Criar Processo
                    </button>
                </div>
            </form>
        </div>
    );
};

export default NewProcess;
