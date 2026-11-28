// src/lib/klasemen-kita.ts — KHUSUS SERVER.
// Klasemen medali dengan baris Kab. Bandung dihitung dari laporan lapangan yang DISAHKAN.
//
// Tabel klasemen_medali memuat angka resmi 26 kontingen LAIN (sinkron situs KONI Jabar);
// baris Kab. Bandung sengaja tidak pernah ditulis (lihat konijabar-sinkron.ts & lapor.ts
// timpaKlasemen) sehingga tetap 0. War Room/Dashboard/Mode Layar menimpanya di peramban.
// Penolong ini melakukan hal yang sama di server, untuk pembaca lain (AI, halaman publik,
// ringkasan atlet) yang dulu membaca tabel apa adanya dan melihat Kab. Bandung = 0.

import { rekapMedali, type Rekap } from './lapor'
import { ambilSemua } from './lapor-sesi'

/** Kontingen yang medalinya dihitung dari laporan lapangan (Kab. Bandung). */
export const KONTINGEN_LAPORAN = 4

export interface BarisKlasemenDb {
  kontingen_id?: number | null
  kontingen?: { id?: number | null } | null
  emas: number; perak: number; perunggu: number; total: number
}

/** Rekap medali Kab. Bandung dari laporan disahkan; null bila bukan Kab. Bandung, belum ada laporan, atau gagal dibaca. */
export async function rekapLaporanKita(db: any, kontingenId: number = KONTINGEN_LAPORAN): Promise<Rekap | null> {
  if (Number(kontingenId) !== KONTINGEN_LAPORAN) return null
  try {
    const sah = await ambilSemua<{ hasil: string; status: string }>((dari, sampai) => db.from('laporan_hasil')
      .select('id,hasil,status')
      .eq('kontingen_id', KONTINGEN_LAPORAN).eq('status', 'disahkan')
      .order('id', { ascending: true }).range(dari, sampai))
    const r = rekapMedali(sah)
    return r.laga > 0 ? r : null
  } catch {
    return null
  }
}

/** Timpa baris Kab. Bandung dengan rekap laporan disahkan, lalu urutkan ulang (emas → perak → perunggu). */
export async function klasemenDenganLaporanKita<T extends BarisKlasemenDb>(db: any, baris: T[]): Promise<T[]> {
  const r = await rekapLaporanKita(db)
  if (!r) return baris
  return baris
    .map(b => (Number(b.kontingen_id ?? b.kontingen?.id) === KONTINGEN_LAPORAN
      ? { ...b, emas: r.emas, perak: r.perak, perunggu: r.perunggu, total: r.total }
      : b))
    .sort((a, b) => b.emas - a.emas || b.perak - a.perak || b.perunggu - a.perunggu)
}
