import Link from 'next/link';
import { Search, ShieldCheck, Zap, TrendingUp, Filter, CheckCircle2, ArrowRight, Award, Bell } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Header / Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-sky-600 p-2 rounded-lg text-white font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              Licita<span className="text-sky-400">Radar</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#recursos" className="hover:text-white transition">Funcionalidades</a>
            <a href="#planos" className="hover:text-white transition">Planos</a>
            <a href="#pncp" className="hover:text-white transition">Integração PNCP</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard/oportunidades" 
              className="text-sm font-semibold px-4 py-2 text-slate-300 hover:text-white transition"
            >
              Entrar
            </Link>
            <Link 
              href="/dashboard/oportunidades" 
              className="text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 px-4 py-2 rounded-lg shadow-lg shadow-sky-500/20 transition flex items-center gap-1.5"
            >
              Testar Grátis <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Award className="w-4 h-4 text-sky-400" /> Compatível com a Nova Lei de Licitações (14.133/21)
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none mb-6">
            Encontre, analise e vença licitações <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">
              sem perder tempo com editais irrelevantes
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Pesquise oportunidades no Portal Nacional de Contratações Públicas (PNCP) e principais portais de compras. Use nosso radar inteligente, organize seu funil de lances e maximize seu lucro com vendas ao governo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/oportunidades"
              className="w-full sm:w-auto bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-sky-500/25 transition text-base flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" /> Começar 2 Buscas Gratuitas Diárias
            </Link>
            <a
              href="#planos"
              className="w-full sm:w-auto border border-slate-700 hover:border-slate-600 bg-slate-900/60 text-slate-200 font-semibold px-8 py-4 rounded-xl transition text-base"
            >
              Ver Planos e Assinaturas
            </a>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Sem necessidade de cartão de crédito para o plano gratuito diário.
          </p>
        </div>
      </section>

      {/* Destaques / Features */}
      <section id="recursos" className="py-20 border-t border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Desenvolvido para Licitantes de Alta Performance</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Todas as ferramentas que você precisa para sair na frente dos concorrentes e nunca mais perder uma abertura de disputa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-sky-500/50 transition">
              <div className="w-12 h-12 bg-sky-500/10 text-sky-400 rounded-xl flex items-center justify-center mb-5">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Radar de Oportunidades</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Filtre por objeto, município, estado, faixa de valor e modalidade (Dispensa Eletrônica, Pregão e Concorrência) com atualização contínua.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-sky-500/50 transition">
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-5">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Funil de Disputas (Kanban)</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Organize seus negócios da fase de análise documental até a disputa e homologação final, controlando margens de lucro e propostas.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-sky-500/50 transition">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Dados Oficiais do PNCP</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integração direta com o Portal Nacional de Contratações Públicas, garantindo autenticidade, prazos reais e links para anexos e editais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabela de Planos (Gratuito com 2 buscas vs Ilimitado) */}
      <section id="planos" className="py-24 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Escolha o plano ideal para seu negócio</h2>
            <p className="text-slate-400">Comece sem custos no plano gratuito ou desbloqueie o poder ilimitado do radar.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card Gratuito */}
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/40 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Iniciante</span>
                <h3 className="text-2xl font-bold text-white mt-1">Plano Gratuito</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-white">R$ 0</span>
                  <span className="text-slate-400 text-sm"> / sempre</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Até 2 filtragens/pesquisas por dia
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Visualização de editais e anexos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Até 3 licitações salvas no funil
                  </li>
                  <li className="flex items-center gap-2 text-slate-500">
                    ✕ Alertas diários por e-mail
                  </li>
                  <li className="flex items-center gap-2 text-slate-500">
                    ✕ Pesquisas ilimitadas
                  </li>
                </ul>
              </div>
              <Link
                href="/dashboard/oportunidades"
                className="mt-8 block text-center font-semibold bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl transition"
              >
                Acessar Gratuitamente
              </Link>
            </div>

            {/* Card Premium */}
            <div className="p-8 rounded-2xl border-2 border-sky-500 bg-gradient-to-b from-sky-950/30 to-slate-900/80 flex flex-col justify-between relative shadow-2xl shadow-sky-500/10">
              <div className="absolute -top-3.5 right-6 bg-sky-500 text-slate-950 font-black text-xs uppercase px-3 py-1 rounded-full">
                Mais Recomendado
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Acesso Total</span>
                <h3 className="text-2xl font-bold text-white mt-1">Premium Ilimitado</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-white">R$ 89,90</span>
                  <span className="text-slate-400 text-sm"> / mês</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2 font-medium text-white">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Pesquisas e filtragens 100% ilimitadas
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Funil de Oportunidades ilimitado
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Filtros avançados por valor e modalidade
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Download direto de anexos do PNCP
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Suporte prioritário via WhatsApp
                  </li>
                </ul>
              </div>
              <Link
                href="/dashboard/planos"
                className="mt-8 block text-center font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 py-3 rounded-xl shadow-lg shadow-sky-500/20 transition"
              >
                Assinar Plano Premium
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 bg-slate-950 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} LicitaRadar. Todos os direitos reservados. Dados públicos fornecidos pelo Portal Nacional de Contratações Públicas.</p>
        </div>
      </footer>
    </div>
  );
}
