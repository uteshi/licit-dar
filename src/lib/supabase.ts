import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock-supabase.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Script SQL para inicialização das tabelas no Supabase (Executar no SQL Editor do Supabase)
 * 
 * -- TABELA DE PERFIS DE USUÁRIO
 * CREATE TABLE IF NOT EXISTS public.profiles (
 *   id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
 *   email TEXT NOT NULL,
 *   nome TEXT,
 *   plano TEXT DEFAULT 'FREE' CHECK (plano IN ('FREE', 'PREMIUM')),
 *   assinatura_status TEXT DEFAULT 'INACTIVE',
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
 * );
 * 
 * -- TABELA DE OPORTUNIDADES DO FUNIL KANBAN
 * CREATE TABLE IF NOT EXISTS public.oportunidades (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
 *   licitacao_id TEXT NOT NULL,
 *   numero_controle_pncp TEXT NOT NULL,
 *   objeto TEXT NOT NULL,
 *   orgao_nome TEXT NOT NULL,
 *   uf TEXT NOT NULL,
 *   valor_estimado NUMERIC,
 *   data_abertura TIMESTAMP WITH TIME ZONE,
 *   status TEXT DEFAULT 'DESCOBERTA' CHECK (status IN ('DESCOBERTA', 'EM_ANALISE', 'PROPOSTA_ENVIADA', 'EM_DISPUTA', 'VENCIDA', 'PERDIDA')),
 *   observacoes TEXT,
 *   valor_proposta NUMERIC,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
 *   updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
 * );
 * 
 * -- TABELA DE REGISTRO DE RATE LIMIT DIÁRIO
 * CREATE TABLE IF NOT EXISTS public.user_daily_searches (
 *   user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
 *   search_date DATE DEFAULT CURRENT_DATE NOT NULL,
 *   search_count INT DEFAULT 1,
 *   PRIMARY KEY (user_id, search_date)
 * );
 */
