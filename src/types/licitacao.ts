export interface LicitacaoItem {
  id: string;
  numeroControlePNCP: string;
  anoCompra: number;
  sequencialCompra: number;
  numeroCompra: string;
  processo: string;
  objeto: string;
  orgaoNome: string;
  orgaoId: string;
  cnpj: string;
  uf: string;
  municipio?: string;
  modalidadeNome: string;
  modalidadeId: number;
  situacaoCompraNome: string;
  dataPublicacaoPncp: string;
  dataAberturaProposta?: string;
  dataEncerramentoProposta?: string;
  valorTotalEstimado: number | null;
  linkSistemaOrigem?: string;
  linkEdital?: string;
  temItens?: boolean;
}

export interface FiltrosPesquisa {
  termo?: string;
  uf?: string;
  modalidadeId?: string;
  dataInicial?: string;
  dataFinal?: string;
  valorMin?: number;
  valorMax?: number;
  pagina?: number;
  tamanhoPagina?: number;
}

export interface RespostaPesquisaPNCP {
  licitacoes: LicitacaoItem[];
  totalRegistros: number;
  totalPaginas: number;
  paginaAtual: number;
  buscasRestantesHoje?: number;
  isPremium?: boolean;
}

export type FunilStatus = 'DESCOBERTA' | 'EM_ANALISE' | 'PROPOSTA_ENVIADA' | 'EM_DISPUTA' | 'VENCIDA' | 'PERDIDA';

export interface OportunidadeSalva {
  id: string;
  userId: string;
  licitacaoId: string;
  numeroControlePNCP: string;
  objeto: string;
  orgaoNome: string;
  uf: string;
  valorEstimado: number | null;
  dataAbertura?: string;
  status: FunilStatus;
  observacoes?: string;
  valorProposta?: number;
  createdAt: string;
  updatedAt: string;
}
