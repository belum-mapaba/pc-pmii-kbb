'use client'
import { createPortal } from 'react-dom'
import { Pencil, Trash2, X } from 'lucide-react'

export const input = 'w-full rounded-xl border border-white/10 bg-[#0f172a] px-3 py-2 text-sm text-white'
export const utama = 'rounded-xl bg-[#f59e0b] px-4 py-2 text-sm font-semibold text-[#0f172a]'
export const biasa = 'rounded-xl border border-white/20 px-4 py-2 text-sm'

export default function Modal({ judul, tutup, children }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={tutup}>
      <div role="dialog" aria-label={judul} className="terang max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#1e293b] p-5 text-white shadow-2xl animate-in fade-in zoom-in-95" onClick={e => e.stopPropagation()}>
        <div className="mb-4 flex justify-between"><h2 className="font-bold">{judul}</h2><button aria-label="Tutup" onClick={tutup}><X className="h-4 w-4" /></button></div>
        {children}
      </div>
    </div>, document.body)
}

export function Tabel({ kepala, children }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#1e293b]/50">
      <table className="w-full text-left text-sm [&_td]:p-4 [&_th]:p-4 [&_tbody_tr]:border-t [&_tbody_tr]:border-white/5 [&_tbody_tr:hover]:bg-white/5">
        <thead className="bg-white/5 text-white/60"><tr>{kepala.map(k => <th key={k}>{k}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export function Bar({ children }) {
  return <div className="flex flex-wrap justify-end gap-2 print:hidden">{children}</div>
}

export function Hapus({ apa, tutup, ya }) {
  return (
    <Modal judul="Hapus data" tutup={tutup}>
      <p className="mb-4 text-sm">Yakin ingin menghapus <b className="text-[#f59e0b]">{apa}</b>? Tidak bisa dibatalkan.</p>
      <div className="flex justify-end gap-2"><button className={biasa} onClick={tutup}>Batal</button><button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold" onClick={ya}>Hapus</button></div>
    </Modal>
  )
}

export function Aksi({ ubah, hapus }) {
  return <>
    <button aria-label="Ubah" className="p-2" onClick={ubah}><Pencil className="h-4 w-4" /></button>
    <button aria-label="Hapus" className="p-2 text-red-400" onClick={hapus}><Trash2 className="h-4 w-4" /></button>
  </>
}
