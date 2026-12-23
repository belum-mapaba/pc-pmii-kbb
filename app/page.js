import Link from 'next/link'
export default function Beranda() {
  return (
    <main>
      <img src="/logo-pmii.png" alt="Logo PMII" width="96" />
      <h1>PMII Connect</h1>
      <p>Pengurus Cabang Pergerakan Mahasiswa Islam Indonesia Kabupaten Bandung Barat</p>
      <Link className="btn utama" href="/masuk">Masuk atau daftar</Link>
    </main>
  )
}
