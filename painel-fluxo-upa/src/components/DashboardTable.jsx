import { Users, Clock, Hash, Activity } from 'lucide-react';

export default function DashboardTable({ especialidadesAtivas }) {
  // Cores mais premium usando Tailwind
  const getEstiloLinha = (cor) => {
    switch (cor) {
      case "VERMELHO": return "bg-red-500 text-white";
      case "AMARELO": return "bg-amber-400 text-amber-950"; 
      case "VERDE": return "bg-emerald-500 text-white";
      case "AZUL": return "bg-blue-500 text-white";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="flex-grow bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse">
          <thead className="bg-slate-800 text-white text-sm uppercase tracking-wider">
            <tr>
              <th rowSpan="2" className="p-4 border-r border-slate-700/50 font-semibold w-1/6">Clínica</th>
              <th rowSpan="2" className="p-4 bg-slate-700 font-semibold">
                <div className="flex flex-col items-center gap-1">
                  <Users className="w-4 h-4 text-slate-300" />
                  <span>Aguardando</span>
                </div>
              </th>
              <th colSpan="3" className="p-3 border-b border-l border-slate-700/50 font-semibold">Maior Tempo Aguardando</th>
              <th rowSpan="2" className="p-4 bg-slate-700 font-semibold">
                <div className="flex flex-col items-center gap-1">
                  <Activity className="w-4 h-4 text-slate-300" />
                  <span>Em Atendimento</span>
                </div>
              </th>
              <th colSpan="2" className="p-3 border-b border-l border-slate-700/50 font-semibold">Tempo em Atendimento</th>
            </tr>
            <tr className="text-[11px] text-slate-300 bg-slate-900/50">
              <th className="p-2 border-r border-slate-700/50 font-medium">Hora Fim Triagem</th>
              <th className="p-2 border-r border-slate-700/50 font-medium">
                <div className="flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> Espera Médico
                </div>
              </th>
              <th className="p-2 font-medium">
                <div className="flex items-center justify-center gap-1">
                  <Hash className="w-3 h-3" /> Nº Atend.
                </div>
              </th>
              <th className="p-2 border-l border-r border-slate-700/50 font-medium">
                <div className="flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> Permanência
                </div>
              </th>
              <th className="p-2 font-medium">
                <div className="flex items-center justify-center gap-1">
                  <Hash className="w-3 h-3" /> Nº Atend.
                </div>
              </th>
            </tr>
          </thead>
          
          <tbody className="text-lg font-bold">
            {especialidadesAtivas.map((esp) => (
              esp.linhas.map((linha, index) => (
                <tr 
                  key={`${esp.id}-${linha.cor}`} 
                  className={`${getEstiloLinha(linha.cor)} border-b border-white/10 transition-all duration-300 hover:brightness-110 hover:scale-[1.01] hover:shadow-md relative z-10`}
                >
                  {/* Nome da Clínica */}
                  {index === 0 ? (
                    <td 
                      rowSpan={esp.linhas.length} 
                      className="p-3 bg-white text-slate-800 border-r border-b border-slate-100 shadow-[inset_-5px_0_15px_rgba(0,0,0,0.03)] text-xl relative z-0"
                    >
                      {esp.nomeEspecialidade}
                    </td>
                  ) : null}

                  <td className="p-3 bg-black/5 backdrop-blur-sm">{linha.aguardando}</td>
                  <td className="p-3 font-medium text-base">{linha.horaTriagem}</td>
                  <td className="p-3">{linha.espera}</td>
                  <td className="p-3 font-medium text-base opacity-80">{linha.numAguardando}</td>
                  
                  <td className="p-3 bg-black/5 backdrop-blur-sm">{linha.emAtendimento}</td>
                  <td className="p-3">{linha.permanencia}</td>
                  <td className="p-3 font-medium text-base opacity-80">{linha.numAtendimento}</td>
                </tr>
              ))
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
