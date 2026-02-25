import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        completed: 0,
        delayed: 0,
    });
    const [recentProcesses, setRecentProcesses] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/processes');
                const processes = response.data;
                setStats({
                    total: processes.length,
                    active: processes.filter(p => p.status !== 'Completed').length,
                    completed: processes.filter(p => p.status === 'Completed').length,
                    delayed: 0, // Logic to be implemented based on SLA
                });
                // Sort by ID desc for now as a proxy for recency
                const sorted = [...processes].sort((a, b) => b.id - a.id);
                setRecentProcesses(sorted.slice(0, 5));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-800 to-indigo-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-2">Acompanhe seus Processos</h2>
                    <p className="text-blue-100 mb-6 max-w-xl">Visualize todos os contratos e etapas de credenciamento de maneira rápida, fácil e centralizada.</p>
                    <Link
                        to="/processes/new"
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-200 inline-flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Novo Processo
                    </Link>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-20 -mb-10 w-40 h-40 bg-blue-400 opacity-20 rounded-full blur-2xl"></div>
            </div>

            {/* Stats / Widgets Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Widget 1 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Em Andamento</p>
                        <h3 className="text-3xl font-bold text-blue-700">{stats.active}</h3>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                </div>

                {/* Widget 2 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Concluídos</p>
                        <h3 className="text-3xl font-bold text-green-600">{stats.completed}</h3>
                    </div>
                    <div className="bg-green-100 p-3 rounded-lg text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>

                {/* Widget 3 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Atrasados (SLA)</p>
                        <h3 className="text-3xl font-bold text-red-600">{stats.delayed}</h3>
                    </div>
                    <div className="bg-red-100 p-3 rounded-lg text-red-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Últimos Processos Atualizados</h3>
                    <Link to="/processes" className="text-sm text-blue-600 hover:text-blue-800 font-medium">Ver todos</Link>
                </div>
                <div>
                    {recentProcesses.map(process => (
                        <div key={process.id} className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 flex justify-between items-center transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="bg-blue-50 text-blue-600 font-bold p-3 rounded-lg w-12 h-12 flex items-center justify-center">
                                    {process.id}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800">{process.Provider?.name}</p>
                                    <p className="text-xs text-gray-500">Etapa Atual: {process.Stage?.name}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${process.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                        process.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {process.status === 'Active' ? 'Em Andamento' : process.status === 'Completed' ? 'Concluído' : process.status}
                                </span>
                            </div>
                        </div>
                    ))}
                    {recentProcesses.length === 0 && (
                        <div className="p-8 text-center text-gray-500">Nenhum processo encontrado.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
