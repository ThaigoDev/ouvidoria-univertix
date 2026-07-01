import Link from 'next/link';
import { ShieldCheck, ArrowRight, Search, Lock, Eye, MessageCircle } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-blue-950 to-blue-900 text-white">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto">
              <ShieldCheck className="w-9 h-9" />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Canal de Denúncias Anônimas</h1>
            <p className="text-blue-100 max-w-xl mx-auto text-base leading-relaxed">
              Espaço seguro, confidencial e independente para reportar desvios éticos, fraudes e violações de conduta na instituição. Sua identidade é protegida de ponta a ponta.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/denunciar" className="bg-white text-blue-950 hover:bg-blue-50 font-bold px-6 py-3 rounded-lg transition inline-flex items-center gap-2 text-sm">
                Registrar Denúncia <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/acompanhar" className="border border-white/30 text-white hover:bg-white/10 font-bold px-6 py-3 rounded-lg transition inline-flex items-center gap-2 text-sm">
                <Search className="w-4 h-4" /> Acompanhar Protocolo
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center mb-3">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1.5">Anonimato Garantido</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Você escolhe se quer se identificar. Denúncias anônimas não coletam nenhum dado pessoal.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center mb-3">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1.5">Canal Seguro</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Informações tratadas com confidencialidade, restritas à equipe responsável pela apuração.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center mb-3">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1.5">Acompanhamento Direto</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Use seu protocolo para acompanhar o andamento e receber respostas da instituição.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs">
        &copy; {new Date().getFullYear()} Centro Universitário Univértix. Todos os direitos reservados. Sistema Seguro.
      </footer>
    </div>
  );
}