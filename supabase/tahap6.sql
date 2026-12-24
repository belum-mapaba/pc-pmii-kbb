alter table public.tulisan add column gambar text;
create table public.struktur (
  id uuid primary key default gen_random_uuid(),
  nama text not null, jabatan text not null, bidang text, foto_url text,
  periode_mulai date, periode_selesai date, urutan int not null default 1
);
create function public.pengurus_cabang() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profil where id = auth.uid() and status = 'disetujui' and peran in ('superadmin','pc'))
$$;
alter table public.struktur enable row level security;
create policy baca on public.struktur for select using (true);
create policy kelola on public.struktur for all to authenticated using (public.pengurus_cabang()) with check (public.pengurus_cabang());
grant select on public.struktur to anon, authenticated;
grant insert, update, delete on public.struktur to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gambar', 'gambar', true, 2097152, array['image/jpeg','image/png','image/webp']);
create policy unggah_gambar on storage.objects for insert to authenticated
  with check (bucket_id = 'gambar' and (storage.foldername(name))[1] = auth.uid()::text and public.aktif());
