import { NextRequest, NextResponse } from 'next/server';
import { consultarLicitacoesPNCP } from '@/lib/pncp';
import { verificarEAtualizarLimiteBusca, consultarSaldoBuscas } from '@/lib/rate-limit';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  // Identificação do usuário (em produção, extrai do cabeçalho de auth/JWT)
  const userId = request.headers.get('x-user-id') || 'guest_user_demo';
  const isPremium = request.headers.get('x-user-plan') === 'PREMIUM';

  // Parâmetros de busca
  const termo = searchParams.get('termo') || undefined;
  const uf = searchParams.get('uf') || undefined;
  const modalidadeId = searchParams.get('modalidadeId') || undefined;
  const dataInicial = searchParams.get('dataInicial') || undefined;
  const dataFinal = searchParams.get('dataFinal') || undefined;
  const valorMin = searchParams.get('valorMin') ? Number(searchParams.get('valorMin')) : undefined;
  const valorMax = searchParams.get('valorMax') ? Number(searchParams.get('valorMax')) : undefined;
  const pagina = searchParams.get('pagina') ? Number(searchParams.get('pagina')) : 1;
  const apenasVerificarSaldo = searchParams.get('verificarSaldo') === 'true';

  if (apenasVerificarSaldo) {
    const saldo = consultarSaldoBuscas(userId, isPremium);
    return NextResponse.json(saldo);
  }

  // Verifica o rate limit de 2 buscas/dia para o plano Free
  const limiteCheck = verificarEAtualizarLimiteBusca(userId, isPremium);

  if (!limiteCheck.permitido) {
    return NextResponse.json(
      {
        erro: 'LIMITE_DIARIO_ATINGIDO',
        mensagem: 'Você atingiu o limite gratuito de 2 filtragens de licitações hoje. Assine o plano Premium para realizar pesquisas ilimitadas e ter acesso ao funil completo de disputas.',
        buscasRestantesHoje: 0,
        isPremium: false,
      },
      { status: 429 }
    );
  }

  // Executa a consulta no PNCP
  const resultado = await consultarLicitacoesPNCP({
    termo,
    uf,
    modalidadeId,
    dataInicial,
    dataFinal,
    valorMin,
    valorMax,
    pagina,
    tamanhoPagina: 10,
  });

  return NextResponse.json({
    licitacoes: resultado.licitacoes,
    totalRegistros: resultado.total,
    totalPaginas: resultado.totalPaginas,
    paginaAtual: pagina,
    buscasRestantesHoje: limiteCheck.buscasRestantes,
    isPremium,
  });
}
