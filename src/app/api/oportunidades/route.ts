import { NextRequest, NextResponse } from 'next/server';
import { OportunidadeSalva, FunilStatus } from '@/types/licitacao';

// Armazenamento em memória (mock para demonstração/deploy rápido sem banco externo obrigatório)
let oportunidadesMock: OportunidadeSalva[] = [
  {
    id: 'op-1',
    userId: 'guest_user_demo',
    licitacaoId: '12345678000199-2026-10',
    numeroControlePNCP: '12345678000199-1-000010/2026',
    objeto: 'Aquisição de equipamentos de informática, computadores e periféricos para modernização das unidades.',
    orgaoNome: 'Prefeitura Municipal de Belo Horizonte',
    uf: 'MG',
    valorEstimado: 350000.00,
    dataAbertura: '2026-09-05T09:00:00',
    status: 'DESCOBERTA',
    observacoes: 'Edital favorável para microempresas (LC 123/2006). Margem estimada de 18%.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'op-2',
    userId: 'guest_user_demo',
    licitacaoId: '98765432000111-2026-44',
    numeroControlePNCP: '98765432000111-1-000044/2026',
    objeto: 'Prestação de serviços contínuos de suporte técnico e manutenção de infraestrutura de redes.',
    orgaoNome: 'Tribunal de Justiça de Minas Gerais',
    uf: 'MG',
    valorEstimado: 890000.00,
    dataAbertura: '2026-09-12T14:00:00',
    status: 'EM_ANALISE',
    observacoes: 'Exige atestado de capacidade técnica de no mínimo 50 postos.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export async function GET(request: NextRequest) {
  const userId = request.headers.get('x-user-id') || 'guest_user_demo';
  const filtradas = oportunidadesMock.filter(op => op.userId === userId);
  return NextResponse.json(filtradas);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userId = request.headers.get('x-user-id') || 'guest_user_demo';

    const novaOportunidade: OportunidadeSalva = {
      id: `op-${Date.now()}`,
      userId,
      licitacaoId: body.licitacaoId || '',
      numeroControlePNCP: body.numeroControlePNCP || '',
      objeto: body.objeto || '',
      orgaoNome: body.orgaoNome || '',
      uf: body.uf || 'BR',
      valorEstimado: body.valorEstimado || null,
      dataAbertura: body.dataAbertura || '',
      status: body.status || 'DESCOBERTA',
      observacoes: body.observacoes || '',
      valorProposta: body.valorProposta || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    oportunidadesMock.push(novaOportunidade);
    return NextResponse.json(novaOportunidade, { status: 201 });
  } catch (error) {
    return NextResponse.json({ erro: 'Falha ao salvar oportunidade' }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, observacoes, valorProposta } = body;

    const index = oportunidadesMock.findIndex(op => op.id === id);
    if (index === -1) {
      return NextResponse.json({ erro: 'Oportunidade não encontrada' }, { status: 404 });
    }

    oportunidadesMock[index] = {
      ...oportunidadesMock[index],
      status: status || oportunidadesMock[index].status,
      observacoes: observacoes !== undefined ? observacoes : oportunidadesMock[index].observacoes,
      valorProposta: valorProposta !== undefined ? valorProposta : oportunidadesMock[index].valorProposta,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(oportunidadesMock[index]);
  } catch (error) {
    return NextResponse.json({ erro: 'Falha ao atualizar oportunidade' }, { status: 400 });
  }
}
