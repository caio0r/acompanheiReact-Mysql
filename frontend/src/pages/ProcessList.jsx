import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProcessGrid from '../components/ProcessGrid';

const ProcessList = () => {
    const [processes, setProcesses] = useState([]);
    const gridRef = React.useRef();

    const fetchProcesses = async () => {
        try {
            const response = await api.get('/processes');
            setProcesses(response.data);
        } catch (error) {
            console.error('Error fetching processes:', error);
        }
    };

    useEffect(() => {
        fetchProcesses();
    }, []);

    const handleSaveView = () => {
        if (gridRef.current) {
            gridRef.current.saveState();
        }
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Gerenciar Processos</h2>
                    <p className="text-gray-500">Visualização em Grade (Spreadsheet View)</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleSaveView}
                        className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-4 py-2.5 rounded-lg shadow-sm transition-colors font-medium flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Salvar Visualização
                    </button>
                    <Link to="/processes/new" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow transition-colors font-medium flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Novo Processo
                    </Link>
                </div>
            </div>

            <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-4">
                <ProcessGrid ref={gridRef} processes={processes} fetchProcesses={fetchProcesses} />
            </div>
        </div>
    );
};

export default ProcessList;
