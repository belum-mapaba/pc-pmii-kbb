'use client'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Tabel } from '@/components/Modal'

const WARNA = ['#1e3a8a', '#f59e0b', '#60a5fa', '#cbd5e1']
const kartu = 'rounded-3xl border border-slate-200 bg-white p-5'

export default function Grafik({ unit, akun, di }) {
  const baris = unit.filter(u => u.tingkat === 'PK' && di(u.id)).map(k => {
    const rayon = unit.filter(u => u.induk_id === k.id)
    const ids = [k.id, ...rayon.map(r => r.id)]
    return { nama: k.nama, rayon: rayon.length, kader: akun.filter(a => a.peran === 'kader' && a.status === 'disetujui' && ids.includes(a.unit_id)).length }
  })
  const status = ['disetujui', 'menunggu', 'baru', 'ditolak'].map(n => ({ name: n, value: akun.filter(a => a.status === n).length }))

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={`${kartu} lg:col-span-2`}>
          <p className="mb-3 font-semibold">Kader per Komisariat</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={baris}><XAxis dataKey="nama" fontSize={11} /><YAxis allowDecimals={false} fontSize={11} width={28} /><Tooltip /><Bar dataKey="kader" fill="#1e3a8a" radius={[8, 8, 0, 0]} maxBarSize={48} /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className={kartu}>
          <p className="mb-3 font-semibold">Status Akun</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart><Pie data={status} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={3}>{status.map((s, i) => <Cell key={s.name} fill={WARNA[i]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 text-xs">{status.map((s, i) => <span key={s.name} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: WARNA[i] }} />{s.name}: {s.value}</span>)}</div>
        </div>
      </div>
      <Tabel kepala={['No', 'Komisariat', 'Rayon', 'Kader']}>
        {baris.map((b, i) => <tr key={b.nama}><td>{i + 1}</td><td className="font-semibold">{b.nama}</td><td>{b.rayon}</td><td>{b.kader}</td></tr>)}
      </Tabel>
    </>
  )
}
