/**
 * js/components/calculator.js
 * Kalkulator Turunan Simbolik menggunakan math.js:
 * - Menghitung f'(x) dan f''(x) secara simbolik & disederhanakan
 * - Menampilkan langkah penyelesaian ringkas otomatis berdasarkan struktur ekspresi
 * - Evaluasi nilai di titik x = a beserta persamaan garis singgung
 * - Grafik f(x) dan f'(x) secara langsung pada Canvas
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  const SAMPLES = [
    { label: 'x^3 * sin(x)', expr: 'x^3 * sin(x)' },
    { label: '(3*x - 1)/(x + 2)', expr: '(3*x - 1)/(x + 2)' },
    { label: '2*x^4 - 5*x^2 + 3*x', expr: '2*x^4 - 5*x^2 + 3*x' },
    { label: 'sqrt(x^2 + 1)', expr: 'sqrt(x^2 + 1)' },
    { label: 'e^x * x^2', expr: 'e^x * x^2' },
    { label: 'ln(x^2 + 1)', expr: 'ln(x^2 + 1)' }
  ];

  /**
   * Menghasilkan langkah penyelesaian ringkas dari AST node math.js.
   */
  function generateStepSummary(node) {
    const steps = [];
    const math = window.math;

    function safeDerivTex(n) {
      try {
        return math.simplify(math.derivative(n, 'x')).toTex();
      } catch (_) {
        return math.derivative(n, 'x').toTex();
      }
    }

    function analyze(n) {
      if (n.isParenthesisNode) {
        analyze(n.content);
        return;
      }

      if (n.isConstantNode) {
        steps.push({
          rule: 'Aturan Konstanta',
          detail: `Turunan dari konstanta $${n.toTex()}$ adalah $0$.`
        });
        return;
      }

      if (n.isSymbolNode) {
        if (n.name === 'x') {
          steps.push({
            rule: 'Aturan Identitas',
            detail: 'Turunan dari variabel $x$ terhadap $x$ adalah $1$.'
          });
        } else {
          steps.push({
            rule: 'Aturan Konstanta',
            detail: `Simbol $${n.toTex()}$ dianggap konstanta terhadap $x$, sehingga turunannya $0$.`
          });
        }
        return;
      }

      if (n.isOperatorNode) {
        const op = n.op;
        const args = n.args;

        if ((op === '+' || op === '-') && args.length === 2) {
          steps.push({
            rule: 'Aturan Jumlah / Selisih',
            detail: `Turunkan masing-masing suku secara terpisah: $\\frac{d}{dx}\\left(${args[0].toTex()}\\right) = ${safeDerivTex(args[0])}$ dan $\\frac{d}{dx}\\left(${args[1].toTex()}\\right) = ${safeDerivTex(args[1])}$.`
          });
          return;
        }

        if (op === '*' && args.length === 2) {
          const leftHasX = containsX(args[0]);
          const rightHasX = containsX(args[1]);
          if (!leftHasX && rightHasX) {
            steps.push({
              rule: 'Aturan Kelipatan Konstanta',
              detail: `Keluarkan konstanta $${args[0].toTex()}$, lalu turunkan $${args[1].toTex()}$ menjadi $${safeDerivTex(args[1])}$.`
            });
          } else if (leftHasX && !rightHasX) {
            steps.push({
              rule: 'Aturan Kelipatan Konstanta',
              detail: `Keluarkan konstanta $${args[1].toTex()}$, lalu turunkan $${args[0].toTex()}$ menjadi $${safeDerivTex(args[0])}$.`
            });
          } else {
            const uTex = args[0].toTex();
            const vTex = args[1].toTex();
            const duTex = safeDerivTex(args[0]);
            const dvTex = safeDerivTex(args[1]);
            steps.push({
              rule: 'Aturan Hasil Kali $(u \\cdot v)\' = u\'v + uv\'$',
              detail: `Ambil $u = ${uTex}$ ($u' = ${duTex}$) dan $v = ${vTex}$ ($v' = ${dvTex}$), sehingga diperoleh $(${duTex})(${vTex}) + (${uTex})(${dvTex})$.`
            });
          }
          return;
        }

        if (op === '/' && args.length === 2) {
          const uTex = args[0].toTex();
          const vTex = args[1].toTex();
          const duTex = safeDerivTex(args[0]);
          const dvTex = safeDerivTex(args[1]);
          steps.push({
            rule: 'Aturan Hasil Bagi $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$',
            detail: `Ambil $u = ${uTex}$ ($u' = ${duTex}$) dan $v = ${vTex}$ ($v' = ${dvTex}$), lalu susun $\\dfrac{(${duTex})(${vTex}) - (${uTex})(${dvTex})}{(${vTex})^2}$.`
          });
          return;
        }

        if (op === '^' && args.length === 2) {
          const base = args[0];
          const exp = args[1];
          if (containsX(base) && !containsX(exp)) {
            if (base.isSymbolNode && base.name === 'x') {
              steps.push({
                rule: 'Aturan Pangkat $\\frac{d}{dx}(x^n) = nx^{n-1}$',
                detail: `Turunkan pangkat $${exp.toTex()}$ ke depan dan kurangi pangkatnya dengan $1$, menghasilkan $${safeDerivTex(n)}$.`
              });
            } else {
              steps.push({
                rule: 'Aturan Pangkat + Aturan Rantai',
                detail: `Turunkan pangkat luar untuk $u = ${base.toTex()}$, lalu kalikan dengan turunan bagian dalam $u' = ${safeDerivTex(base)}$.`
              });
            }
          } else if (!containsX(base) && containsX(exp)) {
            steps.push({
              rule: 'Aturan Fungsi Eksponen',
              detail: `Gunakan turunan eksponen $\\frac{d}{dx}(a^u) = a^u \\ln(a) \\cdot u'$ (untuk basis $e$, $\\ln(e) = 1$).`
            });
          } else {
            steps.push({
              rule: 'Diferensiasi Logaritmik / Pangkat Umum',
              detail: `Baik basis maupun pangkat mengandung $x$, gunakan sifat $u^v = e^{v \\ln u}$ lalu turunkan.`
            });
          }
          return;
        }
      }

      if (n.isFunctionNode) {
        const fnName = n.fn.name;
        const inner = n.args[0];
        const mapName = {
          sin: 'Aturan Trigonometri: $\\frac{d}{dx}(\\sin u) = \\cos(u) \\cdot u\'$',
          cos: 'Aturan Trigonometri: $\\frac{d}{dx}(\\cos u) = -\\sin(u) \\cdot u\'$',
          tan: 'Aturan Trigonometri: $\\frac{d}{dx}(\\tan u) = \\sec^2(u) \\cdot u\'$',
          sqrt: 'Aturan Akar: $\\sqrt{u} = u^{1/2} \\Rightarrow \\frac{d}{dx}(\\sqrt{u}) = \\frac{u\'}{2\\sqrt{u}}$',
          log: 'Aturan Logaritma Natural: $\\frac{d}{dx}(\\ln u) = \\frac{u\'}{u}$',
          exp: 'Aturan Eksponen Natural: $\\frac{d}{dx}(e^u) = e^u \\cdot u\'$'
        };
        const ruleDesc = mapName[fnName] || `Turunan fungsi ${fnName}(u) dengan aturan rantai`;
        const chainExtra = inner && !(inner.isSymbolNode && inner.name === 'x')
          ? ` dengan fungsi dalam $u = ${inner.toTex()}$ dan $u' = ${safeDerivTex(inner)}$.`
          : '.';
        steps.push({ rule: ruleDesc, detail: `Terapkan rumus fungsi dasar${chainExtra}` });
      }
    }

    function containsX(n) {
      let found = false;
      n.traverse((child) => {
        if (child.isSymbolNode && child.name === 'x') found = true;
      });
      return found;
    }

    analyze(node);

    // Selalu tutup dengan langkah penyederhanaan akhir
    const simpDeriv = simplifyDerivativeClean(node);
    steps.push({
      rule: 'Penyederhanaan Hasil Akhir',
      detail: `Sederhanakan bentuk aljabar untuk memperoleh: $$f'(x) = ${simpDeriv.toTex().replace(/\\log/g, '\\ln')}$$`
    });

    return steps;
  }

  /**
   * Menyederhanakan turunan lebih rapi, termasuk menggabungkan pecahan hasil bagi
   * (u'v - uv') / v^2 agar tidak tersisa pecahan bersusun.
   */
  function simplifyDerivativeClean(parsedNode) {
    const math = window.math;
    const unwrapped = parsedNode.isParenthesisNode ? parsedNode.content : parsedNode;

    if (unwrapped.isOperatorNode && unwrapped.op === '/' && unwrapped.args.length === 2) {
      try {
        const u = unwrapped.args[0];
        const v = unwrapped.args[1];
        const du = math.simplify(math.derivative(u, 'x'));
        const dv = math.simplify(math.derivative(v, 'x'));
        const numExpr = `(${du.toString()}) * (${v.toString()}) - (${u.toString()}) * (${dv.toString()})`;
        let numClean;
        try {
          numClean = math.rationalize(numExpr);
        } catch (_) {
          numClean = math.simplify(numExpr);
        }
        const vClean = v.isParenthesisNode ? v.content : v;
        return new math.OperatorNode('/', 'divide', [
          numClean,
          new math.OperatorNode('^', 'pow', [vClean, new math.ConstantNode(2)])
        ]);
      } catch (_) {
        // Lanjut ke penyederhanaan standar
      }
    }

    return math.simplify(math.derivative(parsedNode, 'x'));
  }

  function renderCalculatorPage(container) {
    const { renderMath, escapeHtml, formatNum, formatLineEquation } = window.TurunanApp.mathUtils;
    const viz = window.TurunanApp.visualizer;

    container.innerHTML = `
      <div style="margin-bottom:18px;">
        <h1 style="margin-bottom:6px;">🧮 Kalkulator Turunan Simbolik</h1>
        <p style="color:var(--text-secondary); margin:0;">
          Masukkan fungsi $f(x)$ untuk mendapatkan turunan pertama $f'(x)$, turunan kedua $f''(x)$, langkah penyelesaian ringkas, dan grafiknya.
        </p>
      </div>

      <div class="card">
        <label for="calc-expr-input" style="display:block; font-weight:700; margin-bottom:8px;">Masukkan Fungsi $f(x)$:</label>
        <div class="calc-input-row">
          <input id="calc-expr-input" type="text" class="input-field input-mono" value="x^3 * sin(x)" placeholder="Contoh: x^3 * sin(x) atau (2*x + 1)/(x - 3)" />
          <button id="calc-run-btn" type="button" class="btn btn-primary">Hitung Turunan</button>
        </div>

        <div style="margin-top:10px; font-size:0.82rem; color:var(--text-muted);">
          Contoh cepat (klik untuk mencoba):
        </div>
        <div class="chip-row" id="calc-samples">
          ${SAMPLES.map((s) => `<button type="button" class="sample-chip" data-expr="${escapeHtml(s.expr)}">${escapeHtml(s.label)}</button>`).join('')}
        </div>

        <div style="margin-top:10px; font-size:0.82rem; color:var(--text-muted);">
          Tombol bantu simbol:
        </div>
        <div class="chip-row" id="calc-keypad">
          ${['x^2', 'x^3', 'sqrt()', 'sin()', 'cos()', 'tan()', 'ln()', 'e^x', '()/()'].map((k) =>
            `<button type="button" class="sample-chip" data-insert="${escapeHtml(k)}">${escapeHtml(k)}</button>`
          ).join('')}
        </div>
      </div>

      <div id="calc-result-area" class="section-gap"></div>
    `;

    renderMath(container);

    const inputEl = document.getElementById('calc-expr-input');
    const runBtn = document.getElementById('calc-run-btn');
    const resultArea = document.getElementById('calc-result-area');

    function normalizeInputForMathJs(raw) {
      return raw
        .trim()
        .replace(/−/g, '-')
        .replace(/×/g, '*')
        .replace(/\bln\(/g, 'log(');
    }

    function compute() {
      const raw = inputEl.value.trim();
      if (!raw) {
        resultArea.innerHTML = `<div class="callout callout-mistake"><div class="callout-title">⚠️ Input Kosong</div><div>Silakan ketik fungsi dalam variabel $x$, misalnya <code>x^3 * sin(x)</code>.</div></div>`;
        return;
      }

      if (!window.math) {
        resultArea.innerHTML = `<div class="callout callout-mistake"><div class="callout-title">⚠️ Pustaka math.js Belum Siap</div><div>Pastikan koneksi internet aktif untuk memuat math.js, lalu muat ulang halaman.</div></div>`;
        return;
      }

      try {
        const cleaned = normalizeInputForMathJs(raw);
        const parsed = window.math.parse(cleaned);
        const d1 = simplifyDerivativeClean(parsed);
        let d2 = null;
        try {
          d2 = window.math.simplify(window.math.derivative(d1, 'x'));
        } catch (_) {
          d2 = null;
        }

        const steps = generateStepSummary(parsed);
        const fTex = parsed.toTex().replace(/\\log/g, '\\ln');
        const d1Tex = d1.toTex().replace(/\\log/g, '\\ln');
        const d2Tex = d2 ? d2.toTex().replace(/\\log/g, '\\ln') : null;
        const d1Text = d1.toString().replace(/\blog\(/g, 'ln(');

        resultArea.innerHTML = `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
              <h2 style="margin:0; font-size:1.18rem;">Hasil Turunan</h2>
              <button type="button" class="btn btn-secondary btn-sm" id="calc-copy-btn">📋 Salin Teks f'(x)</button>
            </div>

            <div class="callout callout-formula" style="margin-top:0;">
              <div class="callout-title">Fungsi Asal &amp; Turunan Pertama</div>
              <div class="math-display-box">$$f(x) = ${fTex}$$</div>
              <div class="math-display-box" style="border-color:var(--primary-border);">$$f'(x) = ${d1Tex}$$</div>
              <div style="font-size:0.84rem; color:var(--text-secondary); margin-top:6px;">
                Bentuk teks: <code>${escapeHtml(d1Text)}</code>
              </div>
              ${d2Tex ? `<div style="margin-top:10px; font-size:0.9rem;"><strong>Turunan kedua:</strong> $f''(x) = ${d2Tex}$</div>` : ''}
            </div>

            <h3 style="margin:18px 0 10px; font-size:1.05rem;">📝 Langkah Penyelesaian Ringkas</h3>
            <div class="steps-list">
              ${steps.map((st, idx) => `
                <div class="step-item">
                  <div class="step-label">Langkah ${idx + 1}: ${st.rule}</div>
                  <p class="step-note" style="color:var(--text-primary);">${st.detail}</p>
                </div>
              `).join('')}
            </div>

            <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border-color);">
              <h3 style="margin-bottom:10px; font-size:1.05rem;">📍 Evaluasi di Titik Tertentu</h3>
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <label for="calc-eval-x" style="font-weight:700;">Nilai $x_0 =$</label>
                <input id="calc-eval-x" type="number" step="0.5" value="1" class="input-field input-mono" style="width:120px;" />
                <div id="calc-eval-out" style="font-size:0.92rem; color:var(--text-secondary);"></div>
              </div>
            </div>

            <div style="margin-top:20px;">
              <h3 style="margin-bottom:10px; font-size:1.05rem;">📈 Grafik $f(x)$ dan $f'(x)$</h3>
              <div class="canvas-container">
                <canvas id="calc-graph-canvas" class="graph-canvas" aria-label="Grafik fungsi dan turunannya"></canvas>
              </div>
              <div class="viz-legend">
                <span class="legend-item"><span class="legend-swatch" style="background:#3b5bdb"></span> Kurva f(x)</span>
                <span class="legend-item"><span class="legend-swatch" style="background:#0d9488"></span> Kurva f'(x) (putus-putus)</span>
                <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span> Titik (x₀, f(x₀))</span>
              </div>
            </div>
          </div>
        `;

        renderMath(resultArea);

        // Tombol salin
        const copyBtn = document.getElementById('calc-copy-btn');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(d1Text).then(() => {
                window.TurunanApp.state.showToast('Hasil f\'(x) berhasil disalin!');
              });
            }
          });
        }

        // Evaluasi + gambar grafik
        const evalInput = document.getElementById('calc-eval-x');
        const evalOut = document.getElementById('calc-eval-out');
        const compiledF = parsed.compile();
        const compiledD1 = d1.compile();

        const fNum = (x) => {
          try { const v = compiledF.evaluate({ x }); return typeof v === 'number' && isFinite(v) ? v : NaN; } catch (_) { return NaN; }
        };
        const d1Num = (x) => {
          try { const v = compiledD1.evaluate({ x }); return typeof v === 'number' && isFinite(v) ? v : NaN; } catch (_) { return NaN; }
        };

        const updateEvalAndGraph = () => {
          const xVal = parseFloat(evalInput.value);
          const yVal = isFinite(xVal) ? fNum(xVal) : NaN;
          const mVal = isFinite(xVal) ? d1Num(xVal) : NaN;
          evalOut.innerHTML = `
            $f(${formatNum(xVal, 2)}) = ${formatNum(yVal, 3)}$ &nbsp;|&nbsp;
            $f'(${formatNum(xVal, 2)}) = ${formatNum(mVal, 3)}$ &nbsp;|&nbsp;
            Garis singgung: <code>${escapeHtml(formatLineEquation(mVal, xVal, yVal))}</code>
          `;
          renderMath(evalOut);

          const cv = document.getElementById('calc-graph-canvas');
          if (!cv) return;
          const { ctx, w, h } = viz.setupCanvas(cv);
          const xMin = -6, xMax = 6;

          // Skala Y otomatis
          const samplesY = [];
          for (let i = 0; i <= 140; i++) {
            const x = xMin + (i / 140) * (xMax - xMin);
            const y1 = fNum(x), y2 = d1Num(x);
            if (isFinite(y1) && Math.abs(y1) < 80) samplesY.push(y1);
            if (isFinite(y2) && Math.abs(y2) < 80) samplesY.push(y2);
          }
          let yMin = -6, yMax = 6;
          if (samplesY.length > 10) {
            samplesY.sort((a, b) => a - b);
            const lo = samplesY[Math.floor(samplesY.length * 0.08)];
            const hi = samplesY[Math.floor(samplesY.length * 0.92)];
            const span = Math.max(4, hi - lo);
            yMin = Math.max(-30, Math.floor(lo - span * 0.25));
            yMax = Math.min(30, Math.ceil(hi + span * 0.25));
          }

          const { toPx, toPy } = viz.drawAxesAndGrid(ctx, w, h, xMin, xMax, yMin, yMax, `f(x) dan f'(x)`);
          viz.plotCurve(ctx, fNum, xMin, xMax, yMin, yMax, toPx, toPy, '#3b5bdb', 2.8);
          viz.plotCurve(ctx, d1Num, xMin, xMax, yMin, yMax, toPx, toPy, '#0d9488', 2.4, true);

          if (isFinite(xVal) && isFinite(yVal) && xVal >= xMin && xVal <= xMax && yVal >= yMin && yVal <= yMax) {
            viz.drawPoint(ctx, toPx(xVal), toPy(yVal), '#dc2626', 6.5, `(${formatNum(xVal, 2)}, ${formatNum(yVal, 2)})`);
          }
        };

        evalInput.addEventListener('input', updateEvalAndGraph);
        updateEvalAndGraph();
      } catch (err) {
        resultArea.innerHTML = `
          <div class="callout callout-mistake">
            <div class="callout-title">⚠️ Ekspresi Belum Dapat Diproses</div>
            <div>Pastikan penulisan operator sudah benar, misalnya gunakan <code>*</code> untuk perkalian antara fungsi seperti <code>x^3 * sin(x)</code> dan tanda kurung yang berpasangan.</div>
          </div>
        `;
      }
    }

    runBtn.addEventListener('click', compute);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') compute();
    });

    // Contoh cepat
    document.querySelectorAll('#calc-samples .sample-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        inputEl.value = btn.dataset.expr;
        compute();
      });
    });

    // Keypad bantu
    document.querySelectorAll('#calc-keypad .sample-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const snippet = btn.dataset.insert;
        const start = inputEl.selectionStart || inputEl.value.length;
        const end = inputEl.selectionEnd || inputEl.value.length;
        inputEl.value = inputEl.value.slice(0, start) + snippet + inputEl.value.slice(end);
        inputEl.focus();
      });
    });

    // Langsung hitung contoh bawaan saat halaman dibuka
    setTimeout(compute, 60);
  }

  window.TurunanApp.calculator = {
    renderCalculatorPage
  };
})();
