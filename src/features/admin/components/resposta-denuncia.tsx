'use client';

import { useState } from 'react';
import { updateDenunciaStatusAction } from '../actions/admin.actions';
import { useRouter } from 'next/navigation';
import { Clock, Send, ShieldAlert, Loader2, CheckCircle2, FileText } from 'lucide-react';
import { StatusDenuncia } from '@/types'; 

const STATUS_OPTIONS = [
  { value: 'RECEBIDA', label: 'Recebida' },
  { value: 'EM_ANALISE', label: 'Em Análise' },
  { value: 'EM_INVESTIGACAO', label: 'Em Investigação' },
  { value: 'AGUARDANDO_INFORMACOES', label: 'Aguardando Informações' },
  { value: 'CONCLUIDA', label: 'Concluída' },
  { value: 'ARQUIVADA', label: 'Arquivada' },
];

export function RespostaDenuncia({ denuncia }: { denuncia: any }) {
  const router = useRouter();
  const [status, setStatus] = useState<StatusDenuncia>(denuncia.status);
  const [mensagem, setMensagem] = useState('');
  const [observacao, setObservacao] = useState('');
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mensagem.trim()) {
      setErro('A mensagem pública de resposta é obrigatória.');
      return;
    }
    
    setLoading(true);
    setErro(null);
    setSucesso(false);

    const res = await updateDenunciaStatusAction(denuncia.id, status, mensagem.trim(), observacao.trim() || undefined);
    setLoading(false);

    if (res.success) {
      setSucesso(true);
      setMensagem('');
      setObservacao('');
      router.refresh(); 
    } else {
      setErro(res.error || 'Erro ao registrar resposta.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
      
      {/* LADO ESQUERDO: Dados da Denúncia */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Card: Informações */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-6 sm:px-8 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Protocolo</p>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">{denuncia.protocolo}</h1>
            </div>
            <span className="px-4 py-2 bg-white border border-slate-300 text-slate-800 font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm">
              {denuncia.status.replace(/_/g, ' ')}
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Bloco de Dados - Usando Grid para não sobrepor */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tipo da Ocorrência</span>
                <p className="text-base font-bold text-slate-800">{denuncia.tipo}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Data do Registro</span>
                <p className="text-base font-bold text-slate-800">{new Date(denuncia.criadoEm).toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Local Informado</span>
                <p className="text-base font-bold text-slate-800">{denuncia.local}</p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Relato da Denúncia</span>
              <div className="text-sm sm:text-base text-slate-700 bg-slate-50 rounded-2xl p-6 border border-slate-200 whitespace-pre-wrap leading-relaxed font-medium">
                {denuncia.descricao}
              </div>
            </div>

            {/* Sigilo */}
            <div className="border border-slate-200 rounded-2xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-wide">
                <ShieldAlert className="w-5 h-5 text-blue-600 shrink-0" /> Dados do Denunciante (Sigiloso)
              </h3>
              {denuncia.anonima ? (
                <p className="text-sm font-medium text-slate-500 italic bg-slate-50 p-4 rounded-xl">Manifestação registrada de forma anônima. Não há dados de contato disponíveis.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="space-y-0.5"><span className="text-xs font-bold text-slate-400 block">NOME</span><span className="text-sm font-bold text-slate-800 truncate block" title={denuncia.nome}>{denuncia.nome}</span></div>
                  <div className="space-y-0.5"><span className="text-xs font-bold text-slate-400 block">E-MAIL</span><span className="text-sm font-bold text-slate-800 truncate block" title={denuncia.email}>{denuncia.email}</span></div>
                  <div className="space-y-0.5"><span className="text-xs font-bold text-slate-400 block">TELEFONE</span><span className="text-sm font-bold text-slate-800">{denuncia.telefone || '-'}</span></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Card: Histórico Admin */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <h2 className="text-base font-black text-slate-800 mb-8 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Clock className="w-5 h-5 text-blue-600 shrink-0" /> Histórico de Ações
          </h2>
          
          {denuncia.historico && denuncia.historico.length > 0 ? (
            <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-[27px] before:-translate-x-px before:h-full before:w-[2px] before:bg-slate-200">
              {denuncia.historico.map((h: any, index: number) => {
                const isLast = index === denuncia.historico.length - 1;
                return (
                  <div key={h.id} className="relative flex items-start gap-5">
                    <div className={`absolute left-[-16px] w-4 h-4 rounded-full border-4 border-white shadow-sm z-10 mt-1
                      ${isLast ? 'bg-blue-600 ring-2 ring-blue-100' : 'bg-slate-300 ring-1 ring-slate-100'}`} 
                    />
                    <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                            {h.status.replace(/_/g, ' ')}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">POR: {h.criadoPor}</span>
                        </div>
                        <time className="text-xs font-semibold text-slate-400">
                          {new Date(h.criadoEm).toLocaleString('pt-BR')}
                        </time>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Resposta Pública:</span>
                          <p className="text-sm text-slate-800 font-medium leading-relaxed">{h.mensagem}</p>
                        </div>
                        
                        {h.observacaoInterna && (
                          <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4">
                            <span className="font-bold text-[10px] text-amber-700 uppercase tracking-widest block mb-1">Nota Interna (Admin):</span>
                            <p className="text-sm text-amber-900 font-medium">{h.observacaoInterna}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm font-medium text-slate-500 italic">Nenhuma ação registrada.</p>
          )}
        </div>
      </div>

      {/* LADO DIREITO: Ação (Sticky para rolar com a tela) */}
      <div className="lg:col-span-4 sticky top-24">
        <div className="bg-slate-900 rounded-3xl shadow-xl border border-slate-800 p-6 sm:p-8 text-white">
          <h2 className="text-lg font-black mb-6 flex items-center gap-3 border-b border-slate-700/50 pb-5">
            <Send className="w-5 h-5 text-blue-400 shrink-0" /> Responder Protocolo
          </h2>

          {sucesso && (
            <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-bold rounded-xl p-4 mb-6 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p>Status e resposta atualizados com sucesso!</p>
            </div>
          )}
          {erro && (
            <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-sm font-bold rounded-xl p-4 mb-6">
              {erro}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Modificar Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusDenuncia)}
                className="w-full border border-slate-700 rounded-xl px-4 py-3.5 text-sm bg-slate-800 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer font-semibold appearance-none"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Resposta Pública <span className="text-red-400">*</span></label>
              <textarea
                required
                rows={4}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Resposta que o denunciante lerá..."
                className="w-full border border-slate-700 rounded-xl p-4 text-sm bg-slate-800 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none font-medium placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-amber-500/80">Nota Interna (Opcional)</label>
              <textarea
                rows={3}
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Anotações para a equipe de ética..."
                className="w-full border border-slate-700 rounded-xl p-4 text-sm bg-slate-800/50 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all resize-none font-medium placeholder:text-slate-600"
              />
            </div>

            <div className="pt-4 border-t border-slate-800">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95 shadow-lg"
              >
                {loading ? <Loader2 className="w-5 h-5 shrink-0 animate-spin" /> : <Send className="w-5 h-5 shrink-0" />}
                {loading ? 'Salvando Alterações...' : 'Salvar e Enviar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}