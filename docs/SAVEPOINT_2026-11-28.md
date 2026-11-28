# SAVEPOINT 28 November 2026 — porprov (KONI Kab. Bandung)

Titik simpan untuk memulai sesi chat baru. Bacalah ini dulu, lalu ingatan
(`~/.claude/projects/-Users-bidang5-Documents-VScode-porprov/memory/MEMORY.md`).
Semua angka di bawah DICEK LANGSUNG ke database pada 28 Nov 2026.

## 1. Posisi umum

- PORPROV XV Jawa Barat 2026 **SUDAH SELESAI** (penutupan 20 Nov 2026).
- Aplikasi: Next.js 14 + Supabase `dkuonssfhkoqsdfpetsp`. Push ke `main`
  → tayang di 3 proyek Vercel (kab-bandung, porprov-xv, dayung-jabar).
  Domain resmi Kab. Bandung: www.konikab-bdg.com.
- Commit terakhir di `main`: `436768f` (21 Nov, Laporan Akhir versi KONI Jabar).
- Kab. Bandung = `kontingen_id = 4`.

## 2. Hasil akhir Kab. Bandung (data kita, sudah disahkan)

| Hal | Angka |
|---|---|
| Medali | **65 emas · 69 perak · 98 perunggu**, peringkat 6 |
| Target KONI | 54 emas → terlampaui (jejak target 135 → 94 → 74 → 54) |
| Laporan hasil disahkan | 884 baris (`laporan_hasil`, status `disahkan`) |
| Emas disahkan | 65 (cocok situs resmi) |
| Atlet Verified/Posted | 1.155; 925 atlet resmi di situs semua tertaut |
| Rekonsiliasi vs situs panitia | 232/232 medali cocok |
| Proyeksi PPT KONI | 74 baris permanen di `proyeksi_medali` (bukan data uji, jangan dihapus) |

## 3. Pekerjaan terakhir (urut waktu)

1. **Okt 2026 — fitur Lapor Hasil Lapangan** (PIC lapor dari HP → KONIDA
   sahkan → War Room / Mode Layar). Catatan lapangan 3 jenis, Laporan Cabor
   (cetak/Word), grafik proyeksi vs realisasi, Mode Layar videotron 4 halaman
   (perolehan · grafik emas · medali per tanggal · klasemen & jadwal).
   Peta War Room, Strategic Actions, dan menu Premium Report **sengaja
   dimatikan** lewat `src/lib/saklar-menu.ts` — jangan dinyalakan tanpa perintah Bos.
2. **Simulasi** dengan kode SIM — **sudah bersih** (0 laporan/catatan/kode SIM per 28 Nov).
3. **20–21 Nov — arsip situs panitia** → tabel `porprov15_*`
   (27 kontingen, 1.154 nomor, 7.607 laga, 13.325 atlet). Arsip mentah di
   `data/arsip-konijabar/` (gitignored) + Google Drive.
4. **21 Nov — Rapor Kontingen** (6 tab: rapor, peta kekuatan, bibit atlet,
   persaingan, jadwal & venue). KONI Jabar: `/dashboard/rapor-kontingen`.
   Kab. Bandung: `/konida/rapor-kontingen/kabbandung` (bersaklar, **DIBUKA**).
5. **21 Nov — Laporan Akhir PORPROV XV** (rekap total, format Word, DRAF):
   - Versi Kab. Bandung: `~/Downloads/Laporan_Akhir_PORPROV_XV_KabBandung_DRAF.docx`
     (target 54 vs 65, PPT 74 → 32 emas/19 perak/10 perunggu/8 tanpa/5 tak terlacak,
     kelebihan 8 & kekurangan 8 strategi, Strategy Brief 7 pilar, 503/925 atlet
     tanpa medali, 59/119 peraih emas ≤20 th, rekor tanding 346–328–3).
   - Versi KONI Jabar (netral): `~/Downloads/Laporan_Akhir_PORPROV_XV_KONIJabar_DRAF.docx`.
   - Pembuatnya: `scripts/laporan-akhir/` (lihat README di sana untuk membuat ulang).
6. **28 Nov — dicek**: sub-folder `.claude/worktrees/` (lihat §5).

## 4. Yang masih menunggu keputusan Bos

- [ ] **Koreksi kedua draf Laporan Akhir** (belum dikoreksi Bos).
- [ ] 31 nama "hanya di data kita" di 7 medali beregu — Bos: "biarkan dulu".
- [ ] 230 atlet Verified yang tidak muncul di situs resmi — belum diubah;
      berkas pilah `~/Downloads/Pilah_Atlet_Tidak_Tercatat_PORPROV_KabBandung_21Nov2026.xlsx`.
- [ ] Garis proyeksi KONI di grafik Mode Layar: tampil atau disembunyikan.
- [ ] Temuan data ke KONI (laporan resmi 12 Okt): 17 atlet hilang, 9 target emas
      tak terdaftar — menunggu jawaban KONI.
- [ ] Pembersihan sub-folder worktree (§5).

## 5. Sub-folder `.claude/worktrees/` (dicek 28 Nov)

Salinan kerja sementara dari sesi-sesi Claude lama. **Semua hasil kerjanya sudah
masuk `main`**; tidak ada yang tayang dari sini. Total ±2,9 GB. Belum ada yang dihapus.

| Folder | Sisa belum disimpan | Saran |
|---|---|---|
| magical-antonelli-a9067e | – | aman dihapus |
| blissful-sinoussi-778726 | – | aman dihapus |
| vigorous-montalcini-bd2e9e | – | aman dihapus |
| jadwal-21okt | hanya node_modules | aman dihapus |
| amazing-tereshkova-6e13d0 | `scripts/atur-sandi-akun.ts` (atur ulang sandi admin, belum ada di main) | pindahkan skrip ke main dulu, lalu hapus |
| trusting-pascal-b13aaf | 9 berkas: ganti model AI chatbot/SIPA Llama → GPT-OSS (Sep, tak pernah disimpan) | Bos putuskan: buang/simpan |

## 6. Aturan tetap (jangan dilanggar)

- Terangkan dulu dengan bahasa manusia (karena → maka → mekanisme) sebelum mengerjakan.
  Bos = komandan pengambil keputusan; jangan pernah sebut "kurir".
- Isian database yang saya tulis berlabel **"Superadministrator"**, bukan "Claude".
- NIK tidak pernah dicetak/disimpan di tabel baru; di laporan cukup 4 digit terakhir.
  Jangan isi kolom pribadi yang terbaca kunci publik (`atlet.no_bpjs_*`, dll.).
- Jangan hapus data produksi tanpa izin tegas; selalu buat cadangan di `backups/`.
- Uji di localhost dengan sesi sintetis `uji-otomatis`; jangan pakai sandi akun asli,
  jangan cetak nilai cookie sesi.
- `klasemen_medali` diisi lewat War Room, bukan ditulis langsung.
- Kode PIC `lapor_akses` id 4 "Iwan" (Angkat Besi) milik Bos — jangan disentuh.
- Bos menguji lewat alamat cloud → perbaikan di-commit & push ke `main`, lalu cek
  tayang via `gh api repos/ioneh99-art/porprov-xv/deployments`.
- Cek fakta dari data/kode langsung, bukan dari ingatan saja (ingatan bisa usang).
