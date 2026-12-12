/**
 * js/components/cheatsheet.js
 * Rangkuman Rumus Turunan (Cheat Sheet) satu halaman yang rapi untuk dicetak atau diunduh PDF.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function renderCheatSheetPage(container) {
    const { renderMath } = window.TurunanApp.mathUtils;

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
        <div>
          <h1 style="margin-bottom:4px;">📄 Rangkuman Rumus Turunan (Cheat Sheet)</h1>
          <p style="color:var(--text-secondary); margin:0;">
            Ringkasan rumus penting dari definisi hingga penerapan dalam satu halaman siap cetak / simpan PDF.
          </p>
        </div>
        <button type="button" id="print-cheatsheet-btn" class="btn btn-primary no-print">
          🖨️ Cetak / Unduh PDF
        </button>
      </div>

      <div class="cheat-grid">
        <div class="card">
          <h3 style="margin-bottom:10px; color:var(--primary);">1. Definisi &amp; Aturan Dasar</h3>
          <table class="cheat-table">
            <thead><tr><th>Konsep / Fungsi</th><th>Turunan $f'(x)$</th></tr></thead>
            <tbody>
              <tr><td>Definisi Limit</td><td>$\\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$</td></tr>
              <tr><td>Konstanta $c$</td><td>$0$</td></tr>
              <tr><td>Identitas $x$</td><td>$1$</td></tr>
              <tr><td>Pangkat $x^n$</td><td>$n x^{n-1}$</td></tr>
              <tr><td>Kelipatan $c \\cdot u$</td><td>$c \\cdot u'$</td></tr>
              <tr><td>Jumlah / Selisih $u \\pm v$</td><td>$u' \\pm v'$</td></tr>
              <tr><td>Akar $\\sqrt{x}$</td><td>$\\frac{1}{2\\sqrt{x}}$</td></tr>
              <tr><td>Kebalikan $\\frac{1}{x}$</td><td>$-\\frac{1}{x^2}$</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3 style="margin-bottom:10px; color:var(--primary);">2. Aturan Operasi &amp; Rantai</h3>
          <table class="cheat-table">
            <thead><tr><th>Aturan</th><th>Rumus</th></tr></thead>
            <tbody>
              <tr><td>Hasil Kali $(uv)'$</td><td>$u'v + uv'$</td></tr>
              <tr><td>Hasil Bagi $\\left(\\frac{u}{v}\\right)'$</td><td>$\\frac{u'v - uv'}{v^2}$</td></tr>
              <tr><td>Rasional $\\frac{ax+b}{cx+d}$</td><td>$\\frac{ad - bc}{(cx+d)^2}$</td></tr>
              <tr><td>Aturan Rantai</td><td>$\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)$</td></tr>
              <tr><td>Pangkat Fungsi $[u(x)]^n$</td><td>$n[u(x)]^{n-1} \\cdot u'(x)$</td></tr>
              <tr><td>Notasi Leibniz</td><td>$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3 style="margin-bottom:10px; color:var(--primary);">3. Trigonometri, Eksponen &amp; Logaritma</h3>
          <table class="cheat-table">
            <thead><tr><th>Fungsi $f(x)$</th><th>Turunan $f'(x)$</th></tr></thead>
            <tbody>
              <tr><td>$\\sin x$</td><td>$\\cos x$</td></tr>
              <tr><td>$\\cos x$</td><td>$-\\sin x$</td></tr>
              <tr><td>$\\tan x$</td><td>$\\sec^2 x$</td></tr>
              <tr><td>$\\cot x$</td><td>$-\\csc^2 x$</td></tr>
              <tr><td>$\\sec x$</td><td>$\\sec x \\tan x$</td></tr>
              <tr><td>$e^x$</td><td>$e^x$</td></tr>
              <tr><td>$a^x$</td><td>$a^x \\ln a$</td></tr>
              <tr><td>$\\ln x$ ($x > 0$)</td><td>$\\frac{1}{x}$</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3 style="margin-bottom:10px; color:var(--primary);">4. Geometri &amp; Analisis Kurva</h3>
          <table class="cheat-table">
            <thead><tr><th>Topik</th><th>Syarat / Rumus</th></tr></thead>
            <tbody>
              <tr><td>Garis Singgung di $(x_0, y_0)$</td><td>$y - y_0 = f'(x_0)(x - x_0)$</td></tr>
              <tr><td>Garis Normal</td><td>$y - y_0 = -\\frac{1}{f'(x_0)}(x - x_0)$</td></tr>
              <tr><td>Fungsi Naik / Turun</td><td>$f'(x) > 0$ naik; $f'(x) < 0$ turun</td></tr>
              <tr><td>Titik Stasioner</td><td>$f'(x) = 0$</td></tr>
              <tr><td>Uji Turunan ke-2</td><td>$f''(c) < 0$ maks; $f''(c) > 0$ min</td></tr>
              <tr><td>Cekung &amp; Titik Belok</td><td>$f'' > 0$ atas; $f'' < 0$ bawah; $f'' = 0$</td></tr>
              <tr><td>Kinematika</td><td>$v(t) = s'(t)$, $a(t) = v'(t) = s''(t)$</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="callout callout-tip no-print" style="margin-top:18px;">
        <div class="callout-title">💾 Cara Menyimpan sebagai PDF</div>
        <div>Klik tombol <strong>Cetak / Unduh PDF</strong> di atas, lalu pilih tujuan <em>"Save as PDF / Simpan sebagai PDF"</em> pada jendela cetak browser. Tata letak sudah diatur otomatis agar rapi di kertas A4.</div>
      </div>
    `;

    renderMath(container);

    const printBtn = document.getElementById('print-cheatsheet-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  window.TurunanApp.cheatsheet = {
    renderCheatSheetPage
  };
})();
