'use client';

import { useState } from 'react';
import { CheckCircle2, Zap, ShieldCheck, QrCode, CreditCard } from 'lucide-react';

export default function PlanosPage() {
  const [carregando, setCarregando] = useState(false);
  const [checkoutData, setCheckoutData] = useState<any>(null);

  async function handleIniciarAssinatura() {
    setCarregando(true);
    try {
      const res = await fetch('/api/assinaturas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plano: 'PREMIUM_MENSAL',
          email: 'usuario@licitante.com.br',
          nome: 'Licitante Exemplo',
        }),
      });
      const data = await res.json();
      setCheckoutData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Planos e Assinaturas</h2>
        <p className="text-slate-400 text-sm mt-1">
          Evolua do limite diário de 2 pesquisas para o acesso ilimitado com inteligência de mercado e automação.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Plano Atual */}
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase text-slate-500">Seu Plano Atual</span>
            <h3 className="text-xl font-bold text-white mt-1">Gratuito (Free)</h3>
            <div className="text-2xl font-extrabold text-white mt-2">R$ 0,00 <span className="text-xs text-slate-400 font-normal">/ mês</span></div>
          </div>

          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Até 2 filtragens de editais por dia
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Acesso aos editais publicados no PNCP
            </li>
            <li className="flex items-center gap-2 text-slate-500">
              ✕ Pesquisas ilimitadas
            </li>
            <li className="flex items-center gap-2 text-slate-500">
              ✕ Funil de negócios ilimitado
            </li>
          </ul>

          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400">
            Limite diário renovado automaticamente todos os dias à 00h00.
          </div>
        </div>

        {/* Plano Premium */}
        <div className="p-6 rounded-2xl border-2 border-sky-500 bg-gradient-to-b from-sky-950/40 to-slate-900/90 space-y-6 relative shadow-xl shadow-sky-500/10">
          <div className="absolute -top-3 right-6 bg-sky-500 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full">
            Recomendado
          </div>

          <div>
            <span className="text-xs font-bold uppercase text-sky-400">Upgrade Profissional</span>
            <h3 className="text-xl font-bold text-white mt-1">Premium Ilimitado</h3>
            <div className="text-3xl font-black text-white mt-2">
              R$ 89,90 <span className="text-xs text-slate-400 font-normal">/ mês</span>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-200">
            <li className="flex items-center gap-2 font-semibold text-white">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Pesquisas e filtragens 100% ilimitadas
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Kanban de Oportunidades sem limite de cards
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Acesso direto a todos os links e anexos
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Suporte dedicado
            </li>
          </ul>

          <button
            onClick={handleIniciarAssinatura}
            disabled={carregando}
            className="w-full font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 py-3 rounded-xl shadow-lg shadow-sky-500/20 transition flex items-center justify-center gap-2 text-sm"
          >
            {carregando ? 'Gerando Assinatura...' : 'Assinar Agora via PIX ou Cartão'}
          </button>
        </div>
      </div>

      {/* Modal/Box de Checkout Simulado */}
      {checkoutData && (
        <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <ShieldCheck className="w-5 h-5" /> Pagamento Seguro Gerado
          </div>
          <p className="text-sm text-slate-200">
            Copie o código PIX abaixo ou acerte via cartão de crédito para ativação instantânea do plano Ilimitado:
          </p>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 break-all">
            {checkoutData.pixQrCode}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => alert('Chave PIX copiada!')}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs transition flex items-center gap-1.5"
            >
              <QrCode className="w-4 h-4" /> Copiar Código PIX Copia e Cola
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
