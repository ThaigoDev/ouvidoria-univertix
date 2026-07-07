'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, User, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
// IMPORTANTE: Este import abaixo não pode dar erro. Verifique se o caminho está certo!
import { loginAction } from '@/features/admin/actions/auth.actions';

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErro('');

    // Captura os dados digitados
    const formData = new FormData(e.currentTarget);
    const usuario = formData.get('usuario') as string;
    const senha = formData.get('senha') as string;

    try {
      // Chama a função real do servidor para autenticar
      const res = await loginAction(usuario, senha);

      if (res.success) {
        // Se deu certo, vai pro dashboard e atualiza
        router.push('/admin/dashboard');
        router.refresh();
      } else {
        // Se a senha estiver errada, mostra o erro do backend
        setErro(res.error || 'Usuário ou senha inválidos.');
        setLoading(false);
      }
    } catch (err) {
      setErro('Erro de conexão ao tentar fazer login.');
      setLoading(false);
    }
  };

  return (
    // min-h-screen garante que a tela cubra tudo. p-4 dá um respiro em telas pequenas.
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4 sm:p-8">
      
      {/* Container responsivo: max-w-md limita a largura em telas grandes, w-full ocupa tudo no celular */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Faixa azul no topo para charme */}
        <div className="h-2 w-full bg-blue-600"></div>

        {/* Cabeçalho */}
        <div className="p-6 sm:p-8 flex flex-col items-center border-b border-slate-100">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 border border-blue-100">
            <ShieldCheck className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 text-center">
            Painel Administrativo
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1 text-center">
            Ouvidoria Univértix — Acesso Restrito
          </p>
        </div>

        {/* Formulário */}
        <div className="p-6 sm:p-8 w-full">
          {erro && (
            <div className="mb-6 flex items-start gap-3 bg-red-50 text-red-800 p-4 rounded-xl border border-red-200">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
              <p className="font-semibold text-sm">{erro}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
            
            {/* Usuário */}
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-sm font-bold text-slate-700">Usuário</label>
              <div className="relative flex items-center w-full">
                <div className="absolute left-4 flex items-center justify-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  name="usuario"
                  required
                  disabled={loading}
                  placeholder="admin"
                  // pl-12 é o padding-left que empurra o texto para não ficar em cima do ícone
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Senha */}
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-sm font-bold text-slate-700">Senha</label>
              <div className="relative flex items-center w-full">
                <div className="absolute left-4 flex items-center justify-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  name="senha"
                  required
                  disabled={loading}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Botão Submeter */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex justify-center items-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Autenticando...
                </>
              ) : (
                <>
                  Entrar no Sistema <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Rodapé */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} Centro Universitário Univértix <br /> Acesso monitorado.
          </p>
        </div>
      </div>
    </div>
  );
}