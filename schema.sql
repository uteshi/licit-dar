-- TABELA DE PERFIS DE USUÁRIO
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  nome TEXT,
  plano TEXT DEFAULT 'FREE' CHECK (plano IN ('FREE', 'PREMIUM')),
  assinatura_status TEXT DEFAULT 'INACTIVE' CHECK (assinatura_status IN ('ACTIVE', 'INACTIVE', 'CANCELED', 'PAST_DUE')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- TABELA DE OPORTUNIDADES DO FUNIL KANBAN
CREATE TABLE IF NOT EXISTS public.oportunidades (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  licitacao_id TEXT NOT NULL,
  numero_controle_pncp TEXT NOT NULL,
  objeto TEXT NOT NULL,
  orgao_nome TEXT NOT NULL,
  uf TEXT NOT NULL,
  valor_estimado NUMERIC,
  data_abertura TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'DESCOBERTA' CHECK (status IN ('DESCOBERTA', 'EM_ANALISE', 'PROPOSTA_ENVIADA', 'EM_DISPUTA', 'VENCIDA', 'PERDIDA')),
  observacoes TEXT,
  valor_proposta NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- CONTROLE ATÔMICO DO LIMITE DIÁRIO DE BUSCAS (RATE LIMITING)
CREATE TABLE IF NOT EXISTS public.user_daily_searches (
  user_id TEXT NOT NULL,
  search_date DATE DEFAULT CURRENT_DATE NOT NULL,
  search_count INT DEFAULT 1,
  PRIMARY KEY (user_id, search_date)
);

-- FUNÇÃO RPC PARA INCREMENTO ATÔMICO
CREATE OR REPLACE FUNCTION public.increment_daily_search(p_user_id TEXT, p_date DATE)
RETURNS INT AS $$
DECLARE
  current_count INT;
BEGIN
  INSERT INTO public.user_daily_searches (user_id, search_date, search_count)
  VALUES (p_user_id, p_date, 1)
  ON CONFLICT (user_id, search_date)
  DO UPDATE SET search_count = user_daily_searches.search_count + 1
  RETURNING search_count INTO current_count;

  RETURN current_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
