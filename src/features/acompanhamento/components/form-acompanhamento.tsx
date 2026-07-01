'use client';

import { useState } from 'react';
import { trackDenunciaAction } from '../actions/track-denuncia.action';
import { Search, Calendar, FileText, Clock } from 'lucide-react';

export function FormAcompanhamento() {
  const [protocolo, setProtocolo] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [resultado, setResultado] = useState<any | null>(null);

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!protocolo.trim()) return;

    setLoading(true);
    setErro(null);
    setResultado(null);

    const res = await trackDenunciaAction(protocolo);
    setLoading(false);

    if (res.success) {
      setResultado(res);
    } else {
      setErro(res.error || 'Erro inesperado.');
    }
  };

  const mapStatus = (status: string) => {
    const badges: Record<string, string> = {
      RECEBIDA: 'bg-blue-100 text-blue-800',
      EM_ANALISE: 'bg-amber-100 text-amber-800',
      EM_INVESTIGACAO: 'bg-purple-100 text-purple-800',
      AGUARDANDO_INFORMACOES: 'bg-orange-100 text-orange-800',
      CONCLUIDA: 'bg-emerald-100 text-emerald-800',
      ARQUIVADA: 'bg-slate-100 text-slate-800',
    };
    return badges[status] || 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <form onSubmit={handleBuscar} className="bg-white p-6 rounded-lg shadow-md border border-slate-200 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Informe o Código de Protocolo</label>
          <input type="text" value={protocolo} onChange={(e) => setProtocolo(e.target.value)} placeholder="Ex: UVX-2026-XXXXXX" className="w-full border border-slate-300 rounded p-2 text-sm uppercase font-mono text-slate-900 bg-white" />
        </div>
        <button type="submit" disabled={loading} className="w-full md:w-auto bg-blue-900 hover:bg-blue-950 text-white font-bold px-6 py-2 rounded h-9 transition text-sm flex items-center justify-center gap-2">
          <Search className="w-4 h-4" />
          {loading ? 'Buscando...' : 'Consultar'}
        </button>
      </form>

      {erro && <div className="bg-red-50 text-red-700 p-4 rounded border border-red-200 text-sm">{erro}</div>}

      {resultado && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <span className="block text-xs text-slate-500 font-bold uppercase">Protocolo</span>
              <span className="font-mono text-lg font-bold text-slate-900">{resultado.denuncia.protocolo}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-500 font-bold uppercase">Status Atual</span>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1 ${mapStatus(resultado.denuncia.status)}`}>
                {resultado.denuncia.status.replace('_', ' ')}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500 font-bold uppercase">Última Atualização</span>
              <span className="text-sm text-slate-900 font-medium">{new Date(resultado.denuncia.atualizadoEm).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
            <h3 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Clock className="w-5 h-5 text-blue-900" /> Histórico de Movimentações
            </h3>
            <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 py-2">
              {resultado.historico.map((hist: any) => (
                <div key={hist.id} className="mb-4 relative pl-6">
                  <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-900 border border-white" />
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(hist.criadoEm).toLocaleString('pt-BR')}</span>
                    <span className={`px-2 py-0.1 rounded text-[10px] font-bold ${mapStatus(hist.status)}`}>
                      {hist.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-100 font-medium">
                    {hist.mensagem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}