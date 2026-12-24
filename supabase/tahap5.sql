create function public.ubah_profil(p_nama text, p_hp text) returns void language sql security definer set search_path = public as $$
  update profil set nama = p_nama, no_hp = p_hp where id = auth.uid()
$$;
