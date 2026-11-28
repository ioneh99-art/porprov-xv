// src/components/MaintenancePublik.tsx
// Halaman pemeliharaan untuk area publik. Overlay layar penuh (menutup juga
// tombol AI mengambang dari root layout). Tampilan polos, sama dengan
// peringatan sebelumnya (keputusan Bos 28 Nov): latar hitam, satu kalimat
// putih di tengah, kode rujukan kecil di bawah. Tanpa animasi, tanpa ikon.

/** Kode rujukan kecil di bawah, berbentuk "sin1::xxxxx-<waktu>-<hex>". */
function kodeRujukan(): string {
  const acak = (n: number, abjad: string) =>
    Array.from({ length: n }, () => abjad[Math.floor(Math.random() * abjad.length)]).join('')
  return `sin1::${acak(5, 'abcdefghijklmnopqrstuvwxyz0123456789')}-${Date.now()}-${acak(12, '0123456789abcdef')}`
}

export default function MaintenancePublik() {
  return (
    <div className="maint-root">
      <style dangerouslySetInnerHTML={{ __html: `
        .maint-root{position:fixed;inset:0;z-index:99999;background:#000;color:#fff;
          display:flex;align-items:center;justify-content:center;padding:24px;
          font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;}
        .maint-ttl{margin:0;max-width:270px;text-align:center;font-size:24px;font-weight:400;line-height:1.6;}
        .maint-kode{position:absolute;left:0;right:0;bottom:24px;text-align:center;padding:0 16px;
          font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;color:#8f8f8f;
          word-break:break-all;}
      ` }} />
      {/* Judul tab browser ikut netral (judul bawaan halaman publik menyebut nama situs). */}
      <script dangerouslySetInnerHTML={{ __html: `(function(){var t='This deployment is temporarily paused';function s(){if(document.title!==t)document.title=t}s();new MutationObserver(s).observe(document.head,{subtree:true,childList:true,characterData:true})})()` }} />
      <h1 className="maint-ttl">This deployment is temporarily paused</h1>
      <div className="maint-kode">{kodeRujukan()}</div>
    </div>
  )
}
