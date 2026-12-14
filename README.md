# APEXIA

**Inteligência aplicada à sua evolução física.**

SaaS Full-Stack de saúde, treino, nutrição e performance física construído com Next.js (App Router), TypeScript, Tailwind CSS, Shadcn/UI, Lucide React, Prisma ORM (PostgreSQL) e Auth.js v5 (Node.js runtime).

## Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Shadcn/UI, Lucide React
- **Identidade Visual**: Dark Mode nativo (`#0B0D10`, `#151921`, `#262C3A`, `#10B981`, `#F59E0B`, `#EF4444`), fontes `Space Grotesk` e `Inter`
- **Banco de Dados**: Prisma ORM + PostgreSQL (`DATABASE_URL` compatível com Railway, Neon e Supabase)
- **Autenticação**: Auth.js (NextAuth v5) + `@auth/prisma-adapter` em runtime Node.js com Google OAuth e login sem senha via código OTP de 6 dígitos (Resend)

## Configuração Local

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de variáveis de ambiente (o app roda localmente mesmo com OAuth/Resend vazios):

```bash
cp .env.example .env
```

3. Com PostgreSQL configurado em `DATABASE_URL`, sincronize o schema:

```bash
npx prisma db push
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Rotas Principais

- `/` — Landing Page de alta conversão com proposta APEXIA e planos (Free, Pro, Elite)
- `/login` — Autenticação via Google OAuth e código OTP de 6 dígitos por e-mail (Resend)
- `/dashboard/*` — Área autenticada (protegida via `src/proxy.ts` e layout server-side)
- `/onboarding/*` — Fluxo inicial autenticado (protegido via `src/proxy.ts` e layout server-side)
