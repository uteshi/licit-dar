import { NextRequest, NextResponse } from 'next/server';

/**
 * Criação de link de checkout / cobrança recorrente para o plano PRO
 * Compatível com Asaas, Mercado Pago ou Stripe
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plano, email, nome } = body;

    // Simulação do payload do gateway de pagamento com liberação de PIX e Cartão
    const checkoutResponse = {
      status: 'SUCCESS',
      plano: 'PREMIUM_MENSAL',
      valor: 89.90,
      checkoutUrl: `https://pagamento.exemplo.com/checkout?session=sess_${Date.now()}&email=${encodeURIComponent(email || '')}`,
      pixQrCode: '00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000520400005303986540589.905802BR5913LicitaRadar6014Belo Horizonte62070503***6304ABCD',
      mensagem: 'Sessão de pagamento iniciada com sucesso. A liberação de pesquisas ilimitadas ocorre imediatamente após a confirmação.',
    };

    return NextResponse.json(checkoutResponse);
  } catch (error) {
    return NextResponse.json({ erro: 'Erro ao gerar checkout' }, { status: 500 });
  }
}
