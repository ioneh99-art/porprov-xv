// src/components/MaintenancePublik.tsx
// Halaman pemeliharaan untuk area publik. Overlay layar penuh (menutup juga
// tombol AI mengambang dari root layout). Murni tampilan, tanpa panggilan data.

import { MAINTENANCE_TEKS } from '@/lib/saklar-maintenance'

export default function MaintenancePublik() {
  return (
    <div className="maint-root">
      <style dangerouslySetInnerHTML={{ __html: `
        .maint-root{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;
          padding:24px;overflow:hidden;color:#e8eef9;
          font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
          background:#0a1430;}
        /* Lapisan gradien yang bergerak perlahan */
        .maint-root::before{content:'';position:absolute;inset:-20%;z-index:0;
          background:
            radial-gradient(42% 42% at 18% 22%, rgba(56,110,220,.38), transparent 70%),
            radial-gradient(45% 45% at 82% 18%, rgba(233,179,54,.20), transparent 70%),
            radial-gradient(55% 55% at 72% 88%, rgba(43,86,170,.40), transparent 72%),
            radial-gradient(40% 40% at 25% 85%, rgba(120,70,200,.22), transparent 70%);
          filter:blur(8px);animation:maintDrift 18s ease-in-out infinite alternate;}
        /* Butiran titik halus di atas gradien */
        .maint-root::after{content:'';position:absolute;inset:0;z-index:0;opacity:.5;
          background-image:radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px);
          background-size:26px 26px;mask-image:radial-gradient(60% 60% at 50% 45%, #000 40%, transparent 100%);}
        @keyframes maintDrift{
          0%{transform:translate3d(0,0,0) scale(1)}
          50%{transform:translate3d(2%,-1.5%,0) scale(1.05)}
          100%{transform:translate3d(-2%,1.5%,0) scale(1.08)}
        }
        .maint-card{position:relative;z-index:1;max-width:560px;width:100%;text-align:center;
          background:rgba(13,24,54,.55);border:1px solid rgba(255,255,255,.10);border-radius:24px;
          padding:48px 36px;backdrop-filter:blur(14px);
          box-shadow:0 30px 80px -20px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.06);}
        .maint-badge{display:inline-flex;align-items:center;gap:8px;margin-bottom:26px;
          padding:7px 16px;border-radius:999px;font-size:12px;letter-spacing:.14em;font-weight:600;
          text-transform:uppercase;color:#ffd675;background:rgba(233,179,54,.12);
          border:1px solid rgba(233,179,54,.30);}
        .maint-badge i{width:7px;height:7px;border-radius:999px;background:#ffd675;
          box-shadow:0 0 0 0 rgba(255,214,117,.6);animation:maintPulse 1.8s ease-out infinite;}
        @keyframes maintPulse{0%{box-shadow:0 0 0 0 rgba(255,214,117,.55)}100%{box-shadow:0 0 0 12px rgba(255,214,117,0)}}
        .maint-gear{width:96px;height:96px;margin:0 auto 26px;display:block;color:#aec6ff;
          filter:drop-shadow(0 6px 18px rgba(80,130,240,.35));}
        .maint-gear .g1{transform-origin:50px 50px;animation:maintSpin 9s linear infinite;}
        .maint-gear .g2{transform-origin:50px 50px;animation:maintSpin 9s linear infinite reverse;}
        @keyframes maintSpin{to{transform:rotate(360deg)}}
        .maint-title{font-size:28px;line-height:1.2;font-weight:700;margin:0 0 14px;color:#f3f7ff;}
        .maint-msg{font-size:15.5px;line-height:1.7;color:#b9c6e4;margin:0 auto 10px;max-width:440px;}
        .maint-note{font-size:13px;color:#8597bd;margin-top:18px;}
        .maint-brand{position:relative;z-index:1;position:fixed;bottom:22px;left:0;right:0;text-align:center;
          font-size:12px;letter-spacing:.08em;color:#6f80a8;}
        @media (max-width:480px){.maint-card{padding:38px 22px;border-radius:20px}.maint-title{font-size:23px}}
      ` }} />

      <div className="maint-card">
        <span className="maint-badge"><i />Pemeliharaan</span>

        <svg className="maint-gear" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <g className="g1">
            <path d="M50 14l4.6 2.1 3.8-3.4 3.1 4.3 5-1.3 1.2 5 5.1.5-.8 5.1 4.6 2.3-2.6 4.4 3.6 3.6-4.1 3.1 2 4.7-4.9 1.5.4 5.1-5.1-.4-1.2 5-4.6-2.3-2.7 4.4-3.7-3.5-3.9 3.3-2.3-4.6-5 1-.1-5.1-5-1.4 2.1-4.7-4-3.2 3.9-3.3-2.5-4.5 4.8-1.8-.6-5.1 5.1-.2.9-5.1 4.9 1.5 2.9-4.2z"
              stroke="currentColor" strokeWidth="2" strokeLinejoin="round" opacity=".55"/>
          </g>
          <circle className="g2" cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="3.5"/>
          <circle cx="50" cy="50" r="5.5" fill="currentColor"/>
        </svg>

        <h1 className="maint-title">{MAINTENANCE_TEKS.judul}</h1>
        <p className="maint-msg">{MAINTENANCE_TEKS.pesan}</p>
        <p className="maint-note">{MAINTENANCE_TEKS.catatan}</p>
      </div>

      <div className="maint-brand">PORPROV XV — JAWA BARAT 2026</div>
    </div>
  )
}
