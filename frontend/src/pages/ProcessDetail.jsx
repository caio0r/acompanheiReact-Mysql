
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const ProcessDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [process, setProcess] = useState(null);
    const [stages, setStages] = useState([]);
    const [history, setHistory] = useState([]); // This would need a specific endpoint or inclusion in finding process
    // For MVP, since we didn't implement a specific 'get process with history' endpoint fully yet (just findAll),
    // we might need to rely on what we have or add that endpoint. 
    // Wait, findAll includes Provider and Stage. 
    // Ideally we should have a `GET /processes/:id` with history. 
    // I'll stick to basic display for now and maybe add the history endpoint quickly if needed?
    // Let's assume we can fetch the process.

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // We need a specific endpoint for single process to be clean, 
                // but for now let's filter from the list or add the endpoint. 
                // Adding the endpoint is better.
                // Let's assume I'll add `GET /processes/:id` in backend.
                const pRes = await api.get(`/processes`);
                const found = pRes.data.find(p => p.id === parseInt(id)); // Temporary hack
                setProcess(found);

                const sRes = await api.get('/stages');
                setStages(sRes.data);

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const handleStageChange = async (newStageId) => {
        try {
            await api.put(`/processes/${id}/stage`, { new_stage_id: newStageId });
            // Refresh data
            const pRes = await api.get(`/processes`);
            const found = pRes.data.find(p => p.id === parseInt(id));
            setProcess(found);
            alert('Etapa atualizada com sucesso!');
        } catch (error) {
            console.error(error);
            alert('Erro ao atualizar etapa');
        }
    };

    if (loading) return <div>Carregando...</div>;
    if (!process) return <div>Processo não encontrado</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">Detalhes do Processo #{process.id}</h2>
                <button onClick={() => navigate('/processes')} className="text-gray-600 hover:text-gray-900">
                    Voltar
                </button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Informações Gerais</h3>
                </div>
                <div className="border-t border-gray-200">
                    <dl>
                        <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Prestador</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{process.Provider?.name}</dd>
                        </div>
                        <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Gestor</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{process.contract_manager}</dd>
                        </div>
                        <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Status</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{process.status}</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="bg-white shadow sm:rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Movimentação de Etapa</h3>
                <div className="flex items-center gap-4">
                    <span>Etapa Atual: <strong>{process.Stage?.name}</strong></span>

                    <select
                        className="border border-gray-300 rounded p-2"
                        value={process.current_stage_id}
                        onChange={(e) => handleStageChange(e.target.value)}
                    >
                        {stages.map(s => (
                            <option key={s.id} value={s.id}>{s.name} (SLA: {s.sla_hours}h)</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ProcessDetail;
