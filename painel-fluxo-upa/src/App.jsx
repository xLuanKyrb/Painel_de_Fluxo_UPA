import { useState } from 'react';
import Header from './components/Header';
import DashboardTable from './components/DashboardTable';
import FooterStats from './components/FooterStats';
import ChartsModal from './components/ChartsModal';
import { useFluxoData } from './hooks/useFluxoData';
import { Loader2, AlertTriangle, RefreshCcw } from 'lucide-react';

function App() {
  const { data, isLoading, error, refetch } = useFluxoData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Tratamento de Estado de Erro (Conexão com GMUS falhou)
  if (error) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6 font-outfit">
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-md text-center border border-red-100">
          <div className="bg-red-50 p-4 rounded-full mb-6">
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Falha na Conexão</h2>
          <p className="text-slate-600 mb-8">{error}</p>
          <button 
            onClick={refetch}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md"
          >
            <RefreshCcw className="w-4 h-4" />
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Tratamento de Estado de Carregamento (Skeleton / Loader)
  if (isLoading && data.fluxo.length === 0) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center font-outfit">
        <Loader2 className="w-12 h-12 text-teal-600 animate-spin mb-4" />
        <p className="text-slate-600 font-medium animate-pulse">Sincronizando com GMUS...</p>
      </div>
    );
  }

  // Filtra apenas as especialidades que têm algum paciente
  const especialidadesAtivas = data.fluxo.filter(esp => {
    return esp.linhas.some(linha => linha.aguardando > 0 || linha.emAtendimento > 0);
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-outfit p-4 md:p-6 flex flex-col gap-6 relative overflow-hidden">
      
      {/* Background Decorativo Glassmorphism */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-200/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 flex flex-col gap-6 flex-grow h-full">
        <Header onOpenCharts={() => setIsModalOpen(true)} />
        <DashboardTable especialidadesAtivas={especialidadesAtivas} />
        <FooterStats />
      </div>

      {/* Modal de Gráficos */}
      <ChartsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        dadosFluxo={data.fluxo} 
        historicoHoras={data.historico}
      />

    </div>
  );
}

export default App;