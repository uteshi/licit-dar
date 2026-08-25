import Link from 'next/link';
import { Zap, Search, LayoutDashboard, Layers, CreditCard, ExternalLink } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100">
      {/* Sidebar lateral */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 flex flex-col justify-between p-4 hidden md:flex">
        <div>
          <Link href="/" className="flex items-center gap-2.5 px-3 py-2 mb-8">
            <div className="bg-sky-600 p-1.5 rounded-lg text-white font-bold">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-lg font-black tracking-tight text-white">
              Licita<span className="text-sky-400">Radar</span>
            </span>
          </Link>

          <nav className="space-y-1 text-sm font-medium">
            <Link
              href="/dashboard/oportunidades"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-sky-500/10 text-sky-400 font-semibold hover:bg-sky-500/20 transition"
            >
              <Search className="w-4 h-4" /> Radar de Editais
            </Link>
            <Link
              href="/dashboard/funil"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Layers className="w-4 h-4" /> Funil de Disputas
            </Link>
            <Link
              href="/dashboard/planos"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition"
            >
              <CreditCard className="w-4 h-4" /> Meu Plano & Upgrade
            </Link>
          </nav>
        </div>

        {/* Card de Status do Plano */}
        <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/80 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-slate-300">Plano Gratuito</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold">FREE</span>
          </div>
          <p className="text-slate-400 mb-3">2 pesquisas diárias liberadas.</p>
          <Link
            href="/dashboard/planos"
            className="block text-center font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 py-1.5 rounded-lg transition text-[11px]"
          >
            Fazer Upgrade Ilimitado
          </Link>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="h-16 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-950/60 backdrop-blur sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-white">Painel do Licitante</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/planos"
              className="text-xs bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1.5 rounded-lg font-semibold hover:bg-amber-500/20 transition"
            >
              ⭐ Seja Premium (Ilimitado)
            </Link>
          </div>
        </header>

        <div className="p-6 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
