import { getAdminDashboardData } from '@/features/admin/actions/admin.actions';
import { LogoutButton } from '@/features/admin/components/logout-button';
import Link from 'next/link';
import { ShieldCheck, FileText, Clock, CheckCircle2, Archive, Eye } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const { metrics, denuncias } = await getAdminDashboardData();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-inner border border-blue-400/30">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black leading-tight tracking-tight">Painel Administrativo</h1>
              <span className="text-[11px] text-blue-300 font-bold uppercase tracking-widest">Ouvidoria Univértix</span>
            </div>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 animate-fade-in-up">
        {/* CARDS DE MÉTRICAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <FileText className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total</p>
              <h2 className="text-3xl font-black text-slate-800">{metrics.total}</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Em Análise</p>
              <h2 className="text-3xl font-black text-slate-800">{metrics.emAnalise}</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Concluídas</p>
              <h2 className="text-3xl font-black text-slate-800">{metrics.concluidas}</h2>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Archive className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Arquivadas</p>
              <h2 className="text-3xl font-black text-slate-800">{metrics.arquivadas}</h2>
            </div>
          </div>
        </div>

        {/* TABELA DE DENÚNCIAS */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Últimas Manifestações</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50/50 text-slate-400 text-xs uppercase font-black tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 whitespace-nowrap">Protocolo</th>
                  <th className="px-8 py-5 whitespace-nowrap">Data</th>
                  <th className="px-8 py-5 whitespace-nowrap">Tipo</th>
                  <th className="px-8 py-5 whitespace-nowrap">Status</th>
                  <th className="px-8 py-5 text-right whitespace-nowrap">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {denuncias.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-16 text-center text-slate-500 font-medium">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <FileText className="w-10 h-10 text-slate-300" />
                        Nenhuma denúncia registrada ainda.
                      </div>
                    </td>
                  </tr>
                ) : (
                  denuncias.map((denuncia) => (
                    <tr key={denuncia.id} className="hover:bg-blue-50/50 transition-colors duration-200 group">
                      <td className="px-8 py-5 font-mono font-bold text-slate-900 whitespace-nowrap">{denuncia.protocolo}</td>
                      <td className="px-8 py-5 font-medium whitespace-nowrap">{new Date(denuncia.criadoEm).toLocaleDateString('pt-BR')}</td>
                      <td className="px-8 py-5 font-medium whitespace-nowrap">{denuncia.tipo}</td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <span className="px-3 py-1.5 rounded-lg text-xs font-black bg-white text-slate-700 border border-slate-200 shadow-sm">
                          {denuncia.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right whitespace-nowrap">
                        <Link 
                          href={`/admin/dashboard/${denuncia.id}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-blue-700 bg-blue-100/50 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95"
                        >
                          <Eye className="w-4 h-4" /> Analisar
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}