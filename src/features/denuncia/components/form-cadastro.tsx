'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { denunciaSchema, DenunciaInput } from '@/schemas/denuncia.schema';
import { createDenunciaAction } from '../actions/create-denuncia.action';
import { Eye, EyeOff, ShieldCheck, Clipboard, CheckCircle } from 'lucide-react';

export function FormCadastro() {
  const [protocoloGerado, setProtocoloGerado] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<DenunciaInput>({
    resolver: zodResolver(denunciaSchema),
    defaultValues: { anonima: true, anexos: [] }
  });

  const isAnonima = watch('anonima');

  const copiarProtocolo = () => {
    if (protocoloGerado) {
      navigator.clipboard.writeText(protocoloGerado);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    }
  };

  const onSubmit = async (data: DenunciaInput) => {
    setLoading(true);
    setErro(null);
    const res = await createDenunciaAction(data);
    setLoading(false);

    if (res.success && res.protocolo) {
      setProtocoloGerado(res.protocolo);
    } else {
      setErro(res.error || 'Ocorreu um erro ao enviar.');
    }
  };

  if (protocoloGerado) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md border border-slate-200 text-center max-w-xl mx-auto my-8">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Denúncia Enviada com Sucesso!</h2>
        <p className="text-slate-600 text-sm mb-6">
          A sua denúncia foi processada de maneira segura. Guarde o número de protocolo abaixo para acompanhar o andamento.
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 flex items-center justify-between gap-4 max-w-sm mx-auto mb-6">
          <span className="text-xl font-mono font-bold text-blue-900 tracking-wider">{protocoloGerado}</span>
          <button type="button" onClick={copiarProtocolo} className="text-slate-500 hover:text-blue-900 transition flex items-center gap-1 text-xs font-medium">
            <Clipboard className="w-4 h-4" />
            {copiado ? 'Copiado!' : 'Copiar'}
          </button>
        </div>
        <p className="text-xs text-amber-600 font-semibold flex items-center justify-center gap-1">
          ⚠️ Importante: Guarde este código. Ele é o seu único meio de acesso à resposta institucional.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 md:p-8 rounded-lg shadow-md border border-slate-200 max-w-3xl mx-auto space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="text-blue-900 w-6 h-6" /> Novo Registro de Manifestação
        </h2>
        <p className="text-slate-500 text-sm">Preencha os dados com o máximo de informações possíveis.</p>
      </div>

      {erro && <div className="bg-red-50 text-red-700 p-3 rounded text-sm border border-red-200">{erro}</div>}

      <div className="grid grid-cols-2 gap-4">
        <button type="button" onClick={() => setValue('anonima', true)} className={`p-4 rounded-md border text-center font-medium flex flex-col items-center justify-center gap-2 transition ${isAnonima ? 'border-blue-900 bg-blue-50 text-blue-900' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
          <EyeOff className="w-5 h-5" />
          <span className="text-sm">Quero ser Anônimo</span>
        </button>
        <button type="button" onClick={() => setValue('anonima', false)} className={`p-4 rounded-md border text-center font-medium flex flex-col items-center justify-center gap-2 transition ${!isAnonima ? 'border-blue-900 bg-blue-50 text-blue-900' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
          <Eye className="w-5 h-5" />
          <span className="text-sm">Quero me Identificar</span>
        </button>
      </div>

      {!isAnonima && (
        <div className="bg-slate-50 p-4 rounded-md border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Nome Completo *</label>
            <input type="text" {...register('nome')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
            {errors.nome && <p className="text-red-600 text-xs mt-1">{errors.nome.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">E-mail Corporativo ou Pessoal *</label>
            <input type="email" {...register('email')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Telefone (Opcional)</label>
            <input type="text" {...register('telefone')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Tipo da Ocorrência *</label>
          <select {...register('tipo')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900">
            <option value="">Selecione uma opção...</option>
            <option value="ASSEDIO">Assédio Moral ou Sexual</option>
            <option value="FRAUDE">Fraude Acadêmica/Financeira</option>
            <option value="CORRUPCAO">Corrupção ou Suborno</option>
            <option value="DISCRIMINACAO">Preconceito ou Discriminação</option>
            <option value="INFRAESTRUTURA">Problemas Estruturais Graves</option>
            <option value="OUTROS">Outros Desvios</option>
          </select>
          {errors.tipo && <p className="text-red-600 text-xs mt-1">{errors.tipo.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Data do Fato *</label>
          <input type="date" {...register('dataOcorrido')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
          {errors.dataOcorrido && <p className="text-red-600 text-xs mt-1">{errors.dataOcorrido.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Local Exato *</label>
        <input type="text" {...register('local')} placeholder="Ex: Bloco B, sala 203, Campus Central" className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
        {errors.local && <p className="text-red-600 text-xs mt-1">{errors.local.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Pessoas Envolvidas/Testemunhas (Opcional)</label>
        <input type="text" {...register('pessoasEnvolvidas')} className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Relato Detalhado dos Fatos *</label>
        <textarea rows={5} {...register('descricao')} placeholder="Por favor, forneça o maior número de detalhes possíveis sobre o ocorrido..." className="w-full border border-slate-300 rounded p-2 text-sm bg-white text-slate-900" />
        {errors.descricao && <p className="text-red-600 text-xs mt-1">{errors.descricao.message}</p>}
      </div>

      <div className="flex items-start gap-2">
        <input type="checkbox" id="termos" {...register('termosAceitos')} className="mt-1" />
        <label htmlFor="termos" className="text-xs text-slate-600 cursor-pointer">
          Declaro que as informações prestadas são verdadeiras e estou ciente de que este canal é voltado exclusivamente para fins institucionais de ouvidoria da Univértix.
        </label>
      </div>
      {errors.termosAceitos && <p className="text-red-600 text-xs">{errors.termosAceitos.message}</p>}

      <button type="submit" disabled={loading} className="w-full bg-blue-900 hover:bg-blue-950 text-white font-bold p-3 rounded transition text-sm disabled:bg-slate-400">
        {loading ? 'Processando envio seguro...' : 'Protocolar Denúncia'}
      </button>
    </form>
  );
}