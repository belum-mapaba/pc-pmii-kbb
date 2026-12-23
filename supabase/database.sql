create table public.unit (
  id uuid primary key default gen_random_uuid(),
  tingkat text not null check (tingkat in ('PB','PKC','PC','PK','PR')),
  nama text not null,
  induk_id uuid references public.unit(id)
);
create table public.profil (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  nama text,
  no_hp text,
  peran text not null default 'kader' check (peran in ('superadmin','pb','pkc','pc','pk','pr','kader')),
  status text not null default 'baru' check (status in ('baru','menunggu','disetujui','ditolak')),
  unit_id uuid references public.unit(id)
);

create function public.buat_profil() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profil (id, email, nama) values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger akun_baru after insert on auth.users for each row execute function public.buat_profil();

-- apakah admin yang login berwenang atas unit ini (unitnya sendiri atau di bawahnya)
create function public.berwenang(target uuid) returns boolean language sql stable security definer set search_path = public as $$
  with recursive atas as (
    select id, induk_id from unit where id = target
    union all
    select u.id, u.induk_id from unit u join atas a on u.id = a.induk_id
  )
  select exists (
    select 1 from profil s where s.id = auth.uid() and s.status = 'disetujui' and s.peran <> 'kader'
    and (s.peran = 'superadmin' or s.unit_id in (select id from atas))
  )
$$;

create function public.ajukan(p_nama text, p_hp text, p_unit uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from unit where id = p_unit and tingkat in ('PK','PR')) then
    raise exception 'Pilih komisariat atau rayon';
  end if;
  if exists (select 1 from unit where induk_id = p_unit and tingkat = 'PR') then
    raise exception 'Pilih rayon Anda';
  end if;
  update profil set nama = p_nama, no_hp = p_hp, unit_id = p_unit, status = 'menunggu'
  where id = auth.uid() and status in ('baru','ditolak');
end $$;

create function public.putuskan(p_id uuid, p_setuju boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  update profil set status = case when p_setuju then 'disetujui' else 'ditolak' end
  where id = p_id and status = 'menunggu' and berwenang(unit_id);
  if not found then raise exception 'Tidak berwenang atau sudah diproses'; end if;
end $$;

-- pengaman: tanpa izin di bawah ini, data tidak bisa dibaca atau diubah
alter table public.unit enable row level security;
alter table public.profil enable row level security;
create policy baca_unit on public.unit for select using (true);
create policy baca_profil on public.profil for select using (id = auth.uid() or public.berwenang(unit_id));
grant select on public.unit to anon, authenticated;
grant select on public.profil to authenticated;

-- struktur awal (Komisariat Contoh boleh diganti nanti)
do $$
declare pb uuid; pkc uuid; pc uuid;
begin
  insert into unit (tingkat, nama) values ('PB','PB PMII') returning id into pb;
  insert into unit (tingkat, nama, induk_id) values ('PKC','PKC PMII Jawa Barat', pb) returning id into pkc;
  insert into unit (tingkat, nama, induk_id) values ('PC','PC PMII Kabupaten Bandung Barat', pkc) returning id into pc;
  insert into unit (tingkat, nama, induk_id) values ('PK','Komisariat Contoh', pc);
end $$;
