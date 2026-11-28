// src/app/api/publik/klasemen/route.ts
// Klasemen medali publik (tanpa login): 26 kontingen lain dari tabel klasemen_medali,
// Kab. Bandung dari laporan lapangan yang DISAHKAN (barisnya di tabel selalu 0).
// Hanya angka medali per kontingen yang dikirim — tidak ada data atlet atau laporan.

import { NextResponse } from 'next/server'
import { dbLapor } from '@/lib/lapor-sesi'
import { klasemenDenganLaporanKita } from '@/lib/klasemen-kita'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const db = dbLapor()
  const { data, error } = await db.from('klasemen_medali')
    .select('kontingen_id, emas, perak, perunggu, total, kontingen(nama)')
    .order('emas', { ascending: false })
    .order('perak', { ascending: false })
    .order('perunggu', { ascending: false })
  if (error) return NextResponse.json({ error: 'Klasemen belum bisa dimuat.' }, { status: 500 })
  const baris = await klasemenDenganLaporanKita(db, (data ?? []) as any[])
  return NextResponse.json(
    { baris: baris.map((b: any) => ({ kontingen_id: b.kontingen_id, kontingen: { nama: b.kontingen?.nama ?? null }, emas: b.emas, perak: b.perak, perunggu: b.perunggu, total: b.total })) },
    { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } },
  )
}
