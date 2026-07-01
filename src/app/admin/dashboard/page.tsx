import { getAdminDashboardData } from '@/features/admin/actions/admin.actions';
import { LogoutButton } from '@/features/admin/components/logout-button';
import { Shield, ListTodo, TrendingUp, CheckCircle2, Archive, Inbox, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const STATUS_BADGE: Record<string, string> = {
  RECEBIDA: 'bg-blue-100 text-blue-800',
  EM_ANALISE: 'bg-amber-100 text-amber-800',
  EM_INVESTIGACAO: 'bg-purple-100 text-purple-800',
  AGUARDANDO_INFORMACOES: 'bg-orange-100 text-orange-800',
  CONCLUIDA: 'bg-emerald-100 text-emerald-800',
  ARQUIVADA: 'bg-slate-200 text-slate-800',
};

export default async function AdminDashboardPage() {
  const { metrics, denuncias } = await getAdminDashboardData();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight">Painel de Auditoria &mdash; Ouvidoria Univértix</h1>
              <p className="text-xs text-blue-200">Área restrita &middot; acesso monitorado</p>
            </div>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Total Geral</span>
              <Inbox className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-3xl font-black text-slate-900">{metrics.total}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-amber-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Em Análise / Novas</span>
              <TrendingUp className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-3xl font-black text-amber-600">{metrics.emAnalise}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-emerald-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Concluídas</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-3xl font-black text-emerald-600">{metrics.concluidas}</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-slate-400">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Arquivadas</span>
              <Archive className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-3xl font-black text-slate-500">{metrics.arquivadas}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center gap-2">
            <ListTodo className="w-5 h-5 text-blue-900" />
            <h2 className="text-sm font-bold text-slate-900">Triagem de Manifestações Registradas</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50 text-xs font-bold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3">Protocolo</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Visibilidade</th>
                  <th className="p-3">Data Registro</th>
                  <th className="p-3">Status</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {denuncias.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="p-3 font-mono font-bold text-blue-900">{item.protocolo}</td>
                    <td className="p-3 font-semibold text-slate-800">{item.tipo}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${item.anonima ? 'bg-slate-100 text-slate-700' : 'bg-blue-50 text-blue-800'}`}>
                        {item.anonima ? 'Anônima' : 'Identificada'}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500">{new Date(item.criadoEm).toLocaleDateString('pt-BR')}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${STATUS_BADGE[item.status] || 'bg-slate-100 text-slate-800'}`}>
                        {item.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <Link href={`/admin/dashboard/${item.id}`} className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:underline">
                        Responder <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
                {denuncias.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400 font-medium">Nenhuma denúncia registrada no sistema até o momento.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}