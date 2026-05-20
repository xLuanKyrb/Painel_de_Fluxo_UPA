import { useState, useEffect } from 'react';
// import api from '../services/api'; // Será usado quando a API real estiver pronta
import { mockDadosFluxo, mockHistoricoHoras } from '../data/mockData';

export function useFluxoData() {
  const [data, setData] = useState({ fluxo: [], historico: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      /* 
       * --- CÓDIGO FUTURO (INTEGRAÇÃO REAL COM GMUS) ---
       * const responseFluxo = await api.get('/painel/fluxo-atual');
       * const responseHistorico = await api.get('/painel/historico-hoje');
       * setData({ fluxo: responseFluxo.data, historico: responseHistorico.data });
       */

      await new Promise(resolve => setTimeout(resolve, 1000));

      // Simulando falha de rede aleatória (descomente para testar a tela de erro)
      // if (Math.random() > 0.8) throw new Error("Falha na conexão com o GMUS");

      setData({
        fluxo: mockDadosFluxo,
        historico: mockHistoricoHoras
      });

    } catch (err) {
      setError(err.message || 'Erro ao carregar dados do GMUS.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const intervalId = setInterval(() => {
      fetchData();
    }, 60000);

    return () => clearInterval(intervalId); // Limpa o intervalo se o componente desmontar
  }, []);

  return { data, isLoading, error, refetch: fetchData };
}
