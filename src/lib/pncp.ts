import { LicitacaoItem, FiltrosPesquisa, RespostaPesquisaPNCP } from '@/types/licitacao';

const PNCP_API_BASE = 'https://pncp.gov.br/api/consulta/v1';

/**
 * Mapeamento das modalidades de contratação da Lei 14.133/2021
 */
export const MODALIDADES_LICITACAO: Record<string, string> = {
  '6': 'Pregão - Eletrônico',
  '8': 'Dispensa de Licitação',
  '9': 'Inexigibilidade',
  '14': 'Concorrência - Eletrônica',
  '1': 'Leilão - Eletrônico',
  '13': 'Concurso',
};

/**
 * Consulta editais com propostas abertas ou recém-publicadas no PNCP
 */
export async function consultarLicitacoesPNCP(filtros: FiltrosPesquisa): Promise<{ licitacoes: LicitacaoItem[]; total: number; totalPaginas: number }> {
  try {
    const hoje = new Date();
    const dataInicialFormatada = filtros.dataInicial || new Date(hoje.setDate(hoje.getDate() - 15)).toISOString().slice(0, 10).replace(/-/g, '');
    const dataFinalFormatada = filtros.dataFinal || new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const pagina = filtros.pagina || 1;
    const tamanhoPagina = filtros.tamanhoPagina || 10;

    // Endpoint oficial do PNCP para contratações por data de publicação
    const params = new URLSearchParams({
      dataInicial: dataInicialFormatada,
      dataFinal: dataFinalFormatada,
      pagina: pagina.toString(),
      tamanhoPagina: tamanhoPagina.toString(),
    });

    if (filtros.modalidadeId) {
      params.append('codigoModalidadeContratacao', filtros.modalidadeId);
    }
    if (filtros.uf) {
      params.append('uf', filtros.uf.toUpperCase());
    }

    const url = `${PNCP_API_BASE}/contratacoes/publicacao?${params.toString()}`;

    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'LicitaRadar/1.0',
      },
      next: { revalidate: 300 }, // Cache de 5 minutos
    });

    if (!response.ok) {
      console.error(`Erro ao consultar PNCP (${response.status}):`, await response.text());
      return { licitacoes: [], total: 0, totalPaginas: 0 };
    }

    const data = await response.json();
    const itemsRaw = data.data || [];

    // Formata os dados retornados pela API oficial
    let licitacoes: LicitacaoItem[] = itemsRaw.map((item: any) => ({
      id: `${item.orgaoEntidade?.cnpj || '0000'}-${item.anoCompra}-${item.sequencialCompra}`,
      numeroControlePNCP: item.numeroControlePNCP || '',
      anoCompra: item.anoCompra,
      sequencialCompra: item.sequencialCompra,
      numeroCompra: item.numeroCompra || `${item.sequencialCompra}/${item.anoCompra}`,
      processo: item.processo || 'N/A',
      objeto: item.objetoCompra || 'Objeto não detalhado',
      orgaoNome: item.orgaoEntidade?.razaoSocial || 'Órgão Público',
      orgaoId: item.orgaoEntidade?.cnpj || '',
      cnpj: item.orgaoEntidade?.cnpj || '',
      uf: item.unidadeOrgao?.ufSigla || item.orgaoEntidade?.ufSigla || 'BR',
      municipio: item.unidadeOrgao?.municipioNome || '',
      modalidadeNome: item.modalidadeNome || MODALIDADES_LICITACAO[item.modalidadeId] || 'Outras',
      modalidadeId: item.modalidadeId,
      situacaoCompraNome: item.situacaoCompraNome || 'Divulgada no PNCP',
      dataPublicacaoPncp: item.dataPublicacaoPncp || '',
      dataAberturaProposta: item.dataAberturaProposta || '',
      dataEncerramentoProposta: item.dataEncerramentoProposta || '',
      valorTotalEstimado: typeof item.valorTotalEstimado === 'number' ? item.valorTotalEstimado : null,
      linkSistemaOrigem: item.linkSistemaOrigem || '',
      linkEdital: `https://pncp.gov.br/app/editais/${item.orgaoEntidade?.cnpj}/${item.anoCompra}/${item.sequencialCompra}`,
    }));

    // Filtro adicional por termo/palavra-chave em memória (caso a API não faça busca textual exata)
    if (filtros.termo) {
      const termoLimpo = filtros.termo.toLowerCase().trim();
      licitacoes = licitacoes.filter(lic => 
        lic.objeto.toLowerCase().includes(termoLimpo) ||
        lic.orgaoNome.toLowerCase().includes(termoLimpo) ||
        lic.processo.toLowerCase().includes(termoLimpo)
      );
    }

    // Filtro por valor estimado
    if (filtros.valorMin !== undefined && filtros.valorMin > 0) {
      licitacoes = licitacoes.filter(l => l.valorTotalEstimado !== null && l.valorTotalEstimado >= (filtros.valorMin || 0));
    }
    if (filtros.valorMax !== undefined && filtros.valorMax > 0) {
      licitacoes = licitacoes.filter(l => l.valorTotalEstimado !== null && l.valorTotalEstimado <= (filtros.valorMax || 0));
    }

    return {
      licitacoes,
      total: data.totalRegistros || licitacoes.length,
      totalPaginas: data.totalPaginas || Math.ceil((data.totalRegistros || licitacoes.length) / tamanhoPagina),
    };
  } catch (error) {
    console.error('Falha na requisição ao PNCP:', error);
    return { licitacoes: [], total: 0, totalPaginas: 0 };
  }
}
