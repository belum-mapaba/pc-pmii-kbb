create function public.boleh_kelola(p_induk uuid, p_tingkat text) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profil where id = auth.uid() and status = 'disetujui' and peran in ('superadmin','pb','pkc','pc','pk'))
  and berwenang(p_induk)
  and coalesce((select case tingkat when 'PB' then 'PKC' when 'PKC' then 'PC' when 'PC' then 'PK' when 'PK' then 'PR' end
                from unit where id = p_induk), 'PB') = p_tingkat
$$;
create policy tambah_unit on public.unit for insert to authenticated with check (public.boleh_kelola(induk_id, tingkat));
create policy ubah_unit on public.unit for update to authenticated using (public.boleh_kelola(induk_id, tingkat)) with check (public.boleh_kelola(induk_id, tingkat));
create policy hapus_unit on public.unit for delete to authenticated using (public.boleh_kelola(induk_id, tingkat));
grant insert, update, delete on public.unit to authenticated;

create function public.atur_akun(p_id uuid, p_peran text, p_status text, p_unit uuid) returns void language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if not exists (select 1 from profil where id = auth.uid() and peran = 'superadmin' and status = 'disetujui') then
    raise exception 'Hanya Superadmin';
  end if;
  if p_id = auth.uid() then raise exception 'Akun sendiri tidak bisa diubah di sini'; end if;
  select tingkat into t from unit where id = p_unit;
  if p_peran in ('pb','pkc','pc','pk','pr') and upper(p_peran) is distinct from t then
    raise exception 'Unit tidak sesuai dengan peran';
  end if;
  if p_peran = 'kader' and p_status = 'disetujui' and coalesce(t, '') not in ('PK','PR') then
    raise exception 'Kader harus punya komisariat atau rayon';
  end if;
  update profil set peran = p_peran, status = p_status, unit_id = p_unit where id = p_id;
end $$;
