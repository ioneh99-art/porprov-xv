// src/lib/saklar-maintenance.ts
// Saklar mode pemeliharaan untuk SELURUH halaman publik (tanpa login).
//
// Saat MAINTENANCE_PUBLIK = true, setiap halaman di bawah /publik (termasuk
// beranda / yang di-rewrite ke /publik/kabbandung, serta /bpjs) menampilkan
// halaman pemeliharaan. Login, dashboard, dan seluruh area KONIDA/superadmin
// TIDAK terpengaruh — tim tetap bisa masuk seperti biasa.
//
// Cara mematikan kembali: ubah ke false lalu deploy. Tidak ada data atau fitur
// yang disentuh; ini hanya menutup/membuka jalan masuk halaman publik.
export const MAINTENANCE_PUBLIK = true
