// src/app/publik/layout.tsx
// Gerbang mode pemeliharaan untuk SELURUH halaman publik (tanpa login).
// Semua konten publik berada di bawah folder ini — beranda / (rewrite ke
// /publik/kabbandung) dan /bpjs (rewrite ke /publik/bpjs) termasuk — jadi satu
// gerbang di sini menutup semuanya. Area KONIDA/superadmin tidak lewat sini.
import { MAINTENANCE_PUBLIK } from '@/lib/saklar-maintenance'
import MaintenancePublik from '@/components/MaintenancePublik'

export default function PublikLayout({ children }: { children: React.ReactNode }) {
  if (MAINTENANCE_PUBLIK) return <MaintenancePublik />
  return <>{children}</>
}
