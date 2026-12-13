/**
 * js/components/visualizer.js
 * Studio Visualisasi Interaktif berbasis HTML5 Canvas (HiDPI & ramah layar sentuh):
 * 1. Garis Singgung (slider x0 + drag langsung di canvas, nilai kemiringan live)
 * 2. Garis Sekan -> Garis Singgung (slider h -> 0 + tombol animasi otomatis)
 * 3. Grafik f(x) dan f'(x) Berdampingan (tersinkronisasi)
 * 4. Penanda Titik Maksimum, Minimum, dan Titik Belok
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  const PRESETS = [
    { expr: 'x^2', label: 'f(x) = x²', domain: [-4, 4], yRange: [-2, 10], defaultX: 1.5 },
    { expr: 'x^3 - 3*x', label: 'f(x) = x³ − 3x', domain: [-3.5, 3.5], yRange: [-5, 5], defaultX: 0.5 },
    { expr: 'x^2 - 4*x + 3', label: 'f(x) = x² − 4x + 3', domain: [-1.5, 5.5], yRange: [-3, 8], defaultX: 3 },
    { expr: 'sin(x)', label: 'f(x) = sin(x)', domain: [-6.5, 6.5], yRange: [-2.2, 2.2], defaultX: 0.8 },
    { expr: 'sqrt(x)', label: 'f(x) = √x', domain: [-0.5, 8], yRange: [-1, 4], defaultX: 2 },
    { expr: '(2*x + 1)/(x^2 + 1)', label: 'f(x) = (2x+1)/(x²+1)', domain: [-5, 5], yRange: [-2.5, 3.5], defaultX: 0 },
    { expr: 'sin(2*x)', label: 'f(x) = sin(2x)', domain: [-4.5, 4.5], yRange: [-2.5, 2.5], defaultX: 0.5 },
    { expr: 'e^x', label: 'f(x) = eˣ', domain: [-3, 3], yRange: [-1, 10], defaultX: 0.5 },
    { expr: 'ln(x)', label: 'f(x) = ln(x)', domain: [-0.5, 7], yRange: [-3, 3], defaultX: 1.5 },
    { expr: 'sqrt(9 - x^2)', label: 'y = √(9 − x²) (setengah lingkaran)', domain: [-3.8, 3.8], yRange: [-1, 4], defaultX: 1.8 },
    { expr: 'x^4 - 6*x^2 + 4', label: 'f(x) = x⁴ − 6x² + 4 (2 titik belok)', domain: [-3.2, 3.2], yRange: [-6, 8], defaultX: 1 },
    { expr: '0.25*x^4 - 2*x^2 + 2', label: 'f(x) = ¼x⁴ − 2x² + 2', domain: [-3.8, 3.8], yRange: [-3, 5], defaultX: 1 }
  ];

  /**
   * Kompilasi ekspresi fungsi menjadi evaluator f(x), f'(x), dan f''(x).
   */
  function buildFunctionEngine(rawExpr) {
    const cleaned = String(rawExpr || 'x^2')
      .trim()
      .replace(/−/g, '-')
      .replace(/\bln\(/g, 'log(');

    let fEval, dfEval, d2fEval;
    let dTex = '';

    if (window.math) {
      const parsed = window.math.parse(cleaned);
      const compiledF = parsed.compile();
      fEval = (x) => {
        try {
          const val = compiledF.evaluate({ x });
          return typeof val === 'number' && isFinite(val) ? val : NaN;
        } catch (_) {
          return NaN;
        }
      };

      try {
        const dNode = window.math.simplify(window.math.derivative(parsed, 'x'));
        const compiledDf = dNode.compile();
        dTex = dNode.toTex();
        dfEval = (x) => {
          try {
            const val = compiledDf.evaluate({ x });
            return typeof val === 'number' && isFinite(val) ? val : NaN;
          } catch (_) {
            return NaN;
          }
        };
        try {
          const d2Node = window.math.simplify(window.math.derivative(dNode, 'x'));
          const compiledD2f = d2Node.compile();
          d2fEval = (x) => {
            try {
              const val = compiledD2f.evaluate({ x });
              return typeof val === 'number' && isFinite(val) ? val : NaN;
            } catch (_) {
              return NaN;
            }
          };
        } catch (_) {
          d2fEval = numericSecondDeriv(fEval);
        }
      } catch (_) {
        dfEval = numericFirstDeriv(fEval);
        d2fEval = numericSecondDeriv(fEval);
      }
    } else {
      // Fallback jika math.js belum termuat
      fEval = (x) => x * x;
      dfEval = (x) => 2 * x;
      d2fEval = () => 2;
      dTex = '2x';
    }

    return { expr: rawExpr, f: fEval, df: dfEval, d2f: d2fEval, dTex };
  }

  function numericFirstDeriv(f) {
    return (x) => {
      const eps = 1e-5;
      const y1 = f(x + eps);
      const y0 = f(x - eps);
      if (!isFinite(y1) || !isFinite(y0)) return NaN;
      return (y1 - y0) / (2 * eps);
    };
  }

  function numericSecondDeriv(f) {
    return (x) => {
      const eps = 1e-4;
      const yp = f(x + eps);
      const y0 = f(x);
      const ym = f(x - eps);
      if (!isFinite(yp) || !isFinite(y0) || !isFinite(ym)) return NaN;
      return (yp - 2 * y0 + ym) / (eps * eps);
    };
  }

  /**
   * Mencari titik maksimum lokal, minimum lokal, dan titik belok pada rentang [xMin, xMax].
   */
  function findSpecialPoints(engine, xMin, xMax) {
    const steps = 400;
    const dx = (xMax - xMin) / steps;
    const maxima = [];
    const minima = [];
    const inflections = [];

    function refineRoot(fn, a, b) {
      let lo = a, hi = b;
      let flo = fn(lo);
      for (let i = 0; i < 24; i++) {
        const mid = 0.5 * (lo + hi);
        const fmid = fn(mid);
        if (!isFinite(fmid)) return NaN;
        if (Math.abs(fmid) < 1e-8) return mid;
        if ((flo > 0 && fmid > 0) || (flo < 0 && fmid < 0)) {
          lo = mid;
          flo = fmid;
        } else {
          hi = mid;
        }
      }
      return 0.5 * (lo + hi);
    }

    function pushUnique(arr, pt) {
      if (!arr.some((p) => Math.abs(p.x - pt.x) < 0.08)) {
        arr.push(pt);
      }
    }

    for (let i = 0; i < steps; i++) {
      const x1 = xMin + i * dx;
      const x2 = x1 + dx;

      // Cek perubahan tanda f'(x) -> ekstrem lokal
      const d1 = engine.df(x1);
      const d2 = engine.df(x2);
      if (isFinite(d1) && isFinite(d2)) {
        if (d1 > 0 && d2 < 0) {
          const rx = refineRoot(engine.df, x1, x2);
          const ry = engine.f(rx);
          if (isFinite(rx) && isFinite(ry)) pushUnique(maxima, { x: rx, y: ry });
        } else if (d1 < 0 && d2 > 0) {
          const rx = refineRoot(engine.df, x1, x2);
          const ry = engine.f(rx);
          if (isFinite(rx) && isFinite(ry)) pushUnique(minima, { x: rx, y: ry });
        } else if (Math.abs(d1) < 1e-7 && i > 0) {
          const dPrev = engine.df(x1 - dx);
          if (isFinite(dPrev) && dPrev > 0 && d2 < 0) {
            pushUnique(maxima, { x: x1, y: engine.f(x1) });
          } else if (isFinite(dPrev) && dPrev < 0 && d2 > 0) {
            pushUnique(minima, { x: x1, y: engine.f(x1) });
          }
        }
      }

      // Cek perubahan tanda f''(x) -> titik belok
      const dd1 = engine.d2f(x1);
      const dd2 = engine.d2f(x2);
      if (isFinite(dd1) && isFinite(dd2) && ((dd1 > 0 && dd2 < 0) || (dd1 < 0 && dd2 > 0))) {
        const rx = refineRoot(engine.d2f, x1, x2);
        const ry = engine.f(rx);
        if (isFinite(rx) && isFinite(ry) && Math.abs(engine.d2f(rx - 0.05) - engine.d2f(rx + 0.05)) > 1e-4) {
          pushUnique(inflections, { x: rx, y: ry });
        }
      }
    }

    return { maxima, minima, inflections };
  }

  /**
   * Utilitas menggambar grid koordinat Kartesius pada canvas HiDPI.
   */
  function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue('--canvas-bg').trim() || '#ffffff',
      grid: cs.getPropertyValue('--canvas-grid').trim() || '#edf1f7',
      axis: cs.getPropertyValue('--canvas-axis').trim() || '#64748b',
      text: cs.getPropertyValue('--canvas-text').trim() || '#475569',
      primary: cs.getPropertyValue('--primary').trim() || '#3b5bdb'
    };
  }

  function drawAxesAndGrid(ctx, w, h, xMin, xMax, yMin, yMax, titleText) {
    const colors = getThemeColors();
    const toPx = (x) => ((x - xMin) / (xMax - xMin)) * w;
    const toPy = (y) => h - ((y - yMin) / (yMax - yMin)) * h;

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, w, h);

    // Hitung jarak grid rapi
    const xStep = chooseGridStep(xMax - xMin);
    const yStep = chooseGridStep(yMax - yMin);

    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      const px = toPx(x);
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      const py = toPy(y);
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
    }
    ctx.stroke();

    // Sumbu X dan Y
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (yMin <= 0 && yMax >= 0) {
      const py0 = toPy(0);
      ctx.moveTo(0, py0);
      ctx.lineTo(w, py0);
    }
    if (xMin <= 0 && xMax >= 0) {
      const px0 = toPx(0);
      ctx.moveTo(px0, 0);
      ctx.lineTo(px0, h);
    }
    ctx.stroke();

    // Label angka sumbu
    ctx.fillStyle = colors.text;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const xAxisY = yMin <= 0 && yMax >= 0 ? Math.min(h - 14, Math.max(14, toPy(0) + 14)) : h - 8;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (Math.abs(x) < 1e-6) continue;
      const px = toPx(x);
      if (px > 18 && px < w - 18) {
        ctx.fillText(Number(x.toFixed(1)), px, xAxisY);
      }
    }

    ctx.textAlign = 'right';
    const yAxisX = xMin <= 0 && xMax >= 0 ? Math.min(w - 8, Math.max(26, toPx(0) - 6)) : 28;
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      if (Math.abs(y) < 1e-6) continue;
      const py = toPy(y);
      if (py > 16 && py < h - 14) {
        ctx.fillText(Number(y.toFixed(1)), yAxisX, py + 4);
      }
    }

    // Label sudut kiri atas
    if (titleText) {
      ctx.textAlign = 'left';
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = colors.text;
      ctx.fillText(titleText, 12, 20);
    }

    return { toPx, toPy, fromPx: (px) => xMin + (px / w) * (xMax - xMin) };
  }

  function chooseGridStep(span) {
    const raw = span / 8;
    if (raw <= 0.5) return 0.5;
    if (raw <= 1) return 1;
    if (raw <= 2) return 2;
    if (raw <= 5) return 5;
    return 10;
  }

  function plotCurve(ctx, fn, xMin, xMax, yMin, yMax, toPx, toPy, strokeStyle, lineWidth, dashed) {
    const samples = 500;
    const dx = (xMax - xMin) / samples;
    ctx.save();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth || 2.6;
    if (dashed) ctx.setLineDash([7, 5]);

    ctx.beginPath();
    let drawing = false;
    let prevY = NaN;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + i * dx;
      const y = fn(x);
      const valid = isFinite(y) && y >= yMin - (yMax - yMin) * 2 && y <= yMax + (yMax - yMin) * 2;
      const jump = isFinite(prevY) && Math.abs(y - prevY) > (yMax - yMin) * 1.4;

      if (valid && !jump) {
        const px = toPx(x);
        const py = toPy(y);
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
      } else {
        drawing = false;
      }
      prevY = y;
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawPoint(ctx, px, py, fill, radius, label) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, radius || 6, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    if (label) {
      ctx.font = 'bold 11.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = fill;
      ctx.textAlign = 'left';
      ctx.fillText(label, px + 9, py - 8);
    }
    ctx.restore();
  }

  /**
   * Memasang widget visualisasi interaktif ke container mana pun (halaman penuh atau tersemat di bab).
   */
  function mountVisualizer(container, options) {
    const opts = Object.assign({
      mode: 'tangent',
      preset: 'x^2',
      embedded: false,
      title: ''
    }, options || {});

    const { formatNum, formatLineEquation, escapeHtml } = window.TurunanApp.mathUtils;

    let currentMode = opts.mode;
    let selectedPreset = PRESETS.find((p) => p.expr === opts.preset) || PRESETS[0];
    let currentExpr = selectedPreset.expr;
    let engine = buildFunctionEngine(currentExpr);
    let xMin = selectedPreset.domain[0];
    let xMax = selectedPreset.domain[1];
    let yMin = selectedPreset.yRange[0];
    let yMax = selectedPreset.yRange[1];
    let x0 = selectedPreset.defaultX;
    let hVal = 1.6;
    let animId = null;

    const uid = 'viz-' + Math.random().toString(36).slice(2, 8);

    function computeAutoYRange(eng, xmin, xmax) {
      const ys = [];
      for (let i = 0; i <= 120; i++) {
        const x = xmin + (i / 120) * (xmax - xmin);
        const y = eng.f(x);
        if (isFinite(y) && Math.abs(y) < 500) ys.push(y);
      }
      if (ys.length < 5) return [-5, 5];
      ys.sort((a, b) => a - b);
      const lo = ys[Math.floor(ys.length * 0.05)];
      const hi = ys[Math.floor(ys.length * 0.95)];
      const span = Math.max(2, hi - lo);
      return [Math.floor(lo - span * 0.25), Math.ceil(hi + span * 0.25)];
    }

    function renderShell() {
      const modeTabs = opts.embedded ? '' : `
        <div class="viz-tabs" role="tablist">
          <button class="viz-tab ${currentMode === 'tangent' ? 'active' : ''}" data-mode="tangent">📐 Garis Singgung</button>
          <button class="viz-tab ${currentMode === 'secant' ? 'active' : ''}" data-mode="secant">🎯 Sekan → Singgung (h → 0)</button>
          <button class="viz-tab ${currentMode === 'dual' ? 'active' : ''}" data-mode="dual">📊 f(x) &amp; f'(x) Berdampingan</button>
          <button class="viz-tab ${currentMode === 'extrema' ? 'active' : ''}" data-mode="extrema">⭐ Maks, Min &amp; Titik Belok</button>
        </div>
      `;

      const canvasMarkup = currentMode === 'dual'
        ? `
          <div class="dual-canvas-grid">
            <div class="canvas-container">
              <canvas id="${uid}-canvas-a" class="graph-canvas" aria-label="Grafik f(x)"></canvas>
            </div>
            <div class="canvas-container">
              <canvas id="${uid}-canvas-b" class="graph-canvas" aria-label="Grafik turunan f'(x)"></canvas>
            </div>
          </div>
        `
        : `
          <div class="canvas-container">
            <canvas id="${uid}-canvas-a" class="graph-canvas" aria-label="Grafik fungsi interaktif"></canvas>
          </div>
        `;

      const secantControls = currentMode === 'secant' ? `
        <div class="control-group">
          <label>
            <span>Jarak $h$ (geser ke 0)</span>
            <span class="control-value" id="${uid}-h-label">${formatNum(hVal, 3)}</span>
          </label>
          <input type="range" id="${uid}-h-slider" min="0.01" max="2.5" step="0.01" value="${hVal}" />
          <div style="display:flex; gap:8px; margin-top:4px; flex-wrap:wrap;">
            <button type="button" class="btn btn-soft btn-sm" id="${uid}-anim-btn">▶ Dekatkan h → 0</button>
            <button type="button" class="btn btn-secondary btn-sm" id="${uid}-reset-h-btn">↺ Reset h</button>
          </div>
        </div>
      ` : '';

      const xControl = currentMode !== 'extrema' ? `
        <div class="control-group">
          <label>
            <span>Titik $x_0$ (atau geser titik di grafik)</span>
            <span class="control-value" id="${uid}-x-label">${formatNum(x0, 2)}</span>
          </label>
          <input type="range" id="${uid}-x-slider" min="${xMin + 0.2}" max="${xMax - 0.2}" step="0.05" value="${x0}" />
        </div>
      ` : '';

      container.innerHTML = `
        <div class="card">
          ${opts.title ? `<h3 style="margin-bottom:12px;">📈 ${escapeHtml(opts.title)}</h3>` : ''}
          ${modeTabs}

          <div class="viz-controls-grid">
            <div class="control-group">
              <label for="${uid}-preset">Pilih Fungsi Contoh</label>
              <select id="${uid}-preset" class="select-field">
                ${PRESETS.map((p) => `<option value="${escapeHtml(p.expr)}" ${p.expr === currentExpr ? 'selected' : ''}>${escapeHtml(p.label)}</option>`).join('')}
              </select>
            </div>

            ${!opts.embedded ? `
              <div class="control-group">
                <label for="${uid}-custom">Atau Ketik Fungsi Sendiri f(x)</label>
                <div style="display:flex; gap:6px;">
                  <input type="text" id="${uid}-custom" class="input-field input-mono" value="${escapeHtml(currentExpr)}" placeholder="mis. x^3 - 3*x" />
                  <button type="button" class="btn btn-primary btn-sm" id="${uid}-apply-btn">Plot</button>
                </div>
              </div>
            ` : ''}

            ${xControl}
            ${secantControls}
          </div>

          ${canvasMarkup}

          <div id="${uid}-legend" class="viz-legend"></div>
          <div id="${uid}-readout" class="viz-readout"></div>
          <div id="${uid}-insight" style="margin-top:12px;"></div>
        </div>
      `;

      bindEvents();
      drawAll();
      window.TurunanApp.mathUtils.renderMath(container);
    }

    function bindEvents() {
      // Tab mode
      container.querySelectorAll('.viz-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopAnimation();
          currentMode = btn.dataset.mode;
          if (currentMode === 'extrema' && currentExpr === 'x^2') {
            applyPreset('x^3 - 3*x');
          } else {
            renderShell();
          }
        });
      });

      // Preset select
      const presetEl = document.getElementById(`${uid}-preset`);
      if (presetEl) {
        presetEl.addEventListener('change', () => {
          stopAnimation();
          applyPreset(presetEl.value);
        });
      }

      // Custom function input
      const applyBtn = document.getElementById(`${uid}-apply-btn`);
      const customEl = document.getElementById(`${uid}-custom`);
      if (applyBtn && customEl) {
        const applyCustom = () => {
          stopAnimation();
          const expr = customEl.value.trim();
          if (!expr) return;
          try {
            const testEng = buildFunctionEngine(expr);
            const testY = testEng.f(1);
            if (!isFinite(testY) && !isFinite(testEng.f(2)) && !isFinite(testEng.f(-1))) {
              window.TurunanApp.state.showToast('Fungsi tidak valid atau tidak terdefinisi di rentang ini.');
              return;
            }
            currentExpr = expr;
            engine = testEng;
            xMin = -5;
            xMax = 5;
            const autoY = computeAutoYRange(engine, xMin, xMax);
            yMin = autoY[0];
            yMax = autoY[1];
            x0 = Math.max(xMin + 0.5, Math.min(xMax - 0.5, x0));
            renderShell();
          } catch (_) {
            window.TurunanApp.state.showToast('Format fungsi kurang tepat. Contoh: x^3 - 3*x atau sin(x)');
          }
        };
        applyBtn.addEventListener('click', applyCustom);
        customEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') applyCustom();
        });
      }

      // Slider x0
      const xSlider = document.getElementById(`${uid}-x-slider`);
      if (xSlider) {
        xSlider.addEventListener('input', () => {
          x0 = parseFloat(xSlider.value);
          const lbl = document.getElementById(`${uid}-x-label`);
          if (lbl) lbl.textContent = formatNum(x0, 2);
          drawAll();
        });
      }

      // Slider h
      const hSlider = document.getElementById(`${uid}-h-slider`);
      if (hSlider) {
        hSlider.addEventListener('input', () => {
          stopAnimation();
          hVal = parseFloat(hSlider.value);
          const lbl = document.getElementById(`${uid}-h-label`);
          if (lbl) lbl.textContent = formatNum(hVal, 3);
          drawAll();
        });
      }

      // Animasi h -> 0
      const animBtn = document.getElementById(`${uid}-anim-btn`);
      if (animBtn) {
        animBtn.addEventListener('click', () => {
          if (animId) {
            stopAnimation();
            return;
          }
          if (hVal <= 0.02) hVal = 2.0;
          animBtn.textContent = '⏸ Jeda';
          const stepAnim = () => {
            hVal = Math.max(0.005, hVal * 0.965);
            const hS = document.getElementById(`${uid}-h-slider`);
            const hL = document.getElementById(`${uid}-h-label`);
            if (hS) hS.value = String(Math.max(0.01, hVal));
            if (hL) hL.textContent = formatNum(hVal, 3);
            drawAll();
            if (hVal > 0.006) {
              animId = requestAnimationFrame(stepAnim);
            } else {
              stopAnimation();
            }
          };
          animId = requestAnimationFrame(stepAnim);
        });
      }

      const resetHBtn = document.getElementById(`${uid}-reset-h-btn`);
      if (resetHBtn) {
        resetHBtn.addEventListener('click', () => {
          stopAnimation();
          hVal = 1.6;
          const hS = document.getElementById(`${uid}-h-slider`);
          const hL = document.getElementById(`${uid}-h-label`);
          if (hS) hS.value = '1.6';
          if (hL) hL.textContent = formatNum(hVal, 3);
          drawAll();
        });
      }

      // Interaksi seret (drag) langsung di canvas untuk mengubah x0
      if (currentMode !== 'extrema') {
        ['canvas-a', 'canvas-b'].forEach((suffix) => {
          const cv = document.getElementById(`${uid}-${suffix}`);
          if (!cv) return;
          let dragging = false;
          const updateFromPointer = (clientX) => {
            const rect = cv.getBoundingClientRect();
            const ratio = Math.max(0.03, Math.min(0.97, (clientX - rect.left) / rect.width));
            x0 = Number((xMin + ratio * (xMax - xMin)).toFixed(2));
            const xS = document.getElementById(`${uid}-x-slider`);
            const xL = document.getElementById(`${uid}-x-label`);
            if (xS) xS.value = String(x0);
            if (xL) xL.textContent = formatNum(x0, 2);
            drawAll();
          };
          cv.addEventListener('pointerdown', (e) => {
            dragging = true;
            cv.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientX);
          });
          cv.addEventListener('pointermove', (e) => {
            if (dragging) updateFromPointer(e.clientX);
          });
          cv.addEventListener('pointerup', () => { dragging = false; });
          cv.addEventListener('pointercancel', () => { dragging = false; });
        });
      }
    }

    function stopAnimation() {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      const animBtn = document.getElementById(`${uid}-anim-btn`);
      if (animBtn) animBtn.textContent = '▶ Dekatkan h → 0';
    }

    function applyPreset(expr) {
      const p = PRESETS.find((item) => item.expr === expr) || PRESETS[0];
      selectedPreset = p;
      currentExpr = p.expr;
      engine = buildFunctionEngine(currentExpr);
      xMin = p.domain[0];
      xMax = p.domain[1];
      yMin = p.yRange[0];
      yMax = p.yRange[1];
      x0 = p.defaultX;
      renderShell();
    }

    function drawAll() {
      const canvasA = document.getElementById(`${uid}-canvas-a`);
      if (!canvasA) return;

      const legendEl = document.getElementById(`${uid}-legend`);
      const readoutEl = document.getElementById(`${uid}-readout`);
      const insightEl = document.getElementById(`${uid}-insight`);

      const y0 = engine.f(x0);
      const slope = engine.df(x0);

      if (currentMode === 'tangent') {
        const { ctx, w, h } = setupCanvas(canvasA);
        const { toPx, toPy } = drawAxesAndGrid(ctx, w, h, xMin, xMax, yMin, yMax, `f(x) = ${currentExpr}`);

        // Kurva f(x)
        plotCurve(ctx, engine.f, xMin, xMax, yMin, yMax, toPx, toPy, '#3b5bdb', 2.8);

        if (isFinite(y0) && isFinite(slope)) {
          // Garis singgung
          const tanFn = (x) => slope * (x - x0) + y0;
          plotCurve(ctx, tanFn, xMin, xMax, yMin, yMax, toPx, toPy, '#16a34a', 2.4);

          // Segitiga kemiringan (dx = 1)
          const px0 = toPx(x0), py0 = toPy(y0);
          const px1 = toPx(x0 + 1), py1 = toPy(y0 + slope);
          ctx.save();
          ctx.strokeStyle = 'rgba(22, 163, 74, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px1, py0);
          ctx.lineTo(px1, py1);
          ctx.stroke();
          ctx.restore();

          // Titik singgung
          drawPoint(ctx, px0, py0, '#dc2626', 6.5, `P(${formatNum(x0, 2)}, ${formatNum(y0, 2)})`);
        }

        legendEl.innerHTML = `
          <span class="legend-item"><span class="legend-swatch" style="background:#3b5bdb"></span> Kurva f(x)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#16a34a"></span> Garis Singgung</span>
          <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span> Titik Singgung P</span>
        `;

        const trendText = !isFinite(slope)
          ? 'Tidak terdefinisi'
          : Math.abs(slope) < 0.05
            ? 'Mendatar / Stasioner (→)'
            : slope > 0 ? 'Sedang Naik (↗)' : 'Sedang Turun (↘)';

        readoutEl.innerHTML = `
          <div class="readout-box"><div class="readout-label">Titik Singgung P(x₀, f(x₀))</div><div class="readout-val">(${formatNum(x0, 2)}, ${formatNum(y0, 3)})</div></div>
          <div class="readout-box"><div class="readout-label">Kemiringan f'(x₀)</div><div class="readout-val" style="color:var(--success)">${formatNum(slope, 3)}</div></div>
          <div class="readout-box"><div class="readout-label">Persamaan Garis Singgung</div><div class="readout-val">${formatLineEquation(slope, x0, y0)}</div></div>
          <div class="readout-box"><div class="readout-label">Arah Kurva di x₀</div><div class="readout-val">${trendText}</div></div>
        `;
        insightEl.innerHTML = '';

      } else if (currentMode === 'secant') {
        const { ctx, w, h } = setupCanvas(canvasA);
        const { toPx, toPy } = drawAxesAndGrid(ctx, w, h, xMin, xMax, yMin, yMax, `f(x) = ${currentExpr}`);

        plotCurve(ctx, engine.f, xMin, xMax, yMin, yMax, toPx, toPy, '#3b5bdb', 2.8);

        const x1 = x0 + hVal;
        const y1 = engine.f(x1);
        const secSlope = (isFinite(y0) && isFinite(y1)) ? (y1 - y0) / hVal : NaN;

        if (isFinite(y0) && isFinite(slope)) {
          // Garis singgung sejati (target limit)
          plotCurve(ctx, (x) => slope * (x - x0) + y0, xMin, xMax, yMin, yMax, toPx, toPy, '#16a34a', 2.4);
        }

        if (isFinite(y0) && isFinite(y1) && isFinite(secSlope)) {
          // Garis sekan
          plotCurve(ctx, (x) => secSlope * (x - x0) + y0, xMin, xMax, yMin, yMax, toPx, toPy, '#ea580c', 2.4, true);

          // Segitiga Δx dan Δy
          const px0 = toPx(x0), py0 = toPy(y0);
          const px1 = toPx(x1), py1 = toPy(y1);
          ctx.save();
          ctx.fillStyle = 'rgba(234, 88, 12, 0.10)';
          ctx.beginPath();
          ctx.moveTo(px0, py0);
          ctx.lineTo(px1, py0);
          ctx.lineTo(px1, py1);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#ea580c';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();

          drawPoint(ctx, px0, py0, '#dc2626', 6, 'P(x₀, f(x₀))');
          drawPoint(ctx, px1, py1, '#ea580c', 6, 'Q(x₀+h, f(x₀+h))');
        }

        legendEl.innerHTML = `
          <span class="legend-item"><span class="legend-swatch" style="background:#3b5bdb"></span> Kurva f(x)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#ea580c"></span> Garis Sekan (putus-putus)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#16a34a"></span> Garis Singgung (limit h → 0)</span>
        `;

        const diff = (isFinite(secSlope) && isFinite(slope)) ? Math.abs(secSlope - slope) : NaN;
        readoutEl.innerHTML = `
          <div class="readout-box"><div class="readout-label">Jarak h (Δx)</div><div class="readout-val">${formatNum(hVal, 3)}</div></div>
          <div class="readout-box"><div class="readout-label">Kemiringan Sekan</div><div class="readout-val" style="color:#ea580c">${formatNum(secSlope, 4)}</div></div>
          <div class="readout-box"><div class="readout-label">Kemiringan Singgung f'(x₀)</div><div class="readout-val" style="color:#16a34a">${formatNum(slope, 4)}</div></div>
          <div class="readout-box"><div class="readout-label">Selisih |Sekan − Singgung|</div><div class="readout-val">${formatNum(diff, 4)}</div></div>
        `;
        insightEl.innerHTML = `<div class="callout callout-tip" style="margin:0;"><div class="callout-title">💡 Amati Limitnya</div><div>Saat $h$ diperkecil menuju $0$, titik $Q$ bergerak menempel ke titik $P$ dan kemiringan garis sekan ($${formatNum(secSlope, 3)}$) semakin mendekati kemiringan garis singgung ($${formatNum(slope, 3)}$).</div></div>`;
        window.TurunanApp.mathUtils.renderMath(insightEl);

      } else if (currentMode === 'dual') {
        const canvasB = document.getElementById(`${uid}-canvas-b`);
        if (!canvasB) return;

        // Kiri: f(x)
        const a = setupCanvas(canvasA);
        const mapA = drawAxesAndGrid(a.ctx, a.w, a.h, xMin, xMax, yMin, yMax, `Fungsi Asal: f(x) = ${currentExpr}`);
        plotCurve(a.ctx, engine.f, xMin, xMax, yMin, yMax, mapA.toPx, mapA.toPy, '#3b5bdb', 2.8);
        if (isFinite(y0) && isFinite(slope)) {
          plotCurve(a.ctx, (x) => slope * (x - x0) + y0, xMin, xMax, yMin, yMax, mapA.toPx, mapA.toPy, '#16a34a', 2.2);
          drawPoint(a.ctx, mapA.toPx(x0), mapA.toPy(y0), '#dc2626', 6, `f(${formatNum(x0, 2)})`);
        }

        // Kanan: f'(x)
        const dfRange = computeAutoYRange({ f: engine.df }, xMin, xMax);
        const b = setupCanvas(canvasB);
        const mapB = drawAxesAndGrid(b.ctx, b.w, b.h, xMin, xMax, dfRange[0], dfRange[1], `Fungsi Turunan: f'(x)`);
        plotCurve(b.ctx, engine.df, xMin, xMax, dfRange[0], dfRange[1], mapB.toPx, mapB.toPy, '#0d9488', 2.8);
        if (isFinite(slope)) {
          // Garis vertikal panduan ke sumbu x
          b.ctx.save();
          b.ctx.strokeStyle = 'rgba(220, 38, 38, 0.45)';
          b.ctx.setLineDash([4, 4]);
          b.ctx.beginPath();
          b.ctx.moveTo(mapB.toPx(x0), mapB.toPy(0));
          b.ctx.lineTo(mapB.toPx(x0), mapB.toPy(slope));
          b.ctx.stroke();
          b.ctx.restore();
          drawPoint(b.ctx, mapB.toPx(x0), mapB.toPy(slope), '#dc2626', 6, `f'(${formatNum(x0, 2)}) = ${formatNum(slope, 2)}`);
        }

        legendEl.innerHTML = `
          <span class="legend-item"><span class="legend-swatch" style="background:#3b5bdb"></span> Grafik f(x)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#16a34a"></span> Garis Singgung f(x)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#0d9488"></span> Grafik f'(x)</span>
        `;

        readoutEl.innerHTML = `
          <div class="readout-box"><div class="readout-label">Nilai x₀</div><div class="readout-val">${formatNum(x0, 2)}</div></div>
          <div class="readout-box"><div class="readout-label">Tinggi Kurva f(x₀)</div><div class="readout-val">${formatNum(y0, 3)}</div></div>
          <div class="readout-box"><div class="readout-label">Tinggi Grafik Turunan f'(x₀)</div><div class="readout-val" style="color:var(--accent)">${formatNum(slope, 3)}</div></div>
        `;

        const relationMsg = !isFinite(slope)
          ? 'Turunan tidak terdefinisi pada titik ini.'
          : Math.abs(slope) < 0.08
            ? '<strong>f\'(x₀) ≈ 0</strong> → Grafik f\'(x) memotong sumbu-x, dan garis singgung f(x) tepat mendatar (titik stasioner)!'
            : slope > 0
              ? '<strong>f\'(x₀) &gt; 0</strong> (di atas sumbu-x) → Kurva f(x) di sebelah kiri sedang <strong>naik</strong>!'
              : '<strong>f\'(x₀) &lt; 0</strong> (di bawah sumbu-x) → Kurva f(x) di sebelah kiri sedang <strong>turun</strong>!';

        insightEl.innerHTML = `<div class="callout callout-formula" style="margin:0;"><div class="callout-title">🔗 Hubungan f(x) dan f'(x)</div><div>${relationMsg}</div></div>`;

      } else if (currentMode === 'extrema') {
        const { ctx, w, h } = setupCanvas(canvasA);
        const { toPx, toPy } = drawAxesAndGrid(ctx, w, h, xMin, xMax, yMin, yMax, `Analisis Kurva: f(x) = ${currentExpr}`);

        plotCurve(ctx, engine.f, xMin, xMax, yMin, yMax, toPx, toPy, '#3b5bdb', 2.8);
        plotCurve(ctx, engine.df, xMin, xMax, yMin, yMax, toPx, toPy, 'rgba(13, 148, 136, 0.45)', 1.8, true);

        const pts = findSpecialPoints(engine, xMin + 0.1, xMax - 0.1);

        pts.maxima.forEach((p) => drawPoint(ctx, toPx(p.x), toPy(p.y), '#16a34a', 7.5, `Maks (${formatNum(p.x, 2)}, ${formatNum(p.y, 2)})`));
        pts.minima.forEach((p) => drawPoint(ctx, toPx(p.x), toPy(p.y), '#dc2626', 7.5, `Min (${formatNum(p.x, 2)}, ${formatNum(p.y, 2)})`));
        pts.inflections.forEach((p) => drawPoint(ctx, toPx(p.x), toPy(p.y), '#9333ea', 7, `Belok (${formatNum(p.x, 2)}, ${formatNum(p.y, 2)})`));

        legendEl.innerHTML = `
          <span class="legend-item"><span class="legend-swatch" style="background:#3b5bdb"></span> Kurva f(x)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#0d9488"></span> Kurva f'(x) (putus-putus)</span>
          <span class="legend-item"><span class="legend-dot" style="background:#16a34a"></span> Maksimum Lokal</span>
          <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span> Minimum Lokal</span>
          <span class="legend-item"><span class="legend-dot" style="background:#9333ea"></span> Titik Belok</span>
        `;

        const fmtPts = (arr) => arr.length
          ? arr.map((p) => `(${formatNum(p.x, 2)}, ${formatNum(p.y, 2)})`).join(', ')
          : 'Tidak ada di rentang ini';

        readoutEl.innerHTML = `
          <div class="readout-box"><div class="readout-label">🟢 Titik Maksimum Lokal</div><div class="readout-val">${fmtPts(pts.maxima)}</div></div>
          <div class="readout-box"><div class="readout-label">🔴 Titik Minimum Lokal</div><div class="readout-val">${fmtPts(pts.minima)}</div></div>
          <div class="readout-box"><div class="readout-label">🟣 Titik Belok (f'' = 0)</div><div class="readout-val">${fmtPts(pts.inflections)}</div></div>
        `;
        insightEl.innerHTML = `<div class="callout callout-tip" style="margin:0;"><div class="callout-title">💡 Cara Membaca Penanda</div><div>Di titik maksimum dan minimum lokal, kurva $f'(x)$ (putus-putus) memotong sumbu-$x$ ($f'(x) = 0$). Di titik belok, kelengkungan kurva $f(x)$ berubah dari cekung ke bawah menjadi cekung ke atas (atau sebaliknya).</div></div>`;
        window.TurunanApp.mathUtils.renderMath(insightEl);
      }
    }

    // Re-render saat ukuran layar atau tema berubah
    const onResize = () => drawAll();
    window.addEventListener('resize', onResize);
    window.addEventListener('turunanku:themechange', onResize);

    renderShell();

    return {
      destroy() {
        stopAnimation();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('turunanku:themechange', onResize);
      }
    };
  }

  /**
   * Halaman Visualisasi Interaktif Penuh (#visualisasi).
   */
  function renderVisualizerPage(container) {
    container.innerHTML = `
      <div style="margin-bottom:18px;">
        <h1 style="margin-bottom:6px;">📈 Visualisasi Interaktif Turunan</h1>
        <p style="color:var(--text-secondary); margin:0;">
          Geser titik $x_0$, dekatkan $h \\to 0$, bandingkan grafik $f(x)$ dengan $f'(x)$, atau temukan titik maksimum, minimum, dan titik belok secara langsung.
        </p>
      </div>
      <div id="full-viz-mount"></div>
    `;
    window.TurunanApp.mathUtils.renderMath(container);
    const mountEl = document.getElementById('full-viz-mount');
    return mountVisualizer(mountEl, { mode: 'tangent', preset: 'x^3 - 3*x', embedded: false });
  }

  window.TurunanApp.visualizer = {
    mountVisualizer,
    renderVisualizerPage,
    buildFunctionEngine,
    setupCanvas,
    drawAxesAndGrid,
    plotCurve,
    drawPoint
  };
})();
