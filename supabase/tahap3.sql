create table public.tulisan (
  id uuid primary key default gen_random_uuid(),
  jenis text not null check (jenis in ('berita','event','opini')),
  judul text not null,
  isi text not null,
  tanggal date,
  lokasi text,
  status text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  penulis_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  penulis_nama text,
  unit_id uuid references public.unit(id),
  dibuat timestamptz not null default now()
);
create function public.penyetuju(p_unit uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profil where id = auth.uid() and status = 'disetujui' and peran in ('superadmin','pb','pkc','pc'))
  and berwenang(p_unit)
$$;
create function public.aktif() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profil where id = auth.uid() and status = 'disetujui')
$$;
create function public.isi_tulisan() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.penulis_id := auth.uid();
    select nama, unit_id into new.penulis_nama, new.unit_id from profil where id = auth.uid();
  else
    new.penulis_id := old.penulis_id; new.penulis_nama := old.penulis_nama; new.unit_id := old.unit_id;
  end if;
  -- selain penyetuju, setiap tulisan baru atau hasil ubahan harus diperiksa lagi
  if not penyetuju(new.unit_id) then new.status := 'menunggu'; end if;
  return new;
end $$;
create trigger isi_tulisan before insert or update on public.tulisan for each row execute function public.isi_tulisan();

alter table public.tulisan enable row level security;
create policy baca on public.tulisan for select using (status = 'disetujui' or penulis_id = auth.uid() or public.penyetuju(unit_id));
create policy tulis on public.tulisan for insert to authenticated with check (public.aktif());
create policy ubah on public.tulisan for update to authenticated using (public.aktif() and (penulis_id = auth.uid() or public.penyetuju(unit_id)));
create policy hapus on public.tulisan for delete to authenticated using (public.aktif() and (penulis_id = auth.uid() or public.penyetuju(unit_id)));
grant select on public.tulisan to anon, authenticated;
grant insert, update, delete on public.tulisan to authenticated;
