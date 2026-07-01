'use client';

import { useState } from 'react';
import { updateDenunciaStatusAction } from '../actions/admin.actions';
import { useRouter } from 'next/navigation';
import { Clock, Send, User, Mail, Phone, MapPin, Calendar, FileText, Loader2, CheckCircle2 } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: 'RECEBIDA', label: 'Recebida' },
  { value: 'EM_ANALISE', label: 'Em Análise' },
  { value: 'EM_INVESTIGACAO', label: 'Em Investigação' },
  { value: 'AGUARDANDO_INFORMACOES', label: 'Aguardando Informações' },
  { value: 'CONCLUIDA', label: 'Concluída' },
  { value: 'ARQUIVADA', label: 'Arquivada' },
];

const STATUS_BADGE: Record<string, string> = {
  RECEBIDA: 'bg-blue-100 text-blue-800',
  EM_ANALISE: 'bg-amber-100 text-amber-800',
  EM_INVESTIGACAO: 'bg-purple-100 text-purple-800',
  AGUARDANDO_INFORMACOES: 'bg-orange-100 text-orange-800',
  CONCLUIDA: 'bg-emerald-100 text-emerald-800',
  ARQUIVADA: 'bg-slate-200 text-slate-800',
};

export function RespostaDenuncia({ denuncia }: { denuncia: any }) {
  const router = useRouter();
  const [status, setStatus] = useState(denuncia.status);
  const [mensagem, setMensagem] = useState('');
  const [observacao, setObservacao] = useState('');
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mensagem.trim()) {
      setErro('A mensagem de resposta pública é obrigatória.');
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
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Protocolo</span>
            <h1 className="text-2xl font-black text-blue-900 font-mono">{denuncia.protocolo}</h1>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_BADGE[denuncia.status] || 'bg-slate-100 text-slate-800'}`}>
            {denuncia.status.replace(/_/g, ' ')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 text-slate-600">
            <FileText className="w-4 h-4 text-slate-400" />
            <span className="font-semibold">Tipo:</span> {denuncia.tipo}
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="font-semibold">Registrada em:</span> {new Date(denuncia.criadoEm).toLocaleDateString('pt-BR')}
          </div>
          <div className="flex items-center gap-2 text-slate-600 md:col-span-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span className="font-semibold">Local:</span> {denuncia.local}
          </div>
          {!denuncia.anonima && (
            <>
              <div className="flex items-center gap-2 text-slate-600">
                <User className="w-4 h-4 text-slate-400" />
                <span className="font-semibold">Nome:</span> {denuncia.nome}
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="font-semibold">E-mail:</span> {denuncia.email}
              </div>
              {denuncia.telefone && (
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="font-semibold">Telefone:</span> {denuncia.telefone}
                </div>
              )}
            </>
          )}
          {denuncia.anonima && (
            <div className="text-slate-500 italic md:col-span-2">Denúncia registrada de forma anônima.</div>
          )}
        </div>

        <div className="border-t border-slate-100 mt-4 pt-4">
          <span className="text-xs font-bold uppercase text-slate-400 block mb-1">Relato</span>
          <p className="text-sm text-slate-700 bg-slate-50 rounded-lg p-4 border border-slate-100 whitespace-pre-wrap">
            {denuncia.descricao}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-md font-bold mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
          <Clock className="w-5 h-5 text-blue-900" /> Histórico de Movimentações
        </h2>
        <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 py-2">
          {denuncia.historico.map((h: any) => (
            <div key={h.id} className="relative pl-6">
              <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-900 border border-white" />
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <span>{new Date(h.criadoEm).toLocaleString('pt-BR')}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${STATUS_BADGE[h.status] || 'bg-slate-100 text-slate-800'}`}>
                  {h.status.replace(/_/g, ' ')}
                </span>
                <span className="text-slate-400">&middot; {h.criadoPor}</span>
              </div>
              <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-100">{h.mensagem}</p>
              {h.observacaoInterna && (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded p-2 mt-1">
                  <span className="font-bold">Nota interna:</span> {h.observacaoInterna}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-md font-bold mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
          <Send className="w-5 h-5 text-blue-900" /> Registrar Resposta / Atualização
        </h2>

        {sucesso && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg p-3 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Resposta registrada com sucesso.
          </div>
        )}
        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-4">{erro}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Novo Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-900"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Mensagem Pública <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Esta mensagem ficará visível para quem acompanhar o protocolo..."
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Nota Interna (opcional, não é exibida ao denunciante)
            </label>
            <textarea
              rows={2}
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
              placeholder="Anotações internas da equipe de ouvidoria..."
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white text-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-6 py-2.5 rounded-lg transition text-sm flex items-center gap-2 disabled:bg-slate-400"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {loading ? 'Enviando...' : 'Registrar Resposta'}
          </button>
        </form>
      </div>
    </div>
  );
}