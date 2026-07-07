'use client'

import { useState } from 'react';
import { buscarDenunciaAction } from '../../acompanhamento/actions/track-denuncia.action';
import { Search, Loader2, FileSearch, Clock } from 'lucide-react';

export function FormAcompanhamento() {
  const [protocolo, setProtocolo] = useState('');
  const [resultado, setResultado] = useState<any>(null);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErro('');
    setResultado(null);

    const res = await buscarDenunciaAction(protocolo.trim());
    
    if (res.sucesso) {
      setResultado(res.denuncia);
    } else {
      setErro(res.erro || 'Nenhum registro encontrado para este protocolo.');
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-12 px-4 animate-fade-in">
      
      {/* Box de Busca */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 mb-8 text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-blue-100">
          <FileSearch className="w-8 h-8 shrink-0" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">Acompanhar Protocolo</h2>
        <p className="text-slate-500 text-sm sm:text-base font-medium mb-8 max-w-md mx-auto">
          Digite o código recebido no ato da denúncia para verificar as atualizações da ouvidoria.
        </p>

        <form onSubmit={handleBuscar} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 shrink-0" />
            </div>
            <input
              type="text"
              placeholder="Ex: UVX-2026-ABCDEF"
              className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono font-bold text-base sm:text-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 shadow-sm"
              value={protocolo}
              onChange={(e) => setProtocolo(e.target.value.toUpperCase())}
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading || !protocolo}
            className="shrink-0 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
          >
            {loading ? <Loader2 className="w-5 h-5 shrink-0 animate-spin" /> : 'Buscar'}
          </button>
        </form>

        {erro && (
          <div className="mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-sm font-semibold max-w-lg mx-auto">
            {erro}
          </div>
        )}
      </div>

      {/* Resultados da Busca (Timeline) */}
      {resultado && (
        <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-slate-200 animate-fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Status do Protocolo</p>
              <h3 className="text-3xl font-black text-slate-900 font-mono tracking-tight">{resultado.protocolo}</h3>
            </div>
            <span className="px-4 py-2 bg-slate-100 border border-slate-200 text-slate-800 font-black rounded-xl text-xs uppercase tracking-wider shadow-sm">
              {resultado.status.replace(/_/g, ' ')}
            </span>
          </div>
          
          <h4 className="font-bold text-lg text-slate-800 mb-8 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600 shrink-0" /> Histórico de Tramitação
          </h4>
          
          <div className="relative pl-4 sm:pl-6 space-y-8 before:absolute before:inset-0 before:ml-[23px] sm:before:ml-[31px] before:-translate-x-px before:h-full before:w-[2px] before:bg-slate-200">
            {resultado.historico.map((hist: any, index: number) => {
              const isLast = index === resultado.historico.length - 1;
              return (
                <div key={index} className="relative flex items-start gap-6 sm:gap-8">
                  <div className={`absolute left-[-16px] sm:left-[-24px] w-4 h-4 rounded-full border-4 border-white shadow-sm z-10 mt-1.5
                    ${isLast ? 'bg-blue-600 ring-2 ring-blue-200' : 'bg-slate-300 ring-1 ring-slate-100'}`} 
                  />
                  <div className={`flex-1 border rounded-2xl p-5 sm:p-6 transition-all
                    ${isLast ? 'border-blue-200 bg-blue-50/50 shadow-md' : 'border-slate-100 bg-white shadow-sm'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <span className={`font-bold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-lg inline-block w-fit
                        ${isLast ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                        {hist.status.replace(/_/g, ' ')}
                      </span>
                      <time className="text-xs font-semibold text-slate-400">
                        {new Date(hist.criadoEm).toLocaleString('pt-BR')}
                      </time>
                    </div>
                    <p className={`text-sm sm:text-base leading-relaxed ${isLast ? 'text-slate-800 font-medium' : 'text-slate-600'}`}>
                      {hist.mensagem}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}