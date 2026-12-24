create table public.kelas (
  id uuid primary key default gen_random_uuid(),
  judul text not null, deskripsi text, tanggal date, lokasi text,
  unit_id uuid references public.unit(id)
);
create table public.peserta (
  kelas_id uuid references public.kelas(id) on delete cascade,
  user_id uuid default auth.uid() references public.profil(id) on delete cascade,
  nama text,
  primary key (kelas_id, user_id)
);
create table public.sertifikat (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profil(id) on delete cascade,
  judul text not null, nomor text, tanggal date not null,
  nama text, unit_id uuid references public.unit(id)
);
create function public.isi_kelas() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then select unit_id into new.unit_id from profil where id = auth.uid();
  else new.unit_id := old.unit_id; end if;
  return new;
end $$;
create trigger isi_kelas before insert or update on public.kelas for each row execute function public.isi_kelas();
create function public.isi_nama() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'peserta' then select nama into new.nama from profil where id = new.user_id;
  else select nama, unit_id into new.nama, new.unit_id from profil where id = new.user_id; end if;
  return new;
end $$;
create trigger isi_peserta before insert on public.peserta for each row execute function public.isi_nama();
create trigger isi_sertifikat before insert or update on public.sertifikat for each row execute function public.isi_nama();

alter table public.kelas enable row level security;
alter table public.peserta enable row level security;
alter table public.sertifikat enable row level security;
create policy baca on public.kelas for select to authenticated using (public.aktif());
create policy kelola on public.kelas for all to authenticated using (public.berwenang(unit_id)) with check (public.berwenang(unit_id));
create policy baca on public.peserta for select to authenticated using (user_id = auth.uid() or exists (select 1 from public.kelas k where k.id = kelas_id and public.berwenang(k.unit_id)));
create policy gabung on public.peserta for insert to authenticated with check (user_id = auth.uid() and public.aktif());
create policy batal on public.peserta for delete to authenticated using (user_id = auth.uid());
create policy baca on public.sertifikat for select to authenticated using (user_id = auth.uid() or public.berwenang(unit_id));
create policy kelola on public.sertifikat for all to authenticated using (public.berwenang(unit_id)) with check (public.berwenang(unit_id));
grant select, insert, update, delete on public.kelas, public.sertifikat to authenticated;
grant select, insert, delete on public.peserta to authenticated;
