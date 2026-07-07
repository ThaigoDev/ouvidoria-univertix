import Link from 'next/link';
import { ShieldCheck, Search, Lock, Eye, MessageSquareText, ChevronRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <SiteHeader />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-slate-900 text-white pt-24 pb-32">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-slate-900 to-slate-900"></div>
          
          <div className="relative max-w-5xl mx-auto px-4 text-center space-y-8 z-10 animate-fade-in-up">
            <div className="w-24 h-24 bg-blue-500/20 rounded-3xl flex items-center justify-center mx-auto border border-blue-400/30 backdrop-blur-xl shadow-[0_0_40px_rgba(59,130,246,0.3)]">
              <ShieldCheck className="w-12 h-12 text-blue-400" />
            </div>
            
            <div className="space-y-6 max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 leading-tight">
                Canal de Ouvidoria Segura
              </h1>
              <p className="text-slate-300 text-lg sm:text-xl leading-relaxed font-medium">
                Espaço confidencial da Univértix para reportar condutas antiéticas, fraudes ou sugestões. 
                Sua identidade é criptografada e totalmente protegida.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
              <Link 
                href="/denunciar" 
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2 text-lg hover:-translate-y-1 active:scale-95 group"
              >
                Registrar Denúncia <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/acompanhar" 
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2 text-lg hover:-translate-y-1 active:scale-95"
              >
                <Search className="w-5 h-5" /> Acompanhar Protocolo
              </Link>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-20 -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-xl shadow-slate-200/50 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Anonimato Garantido</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Você escolhe se quer se identificar. Denúncias anônimas não rastreiam IP ou dados pessoais.</p>
            </div>
            
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-xl shadow-slate-200/50 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Ambiente Criptografado</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Todas as informações são transmitidas em túnel seguro e restritas à comissão de ética.</p>
            </div>
            
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-xl shadow-slate-200/50 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <MessageSquareText className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Transparência</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Com seu protocolo em mãos, você dialoga com a equipe e acompanha as ações tomadas em tempo real.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-10 text-center text-sm font-medium text-slate-400">
        <p>&copy; {new Date().getFullYear()} Centro Universitário Univértix. Plataforma de Ética e Compliance.</p>
        <Link href="/admin/login" className="inline-block mt-3 text-slate-300 hover:text-slate-600 transition-colors">Acesso Restrito</Link>
      </footer>
    </div>
  );
}