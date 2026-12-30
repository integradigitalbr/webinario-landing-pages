-- Executar no SQL Editor do Supabase (https://supabase.com/dashboard)
-- Projeto > SQL Editor > New Query > colar e executar

-- 1. Criar tabela de leads
create table if not exists leads (
  id bigint generated always as identity primary key,
  nome text not null,
  email text not null,
  whatsapp text not null,
  created_at timestamptz default now()
);

-- 2. Índice para evitar duplicatas por e-mail
create unique index if not exists leads_email_unique on leads (email);

-- 3. Habilitar RLS (Row Level Security)
alter table leads enable row level security;

-- 4. Política: permitir INSERT anônimo (formulário público)
create policy "Permitir inscrição pública"
  on leads for insert
  to anon
  with check (true);

-- 5. Política: leitura apenas para usuários autenticados (painel admin)
create policy "Leitura apenas autenticado"
  on leads for select
  to authenticated
  using (true);
