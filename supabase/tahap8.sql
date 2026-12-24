create table public.unit_info (
  unit_id uuid primary key references public.unit(id) on delete cascade,
  lembaga text, alamat text, ketua text, telepon text, email text,
  aktif boolean not null default true
);
alter table public.unit_info enable row level security;
create policy baca on public.unit_info for select to authenticated using (public.berwenang(unit_id));
create policy kelola on public.unit_info for all to authenticated
  using (exists (select 1 from public.unit u where u.id = unit_id and public.boleh_kelola(u.induk_id, u.tingkat)))
  with check (exists (select 1 from public.unit u where u.id = unit_id and public.boleh_kelola(u.induk_id, u.tingkat)));
grant select, insert, update, delete on public.unit_info to authenticated;
