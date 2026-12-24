alter table public.tulisan add column kategori text;
create function public.jumlah_kader() returns bigint language sql stable security definer set search_path = public as $$
  select count(*) from profil where peran = 'kader' and status = 'disetujui'
$$;
