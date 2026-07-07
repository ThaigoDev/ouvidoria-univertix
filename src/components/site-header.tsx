import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-black text-slate-900 tracking-tight leading-none">UNIVÉRTIX</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Ouvidoria Geral</span>
          </div>
        </Link>
        
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link 
            href="/acompanhar" 
            className="text-sm font-semibold text-slate-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors hidden sm:block"
          >
            Acompanhar Protocolo
          </Link>
          <Link 
            href="/denunciar" 
            className="text-xs sm:text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 px-5 py-2.5 rounded-xl shadow-sm transition-all active:scale-95"
          >
            Nova Denúncia
          </Link>
        </nav>
      </div>
    </header>
  );
}