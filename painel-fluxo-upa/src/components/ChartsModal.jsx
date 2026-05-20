import { X, BarChart3, PieChart, Activity, Clock } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart as RechartsPieChart, Pie, Cell,
  LineChart, Line,
  ComposedChart
} from 'recharts';

export default function ChartsModal({ isOpen, onClose, dadosFluxo, historicoHoras }) {
  if (!isOpen) return null;

  // 1. Processamento de dados para o Gráfico de Barras (Por Especialidade)
  const barData = dadosFluxo.map(esp => {
    const totalAguardando = esp.linhas.reduce((acc, curr) => acc + curr.aguardando, 0);
    const totalAtendimento = esp.linhas.reduce((acc, curr) => acc + curr.emAtendimento, 0);
    return {
      name: esp.nomeEspecialidade,
      Aguardando: totalAguardando,
      'Em Atendimento': totalAtendimento
    };
  }).filter(data => data.Aguardando > 0 || data['Em Atendimento'] > 0);

  // 2. Processamento de dados para o Gráfico de Pizza (Protocolo Manchester)
  const colorsConfig = {
    VERMELHO: '#ef4444',
    AMARELO: '#fbbf24',
    VERDE: '#10b981',
    AZUL: '#3b82f6'
  };

  const pieDataMap = {
    VERMELHO: 0,
    AMARELO: 0,
    VERDE: 0,
    AZUL: 0
  };

  dadosFluxo.forEach(esp => {
    esp.linhas.forEach(linha => {
      pieDataMap[linha.cor] += (linha.aguardando + linha.emAtendimento);
    });
  });

  const pieData = Object.keys(pieDataMap)
    .map(key => ({
      name: key,
      value: pieDataMap[key],
      color: colorsConfig[key]
    }))
    .filter(data => data.value > 0);

  // 3. Os dados de histórico já vêm processados do mock (historicoHoras)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-7xl rounded-2xl shadow-2xl overflow-hidden flex flex-col h-full max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-teal-600" />
            <h2 className="text-xl font-bold text-slate-800">Estatísticas e Histórico de Fluxo</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - 4 Charts Grid */}
        <div className="p-6 overflow-y-auto flex-grow bg-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            
            {/* Chart 1: Entradas Únicas por Hora (Line Chart Pontilhado) */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/60 flex flex-col shadow-sm min-h-[300px]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-500" /> Entradas Únicas por Hora
              </h3>
              <div className="flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historicoHoras} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="hora" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Line 
                      type="monotone" 
                      dataKey="entradas" 
                      name="Pacientes (Entrada)" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      strokeDasharray="5 5" /* Aqui está o estilo pontilhado solicitado */
                      dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Saídas e Tempo Médio (Composed Chart) */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/60 flex flex-col shadow-sm min-h-[300px]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" /> Saídas e Tempo Médio (horas)
              </h3>
              <div className="flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={historicoHoras} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="hora" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    {/* Eixo Y para Saídas (Esquerda) */}
                    <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    {/* Eixo Y para Tempo Médio (Direita) */}
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    
                    <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    
                    <Bar yAxisId="left" dataKey="saidas" name="Saídas (Altas)" fill="#f97316" radius={[4, 4, 0, 0]} barSize={20} />
                    <Line yAxisId="right" type="monotone" dataKey="tempoMedioSaida" name="Tempo Médio (h)" stroke="#14b8a6" strokeWidth={3} dot={{ r: 3 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Pacientes por Clínica (Bar Chart) */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/60 flex flex-col shadow-sm min-h-[300px]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-teal-600" /> Carga Atual por Clínica
              </h3>
              <div className="flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Bar dataKey="Aguardando" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Em Atendimento" fill="#0d9488" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Distribuição de Risco (Pie Chart) */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/60 flex flex-col shadow-sm min-h-[300px]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-rose-500" /> Distribuição de Risco (Manchester)
              </h3>
              <div className="flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {pieData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
