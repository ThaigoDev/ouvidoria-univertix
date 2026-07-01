import { getDenunciaDetalhesAction } from '@/features/admin/actions/admin.actions';
import { RespostaDenuncia } from '@/features/admin/components/resposta-denuncia';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function DenunciaDetalhePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await getDenunciaDetalhesAction(id);

  if (!res.success || !res.denuncia) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin/dashboard" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" /> Voltar ao Painel
        </Link>

        <RespostaDenuncia denuncia={res.denuncia} />
      </div>
    </div>
  );
}