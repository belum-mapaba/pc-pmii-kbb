create table public.pesan (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (length(nama) <= 100),
  email text not null check (length(email) <= 150),
  telepon text check (length(telepon) <= 30),
  subjek text check (length(subjek) <= 150),
  pesan text not null check (length(pesan) <= 2000),
  dibuat timestamptz not null default now()
);
alter table public.pesan enable row level security;
create policy kirim on public.pesan for insert to anon, authenticated with check (true);
create policy baca on public.pesan for select to authenticated using (public.pengurus_cabang());
create policy hapus on public.pesan for delete to authenticated using (public.pengurus_cabang());
grant insert on public.pesan to anon, authenticated;
grant select, delete on public.pesan to authenticated;
