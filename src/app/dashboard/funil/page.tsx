'use client';

import { useState, useEffect } from 'react';
import { Layers, Plus, MapPin, DollarSign, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { OportunidadeSalva, FunilStatus } from '@/types/licitacao';

const COLUNAS: { id: FunilStatus; titulo: string; cor: string }[] = [
  { id: 'DESCOBERTA', titulo: 'Oportunidades Descobertas', cor: 'border-slate-700 bg-slate-900/40' },
  { id: 'EM_ANALISE', titulo: 'Em Análise de Edital', cor: 'border-sky-800 bg-sky-950/20' },
  { id: 'PROPOSTA_ENVIADA', titulo: 'Proposta Cadastrada', cor: 'border-amber-800 bg-amber-950/20' },
  { id: 'EM_DISPUTA', titulo: 'Em Pregão / Disputa', cor: 'border-purple-800 bg-purple-950/20' },
  { id: 'VENCIDA', titulo: 'Homologada / Vencida', cor: 'border-emerald-800 bg-emerald-950/20' },
];

export default function FunilPage() {
  const [oportunidades, setOportunidades] = useState<OportunidadeSalva[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const res = await fetch('/api/oportunidades');
        const data = await res.json();
        setOportunidades(data);
      } catch (e) {
        console.error(e);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  async function mudarStatus(id: string, novoStatus: FunilStatus) {
    // Atualização otimista
    setOportunidades(prev => prev.map(op => op.id === id ? { ...op, status: novoStatus } : op));

    await fetch('/api/oportunidades', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: novoStatus }),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" /> Funil de Licitações & Negócios
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Acompanhe suas disputas em todas as fases, desde a descoberta no radar até a homologação.
          </p>
        </div>
      </div>

      {/* Colunas do Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto min-h-[550px]">
        {COLUNAS.map((coluna) => {
          const cards = oportunidades.filter(op => op.status === coluna.id);
          return (
            <div key={coluna.id} className={`p-4 rounded-2xl border ${coluna.cor} flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
                  <span className="font-bold text-xs text-slate-200">{coluna.titulo}</span>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {cards.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {cards.map((card) => (
                    <div key={card.id} className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 shadow-md space-y-2.5 text-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-semibold text-sky-400">{card.uf}</span>
                        <span>{card.orgaoNome.length > 20 ? card.orgaoNome.substring(0, 20) + '...' : card.orgaoNome}</span>
                      </div>

                      <p className="font-semibold text-slate-100 line-clamp-2">{card.objeto}</p>

                      <div className="font-extrabold text-emerald-400">
                        {card.valorEstimado 
                          ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(card.valorEstimado)
                          : 'Valor não informado'}
                      </div>

                      {/* Botões de Avanço de Fase */}
                      <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                        <span className="text-[10px] text-slate-500">Mover fase:</span>
                        <select
                          value={card.status}
                          onChange={(e) => mudarStatus(card.id, e.target.value as FunilStatus)}
                          className="bg-slate-950 border border-slate-800 text-slate-300 text-[10px] rounded px-1.5 py-0.5"
                        >
                          <option value="DESCOBERTA">Descoberta</option>
                          <option value="EM_ANALISE">Em Análise</option>
                          <option value="PROPOSTA_ENVIADA">Proposta Cadastrada</option>
                          <option value="EM_DISPUTA">Em Disputa</option>
                          <option value="VENCIDA">Vencida</option>
                        </select>
                      </div>
                    </div>
                  ))}
                  {cards.length === 0 && (
                    <div className="p-6 text-center text-slate-600 text-xs italic">
                      Nenhuma licitação nesta fase.
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
