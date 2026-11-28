import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { checkRateLimitPengguna } from '@/lib/rate-limit'
import { getServerSession } from '@/lib/guard'

const sb = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)

async function getDataContext() {
  const [
    { data: atletStats },
    { data: kontingenList },
    { data: caborList },
    { data: medali },
  ] = await Promise.all([
    sb().from('atlet').select('gender, status_registrasi, kontingen_id, cabor_id, kontingen(nama), cabang_olahraga(nama)'),
    sb().from('kontingen').select('id, nama').order('nama'),
    sb().from('cabang_olahraga').select('id, nama, kode').order('nama'),
    sb().from('klasemen_medali').select('*, kontingen(nama)').order('emas', { ascending: false }).limit(10),
  ])

  const atlet = atletStats ?? []
  const total = atlet.length
  const putra = atlet.filter((a: any) => a.gender === 'L').length
  const putri = atlet.filter((a: any) => a.gender === 'P').length
  const draft = atlet.filter((a: any) => a.status_registrasi === 'Draft').length
  const menunggu = atlet.filter((a: any) => a.status_registrasi?.includes('Menunggu')).length
  const verified = atlet.filter((a: any) => a.status_registrasi === 'Verified').length
  const posted = atlet.filter((a: any) => a.status_registrasi === 'Posted').length
  const ditolak = atlet.filter((a: any) => a.status_registrasi?.includes('Ditolak')).length

  const perKontingen = (kontingenList ?? []).map((k: any) => {
    const atletK = atlet.filter((a: any) => a.kontingen_id === k.id)
    return {
      nama: k.nama,
      total: atletK.length,
      putra: atletK.filter((a: any) => a.gender === 'L').length,
      putri: atletK.filter((a: any) => a.gender === 'P').length,
      verified: atletK.filter((a: any) => a.status_registrasi === 'Verified').length,
      posted: atletK.filter((a: any) => a.status_registrasi === 'Posted').length,
      menunggu: atletK.filter((a: any) => a.status_registrasi?.includes('Menunggu')).length,
      ditolak: atletK.filter((a: any) => a.status_registrasi?.includes('Ditolak')).length,
    }
  }).filter((k: any) => k.total > 0).sort((a: any, b: any) => b.total - a.total)

  const perCabor = (caborList ?? []).map((c: any) => {
    const atletC = atlet.filter((a: any) => a.cabor_id === c.id)
    return {
      nama: c.nama,
      kode: c.kode,
      total: atletC.length,
      putra: atletC.filter((a: any) => a.gender === 'L').length,
      putri: atletC.filter((a: any) => a.gender === 'P').length,
    }
  }).filter((c: any) => c.total > 0).sort((a: any, b: any) => b.total - a.total)

  return {
    ringkasan: { total, putra, putri, draft, menunggu, verified, posted, ditolak },
    perKontingen,
    perCabor: perCabor.slice(0, 30),
    klasemenMedali: (medali ?? []).map((m: any) => ({
      kontingen: m.kontingen?.nama,
      emas: m.emas,
      perak: m.perak,
      perunggu: m.perunggu,
      total: m.total,
    })),
  }
}

// Auto-rotation: Groq key1 → Groq key2 → Cerebras key1 → Cerebras key2
async function callAI(systemPrompt: string, messages: any[]): Promise<string> {
  const providers = [
    { url: 'https://api.groq.com/openai/v1/chat/completions', key: process.env.GROQ_API_KEY, model: 'openai/gpt-oss-120b' },
    { url: 'https://api.groq.com/openai/v1/chat/completions', key: process.env.GROQ_API_KEY_2, model: 'openai/gpt-oss-120b' },
    { url: 'https://api.cerebras.ai/v1/chat/completions', key: process.env.CEREBRAS_API_KEY, model: 'gpt-oss-120b' },
    { url: 'https://api.cerebras.ai/v1/chat/completions', key: process.env.CEREBRAS_API_KEY_2, model: 'gpt-oss-120b' },
  ].filter(p => p.key)

  let lastErr = ''
  for (const p of providers) {
    try {
      const res = await fetch(p.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.model,
          reasoning_effort: 'low',
          max_tokens: 3000,
          temperature: 0.3,
          messages: [{ role: 'system', content: systemPrompt }, ...messages],
        }),
      })
      if (res.status === 429) { lastErr = 'rate limit'; continue }
      if (!res.ok) { const e = await res.json(); lastErr = e?.error?.message ?? 'error'; continue }
      const data = await res.json()
      return data.choices?.[0]?.message?.content ?? 'Maaf, tidak ada jawaban.'
    } catch (e: any) { lastErr = e.message; continue }
  }
  throw new Error(`Semua AI provider gagal: ${lastErr}`)
}

export async function POST(req: NextRequest) {
  const limited = await checkRateLimitPengguna(req, { limit: 20, windowMs: 60_000, key: 'ai-nlq' })
  if (limited) return limited

  const user = await getServerSession()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { question, history } = await req.json()
  if (!question) return NextResponse.json({ error: 'Pertanyaan kosong' }, { status: 400 })

  try {
    const ctx = await getDataContext()

    const systemPrompt = `Kamu adalah SIPA Intelligence — Asisten AI Analitik resmi PORPROV XV Jawa Barat 2026.
Kamu membantu ${user.nama} (${user.role}) menganalisa data atlet dan pertandingan PORPROV XV.

KEMAMPUAN KAMU:
- Jawab pertanyaan tentang data atlet, kontingen, cabor, dan klasemen
- Analisa statistik dan tren
- Berikan rekomendasi berdasarkan data
- Bandingkan performa antar kontingen/cabor
- Prediksi potensi medali berdasarkan jumlah atlet

FORMAT JAWABAN:
- Gunakan Bahasa Indonesia yang jelas dan profesional
- Sertakan angka spesifik dari data
- Gunakan bullet point untuk daftar
- Tambahkan insight/analisa singkat setelah data
- Jika pertanyaan tidak bisa dijawab dari data yang ada, katakan dengan jujur

DATA REAL SISTEM PORPROV XV (diperbarui saat ini):
${JSON.stringify(ctx, null, 2)}

CATATAN PENTING:
- Data ini adalah data real-time dari sistem
- Jawab hanya berdasarkan data yang tersedia
- Jika ditanya tentang hal yang tidak ada di data, arahkan ke fitur sistem yang relevan`

    const messages = [
      ...(history ?? []).slice(-6).map((h: any) => ({ role: h.role, content: h.content })),
      { role: 'user' as const, content: question },
    ]

    const answer = await callAI(systemPrompt, messages)
    return NextResponse.json({ answer, context: ctx.ringkasan })

  } catch (e: any) {
    console.error('AI NLQ error:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}