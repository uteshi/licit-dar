export type PlanoTipo = 'FREE' | 'PREMIUM';

export interface UserProfile {
  id: string;
  email: string;
  nome: string;
  plano: PlanoTipo;
  assinaturaStatus?: 'ACTIVE' | 'CANCELED' | 'PAST_DUE' | 'TRIAL';
  dataExpiracaoAssinatura?: string;
  buscasRealizadasHoje: number;
  dataUltimaBusca: string; // Formato YYYY-MM-DD
}
