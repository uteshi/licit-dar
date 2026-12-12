# LicitaRadar - Plataforma de Inteligência em Licitações Públicas

Aplicação full-stack para busca, filtragem e gestão de oportunidades de licitações públicas baseada nos dados do **Portal Nacional de Contratações Públicas (PNCP)** (Lei Federal 14.133/2021).

## 🚀 Funcionalidades Principais

1. **Radar de Editais (Integração Direta com API PNCP)**:
   - Consulta em tempo real a Pregões Eletrônicos, Dispensas Eletrônicas e Concorrências de todo o Brasil.
   - Filtros por palavra-chave no objeto, UF/Estado, modalidade e faixa de valor estimado.
2. **Sistema Freemium com Controle de Rate-Limit Diário**:
   - **Plano Gratuito**: Até 2 filtragens/pesquisas por dia por usuário (com renovação diária automática).
   - **Plano Premium (R$ 89,90/mês)**: Consultas e filtragens 100% ilimitadas.
3. **Funil de Licitações (Kanban de Disputas)**:
   - Gestão das oportunidades nas fases: *Descoberta*, *Em Análise*, *Proposta Enviada*, *Em Disputa* e *Homologada/Vencida*.
4. **Checkout e Cobrança Recorrente**:
   - Módulo preparado para integração com gateways brasileiros (Asaas / Mercado Pago / Stripe) com liberação instantânea via PIX e Cartão de Crédito.

---

## 🛠️ Stack Tecnológica

- **Front-end / Framework**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons.
- **Back-end & API**: Next.js Route Handlers (Serverless).
- **Dados Oficiais**: API REST Pública do PNCP (`https://pncp.gov.br/api/consulta/v1`).
- **Banco de Dados & Autenticação**: Supabase (PostgreSQL) com RLS (Row Level Security).
- **Cache & Rate-Limit**: Upstash Redis / Memory Store.

---

## 💰 Análise de Custos de Infraestrutura

- **Hospedagem (Vercel)**: Gratuita no Hobby Tier (R$ 0,00) ou Pro ($20/mês ~ R$ 110/mês).
- **Banco de Dados (Supabase)**: Gratuito até 500 MB e 50.000 usuários ativos mensais (R$ 0,00).
- **DNS, SSL e Proteção WAF (Cloudflare)**: Gratuito (R$ 0,00).
- **API do PNCP**: Totalmente pública e gratuita (R$ 0,00).
- **Custo Mensal Inicial**: **R$ 0,00 a R$ 30,00/mês** (amplamente dentro do orçamento de R$ 200,00/mês).

---

## 📦 Como Rodar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env.local

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

## Demo ao vivo

https://licit-dar.vercel.app

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha os valores localmente. Os nomes das variáveis são:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `PNCP_API_BASE_URL`
- `ASAAS_API_KEY`
- `ASAAS_WEBHOOK_SECRET`
- `NEXT_PUBLIC_APP_URL`

## English summary

Licit-Dar is a radar and filtering tool for Brazilian public procurement opportunities. It queries Brazil's official PNCP public API in real time and lets users filter public tenders by keyword, state (UF), modality and estimated value range, with a Kanban-style pipeline to track opportunities through each stage. The stack is Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS on the front end, Next.js Route Handlers on the back end, Supabase (PostgreSQL with Row Level Security) for data and authentication, and Upstash Redis for caching and rate limiting. Live demo: https://licit-dar.vercel.app

## Licença

MIT — veja o arquivo [LICENSE](LICENSE). Copyright (c) 2026 Gabriel Utsch Souza.
