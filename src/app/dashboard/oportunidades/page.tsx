'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, AlertCircle, Bookmark, ExternalLink, Calendar, Building2, MapPin, CheckCircle2, Lock } from 'lucide-react';
import { LicitacaoItem } from '@/types/licitacao';
import Link from 'next/link';

export default function OportunidadesPage() {
  const [termo, setTermo] = useState('');
  const [uf, setUf] = useState('MG');
  const [modalidadeId, setModalidadeId] = useState('6'); // Pregão Eletrônico
  const [valorMin, setValorMin] = useState('');
  const [valorMax, setValorMax] = useState('');

  const [licitacoes, setLicitacoes] = useState<LicitacaoItem[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [buscasRestantes, setBuscasRestantes] = useState<number | null>(null);
  const [limiteAtingido, setLimiteAtingido] = useState(false);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);
  const [salvandoId, setSalvandoId] = useState<string | null>(null);
  const [salvoSucesso, setSalvoSucesso] = useState<Record<string, boolean>>({});

  // Carrega saldo inicial de buscas
  useEffect(() => {
    async function checarSaldo() {
      try {
        const res = await fetch('/api/licitacoes?verificarSaldo=true');
        const data = await res.json();
        setBuscasRestantes(data.buscasRestantes);
        if (data.buscasRestantes === 0) {
          setLimiteAtingido(true);
        }
      } catch (e) {
        console.error(e);
      }
    }
    checarSaldo();
  }, []);

  async function handleBuscar(e: React.FormEvent) {
    e.preventDefault();
    setCarregando(true);
    setMensagemErro(null);

    try {
      const params = new URLSearchParams();
      if (termo) params.append('termo', termo);
      if (uf) params.append('uf', uf);
      if (modalidadeId) params.append('modalidadeId', modalidadeId);
      if (valorMin) params.append('valorMin', valorMin);
      if (valorMax) params.append('valorMax', valorMax);

      const res = await fetch(`/api/licitacoes?${params.toString()}`);
      const data = await res.json();

      if (res.status === 429) {
        setLimiteAtingido(true);
        setBuscasRestantes(0);
        setMensagemErro(data.mensagem);
        setCarregando(false);
        return;
      }

      if (data.licitacoes) {
        setLicitacoes(data.licitacoes);
        setBuscasRestantes(data.buscasRestantesHoje ?? null);
        if (data.buscasRestantesHoje === 0) {
          setLimiteAtingido(true);
        }
      }
    } catch (err) {
      setMensagemErro('Não foi possível se comunicar com o servidor. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  async function salvarNoFunil(lic: LicitacaoItem) {
    setSalvandoId(lic.id);
    try {
      const res = await fetch('/api/oportunidades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          licitacaoId: lic.id,
          numeroControlePNCP: lic.numeroControlePNCP,
          objeto: lic.objeto,
          orgaoNome: lic.orgaoNome,
          uf: lic.uf,
          valorEstimado: lic.valorTotalEstimado,
          dataAbertura: lic.dataAberturaProposta,
          status: 'DESCOBERTA',
        }),
      });

      if (res.ok) {
        setSalvoSucesso(prev => ({ ...prev, [lic.id]: true }));
      }
    } catch (e) {
      console.error('Erro ao salvar no funil:', e);
    } finally {
      setSalvandoId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Banner de Limite de Filtragens */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white">Status da sua cota diária:</span>
            <span className={`text-xs px-2.5 py-0.5 rounded-full font-extrabold ${buscasRestantes === 0 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'}`}>
              {buscasRestantes !== null ? `${buscasRestantes} de 2 buscas restantes hoje` : 'Carregando...'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Usuários no plano gratuito possuem até 2 buscas diárias no PNCP. Assine o Premium para buscas ilimitadas.
          </p>
        </div>
        <Link
          href="/dashboard/planos"
          className="text-xs font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 px-4 py-2 rounded-lg transition shrink-0"
        >
          Desbloquear Ilimitado
        </Link>
      </div>

      {/* Formulário de Busca e Filtros */}
      <form onSubmit={handleBuscar} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4">
        <div className="grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Palavra-chave / Objeto / Produto</label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                placeholder="Ex: Notebook, Material Escolar, Limpeza, Medicamentos..."
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Estado (UF)</label>
            <select
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 transition"
            >
              <option value="">Todos</option>
              <option value="MG">Minas Gerais (MG)</option>
              <option value="SP">São Paulo (SP)</option>
              <option value="RJ">Rio de Janeiro (RJ)</option>
              <option value="DF">Distrito Federal (DF)</option>
              <option value="PR">Paraná (PR)</option>
              <option value="RS">Rio Grande do Sul (RS)</option>
              <option value="BA">Bahia (BA)</option>
            </select>
          </div>

          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Modalidade de Licitação</label>
            <select
              value={modalidadeId}
              onChange={(e) => setModalidadeId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 transition"
            >
              <option value="6">Pregão Eletrônico (Lei 14.133)</option>
              <option value="8">Dispensa de Licitação Eletrônica</option>
              <option value="14">Concorrência Eletrônica</option>
              <option value="1">Leilão Eletrônico</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" /> Fonte: Portal Nacional de Contratações Públicas (PNCP)
          </div>
          <button
            type="submit"
            disabled={carregando || limiteAtingido}
            className={`font-bold px-6 py-2.5 rounded-xl text-sm transition flex items-center gap-2 ${
              limiteAtingido 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20'
            }`}
          >
            {carregando ? 'Filtrando Editais...' : limiteAtingido ? 'Limite Atingido Hoje' : 'Filtrar Oportunidades'}
          </button>
        </div>
      </form>

      {/* Alerta de Erro ou Limite Atingido */}
      {mensagemErro && (
        <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-200 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="font-semibold">{mensagemErro}</p>
            {limiteAtingido && (
              <Link
                href="/dashboard/planos"
                className="inline-block text-xs font-bold bg-rose-500 hover:bg-rose-400 text-white px-3 py-1.5 rounded-lg transition"
              >
                Fazer Upgrade para o Plano Ilimitado (R$ 89,90/mês)
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Lista de Editais Encontrados */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-white flex items-center justify-between">
          <span>Resultados Encontrados</span>
          <span className="text-xs font-normal text-slate-400">{licitacoes.length} editais listados</span>
        </h2>

        {licitacoes.length === 0 && !carregando && (
          <div className="p-12 text-center border border-slate-800 rounded-2xl bg-slate-900/20">
            <Filter className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-semibold mb-1">Nenhuma pesquisa realizada ou nenhum edital retornado.</p>
            <p className="text-slate-500 text-xs">Utilize os filtros acima para pesquisar pregões e dispensas no PNCP.</p>
          </div>
        )}

        {licitacoes.map((lic) => (
          <div key={lic.id} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  {lic.modalidadeNome}
                </span>
                <span className="text-xs text-slate-400">Processo: {lic.processo}</span>
              </div>
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> {lic.municipio ? `${lic.municipio} - ` : ''}{lic.uf}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-1.5 leading-snug">{lic.objeto}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-500" /> {lic.orgaoNome} (CNPJ: {lic.cnpj})
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800/60">
              <div className="flex items-center gap-6 text-xs">
                <div>
                  <span className="text-slate-500 block">Valor Estimado</span>
                  <span className="font-extrabold text-emerald-400 text-sm">
                    {lic.valorTotalEstimado !== null 
                      ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(lic.valorTotalEstimado)
                      : 'Sigiloso / Não informado'}
                  </span>
                </div>
                {lic.dataAberturaProposta && (
                  <div>
                    <span className="text-slate-500 block">Abertura de Propostas</span>
                    <span className="font-semibold text-slate-200 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      {new Date(lic.dataAberturaProposta).toLocaleDateString('pt-BR')} às {new Date(lic.dataAberturaProposta).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => salvarNoFunil(lic)}
                  disabled={salvandoId === lic.id || salvoSucesso[lic.id]}
                  className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition flex items-center gap-1.5 ${
                    salvoSucesso[lic.id]
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  {salvoSucesso[lic.id] ? (
                    <><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Salvo no Funil</>
                  ) : (
                    <><Bookmark className="w-3.5 h-3.5" /> Salvar no Funil</>
                  )}
                </button>

                <a
                  href={lic.linkEdital}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5"
                >
                  Ver no PNCP <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
