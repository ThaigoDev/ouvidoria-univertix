import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="bg-blue-950 text-white">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight">Centro Universitário Univértix</span>
            <span className="block text-[11px] text-blue-200">Ouvidoria Geral</span>
          </div>
        </Link>
        <nav className="flex items-center gap-5 text-xs font-semibold">
          <Link href="/denunciar" className="text-blue-100 hover:text-white transition">Denunciar</Link>
          <Link href="/acompanhar" className="text-blue-100 hover:text-white transition">Acompanhar</Link>
        </nav>
      </div>
    </header>
  );
}