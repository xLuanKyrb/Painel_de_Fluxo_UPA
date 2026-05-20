import { useCurrentTime } from '../hooks/useCurrentTime';
import { TrendingUp, Clock } from 'lucide-react';

export default function FooterStats() {
  const horaAtual = useCurrentTime();

  return (
    <footer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-200/60">
      
      {/* Esquerda - Produtividade */}
      <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-slate-400" />
          <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider">Produtividade (Contrato 054/2022)</h3>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-3 rounded-lg border border-slate-200/60 w-full shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <span className="block text-xs text-slate-500 mb-1 font-medium">Atendimentos</span>
            <span className="text-2xl font-black text-slate-800 tracking-tight">115</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200/60 w-full shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <span className="block text-xs text-slate-500 mb-1 font-medium">Capacidade</span>
            <span className="text-2xl font-black text-slate-400 tracking-tight">327</span>
          </div>
        </div>
      </div>

      {/* Centro - Relógio */}
      <div className="text-center group flex flex-col items-center justify-center p-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hora Local</span>
        </div>
        <span className="text-5xl lg:text-6xl font-light text-slate-800 tracking-tighter tabular-nums drop-shadow-sm transition-all group-hover:scale-105">
          {horaAtual}
        </span>
      </div>

      {/* Direita - Espera */}
      <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2 mb-3 justify-end">
          <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider text-right">Espera para Triagem</h3>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-200/60 text-sm shadow-sm transition-all hover:-translate-x-1">
            <span className="font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">4 Adultos</span>
            <span className="text-slate-500 font-medium text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" /> Maior: <span className="text-slate-700 font-bold">0:17 h</span>
            </span>
          </div>
          <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-200/60 text-sm shadow-sm transition-all hover:-translate-x-1">
            <span className="font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">1 Criança</span>
            <span className="text-slate-500 font-medium text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" /> Maior: <span className="text-slate-700 font-bold">0:11 h</span>
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
}
