-- Moriva: tabela privada para os dados pessoais sincronizados pelo cliente.
create table if not exists public.moriva_user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint moriva_user_data_object check (jsonb_typeof(data) = 'object')
);
alter table public.moriva_user_data enable row level security;
revoke all on public.moriva_user_data from anon;
grant select, insert, update, delete on public.moriva_user_data to authenticated;
drop policy if exists "Users can manage own Moriva data" on public.moriva_user_data;
create policy "Users can manage own Moriva data" on public.moriva_user_data for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
