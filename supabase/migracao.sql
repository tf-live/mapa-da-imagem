-- Mapa da Imagem · Polly Itacaramby
-- Banco de dados: clientes, estudos com IA e equipe com acesso ao painel.

-- Quem pode entrar no painel
create table if not exists public.equipe (
  email text primary key check (email = lower(email))
);
alter table public.equipe enable row level security;

insert into public.equipe (email) values
  ('itacarambypolly@gmail.com'),
  ('vmixtiago@gmail.com'),
  ('abelezainteligente@gmail.com')
on conflict do nothing;

-- A checagem "esta pessoa é da equipe?" fica num esquema privado, fora da API pública.
create schema if not exists privado;
revoke all on schema privado from public;
grant usage on schema privado to authenticated, service_role;
create or replace function privado.eh_equipe() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.equipe where email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
revoke all on function privado.eh_equipe() from public;
grant execute on function privado.eh_equipe() to authenticated, service_role;

drop policy if exists "equipe ve a equipe" on public.equipe;
create policy "equipe ve a equipe" on public.equipe for select to authenticated using (privado.eh_equipe());

-- Clientes (uma linha por cliente)
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 1 and 200),
  criado timestamptz not null default now(),
  atualizado timestamptz not null default now(),
  origem text not null default 'formulario' check (origem in ('formulario', 'painel', 'importado')),
  visto boolean not null default false,
  resp jsonb not null default '{}'::jsonb check (jsonb_typeof(resp) = 'object' and pg_column_size(resp) < 60000),
  perc jsonb,
  obs text not null default '' check (char_length(obs) < 20000),
  inc boolean not null default true,
  notas text not null default '' check (char_length(notas) < 100000),
  regras jsonb not null default '{}'::jsonb,
  relatorio jsonb check (relatorio is null or (jsonb_typeof(relatorio) = 'object' and pg_column_size(relatorio) < 200000))
);
-- (instalações antigas) colunas do relatório em 4 partes
alter table public.clientes add column if not exists regras jsonb not null default '{}'::jsonb;
alter table public.clientes add column if not exists relatorio jsonb;
alter table public.clientes enable row level security;

-- O formulário público só consegue ENVIAR respostas novas; não lê, não altera, não apaga.
drop policy if exists "formulario envia respostas" on public.clientes;
create policy "formulario envia respostas" on public.clientes for insert to anon
  with check (origem = 'formulario' and visto = false and perc is null and obs = '' and notas = '' and regras = '{}'::jsonb and relatorio is null);
drop policy if exists "equipe le clientes" on public.clientes;
create policy "equipe le clientes" on public.clientes for select to authenticated using (privado.eh_equipe());
drop policy if exists "equipe cria clientes" on public.clientes;
create policy "equipe cria clientes" on public.clientes for insert to authenticated with check (privado.eh_equipe());
drop policy if exists "equipe edita clientes" on public.clientes;
create policy "equipe edita clientes" on public.clientes for update to authenticated using (privado.eh_equipe()) with check (privado.eh_equipe());
drop policy if exists "equipe exclui clientes" on public.clientes;
create policy "equipe exclui clientes" on public.clientes for delete to authenticated using (privado.eh_equipe());

create or replace function public.tocar_atualizado() returns trigger language plpgsql set search_path = public as $$
begin new.atualizado = now(); return new; end $$;
drop trigger if exists clientes_atualizado on public.clientes;
create trigger clientes_atualizado before update on public.clientes for each row execute function public.tocar_atualizado();

create index if not exists clientes_nome on public.clientes (lower(nome));

-- Estudos e perguntas feitos com a IA
create table if not exists public.analises (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes (id) on delete cascade,
  tipo text not null check (tipo in ('completa', 'pergunta')),
  pergunta text not null default '',
  texto text not null,
  modelo text,
  criado timestamptz not null default now()
);
alter table public.analises enable row level security;
drop policy if exists "equipe cuida das analises" on public.analises;
create policy "equipe cuida das analises" on public.analises for all to authenticated using (privado.eh_equipe()) with check (privado.eh_equipe());
create index if not exists analises_cliente on public.analises (cliente_id, criado desc);

-- Versões salvas do relatório (os "mapas anteriores" de cada cliente)
create table if not exists public.relatorios (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes (id) on delete cascade,
  criado timestamptz not null default now(),
  titulo text not null default '' check (char_length(titulo) <= 300),
  origem text not null default 'metodo' check (origem in ('metodo', 'chatgpt', 'ia', 'editado')),
  dados jsonb not null check (jsonb_typeof(dados) = 'object' and pg_column_size(dados) < 200000)
);
alter table public.relatorios enable row level security;
drop policy if exists "equipe cuida dos relatorios" on public.relatorios;
create policy "equipe cuida dos relatorios" on public.relatorios for all to authenticated using (privado.eh_equipe()) with check (privado.eh_equipe());
create index if not exists relatorios_cliente on public.relatorios (cliente_id, criado desc);

-- Mapa dos traços de caráter: o arquivo (PDF ou foto) que a cliente envia no fim do formulário.
-- Pasta privada: cada cliente tem a sua (o id da ficha). Quem está no formulário só consegue ENVIAR; só a equipe vê, baixa e apaga.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tracos', 'tracos', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Só aceita arquivo de uma ficha que existe, veio do formulário e tem até 30 dias; no máximo 3 por ficha.
create or replace function privado.pode_enviar_arquivo(caminho text) returns boolean
language sql stable security definer set search_path = '' as $$
  select caminho ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[1-3]-[a-z0-9-]{1,60}\.(pdf|jpg|png|webp)$'
    and exists (select 1 from public.clientes c where c.id::text = split_part(caminho, '/', 1) and c.origem = 'formulario' and c.criado > now() - interval '30 days')
    and (select count(*) from storage.objects o where o.bucket_id = 'tracos' and o.name like split_part(caminho, '/', 1) || '/%') < 3;
$$;
revoke all on function privado.pode_enviar_arquivo(text) from public;
grant usage on schema privado to anon;
grant execute on function privado.pode_enviar_arquivo(text) to anon;

drop policy if exists "cliente envia o mapa dos tracos" on storage.objects;
create policy "cliente envia o mapa dos tracos" on storage.objects for insert to anon
  with check (bucket_id = 'tracos' and privado.pode_enviar_arquivo(name));
drop policy if exists "equipe cuida do mapa dos tracos" on storage.objects;
create policy "equipe cuida do mapa dos tracos" on storage.objects for all to authenticated
  using (bucket_id = 'tracos' and privado.eh_equipe()) with check (bucket_id = 'tracos' and privado.eh_equipe());

-- Sinal de vida diário (mantém o projeto gratuito ativo)
create table if not exists public.saude (id int primary key default 1 check (id = 1), visto timestamptz not null default now());
alter table public.saude enable row level security;
insert into public.saude (id) values (1) on conflict do nothing;
create or replace function public.ping() returns timestamptz
language sql volatile security definer set search_path = public as $$
  update public.saude set visto = now() where id = 1 returning visto;
$$;
revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;  -- só o sinal de vida diário usa

-- Permissões de acesso pela API (a segurança fina fica nas políticas acima)
revoke all on public.equipe, public.clientes, public.analises, public.relatorios, public.saude from anon, authenticated;
grant insert on public.clientes to anon;
grant select on public.equipe to authenticated;
grant select, insert, update, delete on public.clientes, public.analises, public.relatorios to authenticated;
grant all on public.equipe, public.clientes, public.analises, public.relatorios, public.saude to service_role;

-- Novas respostas aparecem ao vivo no painel
do $$ begin
  alter publication supabase_realtime add table public.clientes;
exception when others then null; end $$;
