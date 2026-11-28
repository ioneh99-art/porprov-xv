// src/components/MaintenancePublik.tsx
// Halaman pemeliharaan untuk area publik. Overlay layar penuh (menutup juga
// tombol AI mengambang dari root layout). Tampilan minimalis: ikon under
// construction statis + tulisan "SYSTEM MAINTENANCE". Tanpa animasi.

export default function MaintenancePublik() {
  return (
    <div className="maint-root">
      <style dangerouslySetInnerHTML={{ __html: `
        .maint-root{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;
          align-items:center;justify-content:center;gap:34px;padding:24px;overflow:hidden;color:#e8eef9;
          font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#0a1430;}
        /* Latar gradien diam (tanpa animasi) */
        .maint-root::before{content:'';position:absolute;inset:-10%;z-index:0;
          background:
            radial-gradient(42% 42% at 18% 20%, rgba(56,110,220,.34), transparent 70%),
            radial-gradient(45% 45% at 84% 16%, rgba(233,179,54,.16), transparent 70%),
            radial-gradient(55% 55% at 74% 90%, rgba(43,86,170,.38), transparent 72%);}
        .maint-ic{position:relative;z-index:1;width:132px;height:132px;display:block;}
        .maint-ttl{position:relative;z-index:1;margin:0;font-size:30px;font-weight:700;
          letter-spacing:.22em;text-transform:uppercase;color:#f3f7ff;text-align:center;}
        @media (max-width:480px){.maint-ic{width:104px;height:104px}.maint-ttl{font-size:21px;letter-spacing:.16em}}
      ` }} />

      {/* Ikon under construction (barikade bergaris) — statis */}
      <svg className="maint-ic" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="maintBoard"><rect x="16" y="44" width="88" height="22" rx="4"/></clipPath>
        </defs>
        {/* kaki silang */}
        <path d="M30 64 L20 102 M30 64 L40 102 M90 64 L80 102 M90 64 L100 102"
          stroke="#aec6ff" strokeWidth="5" strokeLinecap="round"/>
        {/* papan */}
        <rect x="16" y="44" width="88" height="22" rx="4" fill="#0f1d44" stroke="#aec6ff" strokeWidth="4"/>
        {/* garis bahaya diagonal */}
        <g clipPath="url(#maintBoard)">
          <g stroke="#e9b336" strokeWidth="9">
            <line x1="8" y1="70" x2="40" y2="38"/>
            <line x1="28" y1="70" x2="60" y2="38"/>
            <line x1="48" y1="70" x2="80" y2="38"/>
            <line x1="68" y1="70" x2="100" y2="38"/>
            <line x1="88" y1="70" x2="120" y2="38"/>
          </g>
        </g>
        <rect x="16" y="44" width="88" height="22" rx="4" fill="none" stroke="#aec6ff" strokeWidth="4"/>
      </svg>

      <h1 className="maint-ttl">System Maintenance</h1>
    </div>
  )
}
