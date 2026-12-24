import { supabase } from '@/lib/supabase'

// bentuk data mengikuti yang dipakai komponen beranda lama
export async function daftar(jenis, jumlah) {
  const { data } = await supabase.from('tulisan').select('*').eq('jenis', jenis).eq('status', 'disetujui')
    .order('dibuat', { ascending: false }).limit(jumlah)
  return Response.json({ data: (data || []).map(t => ({
    ...t, slug: t.id, kategori: t.kategori || (jenis === 'opini' ? 'organisasi' : 'kegiatan'), view_count: 0, cover_image: t.gambar,
    published_at: t.dibuat, created_at: t.dibuat, penulis: { name: t.penulis_nama },
    kader: { nama_lengkap: t.penulis_nama || 'Kader', foto_url: null, pr: { nama_rayon: '' } },
    deskripsi: t.isi, tanggal_mulai: t.tanggal || t.dibuat, tanggal_selesai: t.tanggal || t.dibuat,
    lokasi: t.lokasi || '-', max_peserta: null, is_registration_open: false,
  })) })
}
