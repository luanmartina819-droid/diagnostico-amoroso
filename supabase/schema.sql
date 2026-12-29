-- Rode este arquivo inteiro em Supabase > SQL Editor.
-- O prefixo da_ separa estas tabelas de outros sistemas no mesmo banco.
create table if not exists public.da_analises (
  id uuid primary key default gen_random_uuid(),
  email text not null,                 -- e-mail da compra
  teste text not null default 'ex' check (teste in ('ex','relacao')),
  respostas jsonb not null,
  missoes jsonb not null default '[]',    -- missões feitas em "Quem está tentando?"
  anotacoes jsonb not null default '[]',  -- dossiê do teste de relacionamento
  criado_em timestamptz not null default now()
);
create index if not exists da_analises_email on public.da_analises (email, criado_em desc);

create table if not exists public.da_pedidos (
  id text primary key,                 -- id do pedido na Cakto (evita duplicar)
  email text not null,
  plano text not null check (plano in ('basico','premium')),
  status text not null check (status in ('pago','cancelado')),
  codigo uuid,                         -- liga a compra ao navegador de quem pagou
  criado_em timestamptz not null default now()
);
create index if not exists da_pedidos_email on public.da_pedidos (email);
create index if not exists da_pedidos_codigo on public.da_pedidos (codigo);

create table if not exists public.da_diario (
  email text not null,
  dia date not null,
  nota smallint not null check (nota between 0 and 3),
  fato text not null default '',
  primary key (email, dia)
);

create table if not exists public.da_links_acesso (
  hash text primary key,               -- guardamos só o hash, nunca o link
  email text not null,
  expira_em timestamptz not null,
  usado_em timestamptz,
  criado_em timestamptz not null default now()
);
create index if not exists da_links_email on public.da_links_acesso (email, criado_em desc);

-- Sem políticas: só o servidor (service role) lê e grava.
alter table public.da_analises enable row level security;
alter table public.da_diario enable row level security;
alter table public.da_pedidos enable row level security;
alter table public.da_links_acesso enable row level security;
revoke all on public.da_analises, public.da_pedidos, public.da_diario, public.da_links_acesso from anon, authenticated;
grant all on public.da_analises, public.da_pedidos, public.da_diario, public.da_links_acesso to service_role;

-- Limpeza: apaga links de acesso vencidos.
create or replace function public.da_limpar_dados() returns void
language sql set search_path = '' as $$
  delete from public.da_links_acesso where expira_em < now() - interval '7 days';
$$;
revoke execute on function public.da_limpar_dados() from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.schedule('da-limpar-dados', '0 6 * * *', 'select public.da_limpar_dados()');
