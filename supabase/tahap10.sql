create table public.unggulan (
  id uuid primary key default gen_random_uuid(),
  judul text not null, teks text, tautan text, gambar_url text not null,
  urutan int not null default 1
);
alter table public.unggulan enable row level security;
create policy baca on public.unggulan for select using (true);
create policy kelola on public.unggulan for all to authenticated using (public.pengurus_cabang()) with check (public.pengurus_cabang());
grant select on public.unggulan to anon, authenticated;
grant insert, update, delete on public.unggulan to authenticated;
