
import React, { useMemo, useState, forwardRef, useImperativeHandle, useCallback, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz } from 'ag-grid-community';
import api from '../services/api';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

// Create a custom theme with dark Blue headers
const myTheme = themeQuartz.withParams({
    headerBackgroundColor: '#0f172a', // slate-900
    headerTextColor: '#FFFFFF',
    headerColumnResizeHandleColor: '#FFFFFF',
});

const ProcessGrid = forwardRef(({ processes, fetchProcesses }, ref) => {
    const [gridApi, setGridApi] = useState(null);
    const [contextMenu, setContextMenu] = useState(null);

    // Context Menu Logic
    const onCellContextMenu = useCallback((params) => {
        params.event.preventDefault();
        setContextMenu({
            processId: params.node.data.id,
            mouseX: params.event.clientX,
            mouseY: params.event.clientY
        });
    }, []);

    const closeContextMenu = () => {
        setContextMenu(null);
    };

    useEffect(() => {
        window.addEventListener('click', closeContextMenu);
        return () => window.removeEventListener('click', closeContextMenu);
    }, []);

    const markAsConcluido = async (id) => {
        try {
            await api.put(`/processes/${id}/status`, { status: 'Concluído' });
            if (typeof fetchProcesses === 'function') {
                fetchProcesses();
            } else {
                window.location.reload();
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert("Erro ao marcar como concluído");
        }
    };

    // Expose save method to parent
    useImperativeHandle(ref, () => ({
        saveState: () => {
            if (gridApi) {
                const state = gridApi.getColumnState();
                localStorage.setItem('processGridState', JSON.stringify(state));
                alert('Visualização personaliza salva com sucesso!');
            }
        }
    }));

    // Restore state on grid ready
    const onGridReady = useCallback((params) => {
        setGridApi(params.api);
        const savedState = localStorage.getItem('processGridState');
        if (savedState) {
            params.api.applyColumnState({
                state: JSON.parse(savedState),
                applyOrder: true
            });
        }
    }, []);

    // Helper to calculate days difference
    const getDaysDiff = (endDate) => {
        if (!endDate) return '';
        const today = new Date();
        const end = new Date(endDate);
        const diffTime = end - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    // Helper to determine status based on days
    const getVencimentoStatus = (days) => {
        if (days === '') return '';
        if (days < 0) return 'Vencidos';
        if (days <= 120) return 'À vencer (120 dias)';
        return 'Vigência Superior a 120 Dias';
    };

    // Helper to format date
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    };

    const rowData = useMemo(() => processes.map(p => {
        const days = getDaysDiff(p.vigencia_fim);
        const vencimento = getVencimentoStatus(days);

        return {
            id: p.id,
            status_ariba: p.status_ariba || 'Em Andamento',
            observacao: p.observacao,
            tipo_contrato: p.tipo_contrato,
            obs: p.observacao,
            requisicao: p.requisicao,
            id_projeto: p.id_projeto,
            cw: p.id_projeto?.includes('CW') ? p.id_projeto : '',
            crw: p.id_projeto?.includes('CRW') ? p.id_projeto : '',
            empresa: p.Provider?.name,
            cnpj: p.Provider?.cnpj,
            crm: p.Provider?.crm || '',
            medico_representante: p.Provider?.representative_name,
            cnae: p.Provider?.cnae,
            criacao_ariba: p.status_ariba,
            finalizacao_ariba: p.finalizacao_ariba || '',
            inicio_vigencia: p.vigencia_inicio,
            termino_vigencia: p.vigencia_fim,
            quant_meses: p.vigencia_inicio && p.vigencia_fim ?
                Math.floor((new Date(p.vigencia_fim) - new Date(p.vigencia_inicio)) / (1000 * 60 * 60 * 24 * 30)) : '',
            hoje: new Date().toISOString(),
            dias: days,
            vencimento: vencimento,
            email_representante: p.Provider?.contact_email,
            unidade: p.Provider?.unidade || 'Brasília',
            gestor: p.contract_manager,
            objeto_contrato: p.objeto_contrato,
            tipo_servico: p.Provider?.service_type,
            regra_repasse: p.regra_repasse || '',
            reajuste: p.reajuste || '',
            categoria: p.categoria || '',
            status_contrato: p.status,
            centro_custo: p.centro_custo,
            administrador: p.administrador || '',
            email_admin: p.email_admin || '',
            testemunha: p.testemunha || '',
            email_testemunha: p.email_testemunha || '',
            data_assinatura: p.data_assinatura ? p.data_assinatura : '',
            data_inicio: p.vigencia_inicio,
        };
    }), [processes]);

    const [colDefs] = useState([
        { field: "status_ariba", headerName: "ARIBA - JURÍDICO", cellStyle: { fontWeight: 'bold' }, width: 180, pinned: 'left' },
        { field: "observacao", headerName: "Observação", width: 200 },
        { field: "tipo_contrato", headerName: "Tipo de Contrato", width: 150 },
        { field: "obs", headerName: "obs", width: 100, hide: true },
        { field: "requisicao", headerName: "Requisição", width: 120 },
        { field: "id_projeto", headerName: "ID(Cód. Proj)", width: 130 },
        { field: "crw", headerName: "CRW", width: 100 },
        { field: "cw", headerName: "CW", width: 100 },
        { field: "empresa", headerName: "Empresa", width: 220, pinned: 'left' },
        { field: "cnpj", headerName: "CNPJ", width: 160 },
        { field: "crm", headerName: "CRM", width: 100 },
        { field: "medico_representante", headerName: "Médico Representante", width: 200 },
        { field: "cnae", headerName: "CNAE", width: 100 },
        { field: "criacao_ariba", headerName: "Criação no Ariba/Requisição", width: 200 },
        { field: "finalizacao_ariba", headerName: "Finalização no Ariba", width: 180 },
        { field: "inicio_vigencia", headerName: "Início da Vigência", valueFormatter: p => formatDate(p.value), width: 140 },
        { field: "termino_vigencia", headerName: "Término da Vigência", valueFormatter: p => formatDate(p.value), width: 140 },
        { field: "quant_meses", headerName: "Quant. Meses", width: 100 },
        { field: "hoje", headerName: "Hoje", valueFormatter: p => formatDate(p.value), width: 110 },
        { field: "dias", headerName: "Dias", width: 90, cellStyle: params => params.value < 0 ? { color: 'red', fontWeight: 'bold' } : null },
        {
            field: "vencimento", headerName: "Vencimento", width: 180, cellStyle: params => {
                if (params.value === 'Vencidos') return { backgroundColor: '#fee2e2', color: '#991b1b' };
                if (params.value === 'Vigência Superior a 120 Dias') return { backgroundColor: '#dcfce7', color: '#166534' };
                return { backgroundColor: '#fef9c3', color: '#854d0e' };
            }
        },
        { field: "email_representante", headerName: "E-mail representante", width: 200 },
        { field: "unidade", headerName: "Unidade", width: 120 },
        { field: "gestor", headerName: "Gestor do Contrato", width: 180 },
        { field: "objeto_contrato", headerName: "Objeto do Contrato", width: 250 },
        { field: "tipo_servico", headerName: "Tipo de serviço", width: 150 },
        { field: "regra_repasse", headerName: "Tipo de Regra de Repasse", width: 180 },
        { field: "reajuste", headerName: "Reajuste(Indicar o indice)", width: 150 },
        { field: "categoria", headerName: "Categoria", width: 150 },
        {
            field: "status_contrato", headerName: "Status do Contrato", width: 160, cellRenderer: params => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${params.value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                    {params.value}
                </span>
            )
        },
        { field: "centro_custo", headerName: "Centro de Custo", width: 130 },
        { field: "administrador", headerName: "Administrador", width: 180 },
        { field: "email_admin", headerName: "E-mail", width: 200 },
        { field: "testemunha", headerName: "Testemunha", width: 150 },
        { field: "email_testemunha", headerName: "E-mail", width: 200 },
        { field: "data_assinatura", headerName: "Data de assinatura", valueFormatter: p => formatDate(p.value), width: 140 },
        { field: "data_inicio", headerName: "Data de Inicio", valueFormatter: p => formatDate(p.value), width: 140 },
    ]);

    const defaultColDef = useMemo(() => ({
        sortable: true,
        filter: true,
        resizable: true,
        floatingFilter: true,
    }), []);

    const getRowStyle = params => {
        if (params.data.status_contrato === 'Concluído') {
            return { background: '#dcfce7', color: '#166534' }; // light green
        }
        return null;
    };

    return (
        <div style={{ height: 600, width: '100%', position: 'relative' }}>
            <AgGridReact
                theme={myTheme}
                rowData={rowData}
                columnDefs={colDefs}
                defaultColDef={defaultColDef}
                onGridReady={onGridReady}
                onCellContextMenu={onCellContextMenu}
                getRowStyle={getRowStyle}
                pagination={true}
                paginationPageSize={20}
                paginationPageSizeSelector={[20, 50, 100]}
            />
            {contextMenu && (
                <div
                    style={{
                        position: 'fixed',
                        top: contextMenu.mouseY,
                        left: contextMenu.mouseX,
                        zIndex: 1000,
                        backgroundColor: 'white',
                        border: '1px solid #ccc',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        borderRadius: '4px',
                        padding: '4px 0',
                        minWidth: '150px'
                    }}
                >
                    <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm flex items-center gap-2 text-green-700 font-medium cursor-pointer"
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            markAsConcluido(contextMenu.processId);
                            closeContextMenu();
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Marcar como Concluído
                    </button>
                </div>
            )}
        </div>
    );
});

export default ProcessGrid;
