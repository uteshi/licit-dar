/**
 * Gerenciamento de Limite de Filtragens Diárias
 * - Usuário Gratuito: máximo 2 filtragens/buscas por dia.
 * - Usuário Premium: buscas ilimitadas.
 */

// Armazenamento em memória (para desenvolvimento/demonstração) ou banco de dados
const dailySearchesStore = new Map<string, { date: string; count: number }>();

export const LIMITE_GRATUITO_DIARIO = 2;

export function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function verificarEAtualizarLimiteBusca(userId: string, isPremium: boolean): { permitido: boolean; buscasRestantes: number; totalHoje: number } {
  if (isPremium) {
    return { permitido: true, buscasRestantes: 999999, totalHoje: 0 };
  }

  const today = getTodayDateString();
  const registro = dailySearchesStore.get(userId);

  if (!registro || registro.date !== today) {
    // Primeiro uso do dia
    dailySearchesStore.set(userId, { date: today, count: 1 });
    return { permitido: true, buscasRestantes: LIMITE_GRATUITO_DIARIO - 1, totalHoje: 1 };
  }

  if (registro.count >= LIMITE_GRATUITO_DIARIO) {
    // Limite atingido
    return { permitido: false, buscasRestantes: 0, totalHoje: registro.count };
  }

  // Incrementa uso
  registro.count += 1;
  dailySearchesStore.set(userId, registro);

  return {
    permitido: true,
    buscasRestantes: LIMITE_GRATUITO_DIARIO - registro.count,
    totalHoje: registro.count,
  };
}

export function consultarSaldoBuscas(userId: string, isPremium: boolean): { buscasRestantes: number; totalHoje: number; limite: number } {
  if (isPremium) {
    return { buscasRestantes: 999999, totalHoje: 0, limite: 999999 };
  }
  const today = getTodayDateString();
  const registro = dailySearchesStore.get(userId);

  if (!registro || registro.date !== today) {
    return { buscasRestantes: LIMITE_GRATUITO_DIARIO, totalHoje: 0, limite: LIMITE_GRATUITO_DIARIO };
  }

  const restantes = Math.max(0, LIMITE_GRATUITO_DIARIO - registro.count);
  return { buscasRestantes: restantes, totalHoje: registro.count, limite: LIMITE_GRATUITO_DIARIO };
}
