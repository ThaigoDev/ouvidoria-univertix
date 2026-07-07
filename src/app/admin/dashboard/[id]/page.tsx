import { getDenunciaDetalhesAction } from '@/features/admin/actions/admin.actions';
import { RespostaDenuncia } from '@/features/admin/components/resposta-denuncia';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DenunciaDetalhePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await getDenunciaDetalhesAction(id);

  if (!res.success || !res.denuncia) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-900">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Denúncia não encontrada</h1>
        <p className="text-slate-600 mb-6">O protocolo que você está procurando não existe ou foi removido.</p>
        <Link href="/admin/dashboard" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
          Voltar ao Painel
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <Link 
          href="/admin/dashboard" 
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao Painel
        </Link>

        {/* Renderiza as colunas de dados */}
        <RespostaDenuncia denuncia={res.denuncia} />
      </div>
    </div>
  );
}