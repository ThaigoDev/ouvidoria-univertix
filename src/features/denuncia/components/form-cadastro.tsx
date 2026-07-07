'use client'

import { useState } from 'react';
import { createDenunciaAction } from '@/features/denuncia/actions/create-denuncia.action';
import { TipoDenuncia } from '@/types';
import { ShieldCheck, UserX, UserCheck, AlertCircle, CheckCircle2, Loader2, Info } from 'lucide-react';

export function FormCadastro() {
  const [isAnonimo, setIsAnonimo] = useState(true);
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [termosAceitos, setTermosAceitos] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErro(null);

    if (!termosAceitos) {
      setErro('Você precisa confirmar a declaração de veracidade no fim do formulário.');
      setLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    
    const data = {
      anonima: isAnonimo,
      nome: isAnonimo ? undefined : (formData.get('nome') as string),
      email: isAnonimo ? undefined : (formData.get('email') as string),
      telefone: isAnonimo ? undefined : (formData.get('telefone') as string),
      tipo: formData.get('tipo') as TipoDenuncia,
      local: formData.get('local') as string,
      dataOcorrido: formData.get('dataOcorrido') as string,
      pessoasEnvolvidas: formData.get('pessoasEnvolvidas') as string,
      descricao: formData.get('descricao') as string,
      anexos: [], 
      termosAceitos: true as const,
    };

    try {
      const res = await createDenunciaAction(data);
      if (res.sucesso) {
        setSucesso(res.protocolo as string);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErro(res.erro as string || 'Ocorreu um erro ao processar sua denúncia.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      setErro('Erro de conexão. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  if (sucesso) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-12 px-4 animate-fade-in">
        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-200 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-100">
            <CheckCircle2 className="w-10 h-10 text-green-600 shrink-0" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Manifestação Registrada!</h2>
          <p className="text-slate-600 text-base mb-8 max-w-md mx-auto">
            Sua denúncia foi enviada com sucesso. Garantimos o total sigilo das suas informações.
          </p>
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-8 max-w-sm mx-auto shadow-inner">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Seu Código de Protocolo
            </span>
            <span className="text-3xl sm:text-4xl font-mono font-black text-blue-600 tracking-wider break-all selection:bg-blue-100">
              {sucesso}
            </span>
          </div>

          <p className="text-sm text-slate-500 mb-8 font-medium">
            Guarde este número. Você precisará dele para acompanhar o andamento.
          </p>

          <button 
            onClick={() => {
              setSucesso(null);
              setIsAnonimo(true);
              setTermosAceitos(false);
            }} 
            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all shadow-md"
          >
            Fazer Nova Denúncia
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto my-8 px-4 sm:px-6 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header do Form */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-8 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-200 shrink-0">
            <ShieldCheck className="w-7 h-7 text-blue-600 shrink-0" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Nova Manifestação</h2>
            <p className="text-slate-500 text-sm font-medium mt-1">
              Preencha o formulário abaixo. Tudo o que for enviado é criptografado e seguro.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {erro && (
            <div className="mb-8 flex items-start gap-3 bg-red-50 text-red-800 p-5 rounded-2xl border border-red-200">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
              <p className="font-semibold text-sm">{erro}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            
            {/* Bloco 1: Identificação */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="bg-blue-100 text-blue-700 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">1</span>
                <h3 className="text-lg font-bold text-slate-800">Como deseja se manifestar?</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`relative flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  isAnonimo ? 'border-blue-600 bg-blue-50/50 shadow-sm' : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}>
                  <input type="radio" name="tipo_identificacao" className="sr-only" checked={isAnonimo} onChange={() => setIsAnonimo(true)} />
                  <div className="flex items-center gap-3 mb-2">
                    <UserX className={`w-6 h-6 shrink-0 ${isAnonimo ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className={`text-base font-bold ${isAnonimo ? 'text-blue-900' : 'text-slate-700'}`}>Quero ser Anônimo</span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 ml-9">Nenhum dado pessoal será solicitado ou armazenado.</p>
                </label>

                <label className={`relative flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  !isAnonimo ? 'border-blue-600 bg-blue-50/50 shadow-sm' : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}>
                  <input type="radio" name="tipo_identificacao" className="sr-only" checked={!isAnonimo} onChange={() => setIsAnonimo(false)} />
                  <div className="flex items-center gap-3 mb-2">
                    <UserCheck className={`w-6 h-6 shrink-0 ${!isAnonimo ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className={`text-base font-bold ${!isAnonimo ? 'text-blue-900' : 'text-slate-700'}`}>Quero me Identificar</span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 ml-9">Seus dados serão mantidos em absoluto sigilo.</p>
                </label>
              </div>
            </div>

            {/* Bloco Condicional: Dados Pessoais */}
            {!isAnonimo && (
              <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
                <div className="flex items-center gap-2 text-slate-700">
                  <Info className="w-5 h-5 shrink-0 text-blue-600" />
                  <h3 className="text-sm font-bold uppercase tracking-wider">Seus Dados</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nome Completo <span className="text-red-500">*</span></label>
                    <input name="nome" type="text" required={!isAnonimo} placeholder="Digite seu nome completo" className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">E-mail <span className="text-red-500">*</span></label>
                    <input name="email" type="email" required={!isAnonimo} placeholder="seu@email.com" className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Telefone / WhatsApp</label>
                    <input name="telefone" type="tel" placeholder="(00) 00000-0000" className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" />
                  </div>
                </div>
              </div>
            )}

            {/* Bloco 2: Detalhes */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="bg-blue-100 text-blue-700 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">2</span>
                <h3 className="text-lg font-bold text-slate-800">Detalhes da Ocorrência</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Tipo de Ocorrência <span className="text-red-500">*</span></label>
                  <select name="tipo" required className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all cursor-pointer">
                    <option value="">Selecione uma opção...</option>
                    <option value="ASSEDIO">Assédio Moral ou Sexual</option>
                    <option value="FRAUDE">Fraude</option>
                    <option value="CORRUPCAO">Corrupção</option>
                    <option value="DISCRIMINACAO">Discriminação</option>
                    <option value="INFRAESTRUTURA">Infraestrutura</option>
                    <option value="OUTROS">Outros Assuntos</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Data do Fato <span className="text-red-500">*</span></label>
                  <input name="dataOcorrido" type="date" required className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Local Exato <span className="text-red-500">*</span></label>
                <input name="local" type="text" placeholder="Ex: Prédio X, Sala Y..." required className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Envolvidos / Testemunhas <span className="text-slate-400 font-normal">(Opcional)</span></label>
                <input name="pessoasEnvolvidas" type="text" placeholder="Cite nomes ou cargos se houver..." className="w-full px-4 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Relato Detalhado <span className="text-red-500">*</span></label>
                <textarea 
                  name="descricao" 
                  required 
                  rows={5}
                  placeholder="Descreva com o máximo de detalhes o que aconteceu..." 
                  className="w-full px-4 py-4 bg-white border border-slate-300 text-slate-900 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400 resize-y"
                ></textarea>
              </div>
            </div>

            {/* Termos e Submit */}
            <div className="pt-6">
              <label className="flex items-start gap-3 cursor-pointer bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors">
                <input 
                  type="checkbox" 
                  checked={termosAceitos}
                  onChange={(e) => setTermosAceitos(e.target.checked)}
                  className="w-5 h-5 mt-0.5 shrink-0 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <div className="flex flex-col text-sm text-slate-700">
                  <span className="font-bold text-slate-900">Declaração de Veracidade</span>
                  <span className="mt-0.5">Confirmo que o relato acima é verdadeiro, feito de boa-fé e estou ciente das normas da instituição.</span>
                </div>
              </label>

              <div className="mt-8 flex justify-end">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold rounded-xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-5 h-5 shrink-0 animate-spin" />}
                  {loading ? 'Enviando Manifestação...' : 'Concluir e Enviar'}
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}