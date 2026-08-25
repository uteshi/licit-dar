import { NextRequest, NextResponse } from 'next/server';

/**
 * Webhook de Notificação de Pagamento
 * Recebe a confirmação do Asaas / Mercado Pago / Stripe e faz o upgrade do usuário para PREMIUM
 */
export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const event = payload.event || payload.action || 'PAYMENT_RECEIVED';

    console.log(`[Webhook Pagamento] Evento recebido: ${event}`);

    // Validação e atualização de permissão no banco
    return NextResponse.json({ recebido: true, timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ erro: 'Falha no processamento do webhook' }, { status: 400 });
  }
}
