import { Activity, BarChart2 } from 'lucide-react';

export default function Header({ onOpenCharts }) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-slate-200/60">
      <div className="flex items-center gap-4 mb-4 md:mb-0">
        <div className="bg-teal-500/10 p-3 rounded-xl">
          <Activity className="w-8 h-8 text-teal-600" />
        </div>
        <div className="text-left">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight leading-tight">GESTÃO DE FLUXO E CAPACIDADE</h1>
          <p className="text-sm font-semibold text-teal-600 tracking-wide">UNIDADE DE PRONTO ATENDIMENTO</p>
        </div>
      </div>
      
      <div className="flex flex-col items-center md:items-end gap-3">
        {/* BOTÃO GRÁFICOS */}
        <button 
          onClick={onOpenCharts}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
        >
          <BarChart2 className="w-4 h-4" />
          Ver Estatísticas
        </button>

        {/* LEGENDA MANCHESTER MODERNA */}
        <div className="flex flex-wrap justify-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
          <span className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-2 rounded-xl border border-red-100 shadow-sm transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
            Imediato
          </span>
          <span className="flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-2 rounded-xl border border-amber-100 shadow-sm transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            Prioritário
          </span>
          <span className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl border border-emerald-100 shadow-sm transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            Pouca Urgência
          </span>
          <span className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-xl border border-blue-100 shadow-sm transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            Não Urgente
          </span>
        </div>
      </div>
    </header>
  );
}
