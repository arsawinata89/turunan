/**
 * js/math-utils.js
 * Utilitas rendering KaTeX, pemeriksaan kesetaraan jawaban matematika (math.js),
 * pengacakan soal (Fisher-Yates), dan pemformatan angka.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  /**
   * Render semua rumus LaTeX di dalam elemen menggunakan KaTeX auto-render.
   * Delimiter: $$...$$ untuk display dan $...$ untuk inline.
   */
  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        console.warn('KaTeX auto-render warning:', e);
      }
    } else {
      // Jika script KaTeX masih memuat, coba ulang sebentar lagi
      setTimeout(() => {
        if (typeof window.renderMathInElement === 'function') {
          window.renderMathInElement(container, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false,
            strict: false
          });
        }
      }, 250);
    }
  }

  /**
   * Render satu string LaTeX ke HTML string (dengan fallback aman).
   */
  function texToHtml(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        return escapeHtml(tex);
      }
    }
    return displayMode ? `$$${escapeHtml(tex)}$$` : `$${escapeHtml(tex)}$`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Normalisasi input ekspresi matematika dari siswa (mendukung koma desimal,
   * tanda minus Unicode, tanda kali × atau ·, pangkat implisit, dll.)
   */
  function normalizeExpr(raw) {
    if (raw === null || raw === undefined) return '';
    return String(raw)
      .trim()
      .replace(/−/g, '-')
      .replace(/×|·/g, '*')
      .replace(/÷/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/√\(([^)]+)\)/g, 'sqrt($1)')
      .replace(/√([a-zA-Z0-9]+)/g, 'sqrt($1)')
      .replace(/,/g, '.')
      .replace(/\s+/g, '');
  }

  /**
   * Memeriksa apakah jawaban isian singkat siswa ekuivalen secara matematis
   * dengan kunci jawaban. Mendukung angka, pecahan, dan ekspresi bervariabel x.
   */
  function isMathAnswerCorrect(userInput, acceptedList) {
    const cleanedUser = normalizeExpr(userInput);
    if (!cleanedUser) return false;

    const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];

    // 1. Cek kecocokan string langsung setelah normalisasi
    for (const acc of list) {
      if (cleanedUser.toLowerCase() === normalizeExpr(acc).toLowerCase()) {
        return true;
      }
    }

    // 2. Cek kesetaraan matematis dengan math.js di beberapa titik uji
    if (window.math && typeof window.math.compile === 'function') {
      try {
        const userCompiled = window.math.compile(cleanedUser);
        for (const acc of list) {
          const accCompiled = window.math.compile(normalizeExpr(acc));
          const testPoints = [0.7, 1.3, 2.1, 3.5, 4.2];
          let validChecks = 0;
          let allMatch = true;

          for (const xVal of testPoints) {
            try {
              const u = userCompiled.evaluate({ x: xVal, t: xVal });
              const a = accCompiled.evaluate({ x: xVal, t: xVal });
              if (typeof u === 'number' && typeof a === 'number' && isFinite(u) && isFinite(a)) {
                validChecks++;
                if (Math.abs(u - a) > 1e-4 * Math.max(1, Math.abs(a))) {
                  allMatch = false;
                  break;
                }
              }
            } catch (_) {
              // Lewati titik di luar domain (mis. akar negatif atau bagi nol)
            }
          }

          if (allMatch && validChecks >= 3) {
            return true;
          }
        }
      } catch (_) {
        // Input tidak dapat di-parse sebagai ekspresi matematika
      }
    }

    return false;
  }

  /**
   * Pengacakan array Fisher-Yates (tidak mengubah array asli).
   */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Format angka rapi untuk tampilan UI & grafik.
   */
  function formatNum(n, digits) {
    if (!isFinite(n)) return 'Tak terdefinisi';
    const d = digits !== undefined ? digits : 3;
    const rounded = Math.abs(n) < 1e-9 ? 0 : Number(n.toFixed(d));
    return String(rounded);
  }

  /**
   * Format persamaan garis singgung y = m(x - x0) + y0 dalam bentuk y = mx + c.
   */
  function formatLineEquation(m, x0, y0) {
    if (!isFinite(m) || !isFinite(y0)) return 'Tidak terdefinisi';
    const c = y0 - m * x0;
    const mR = Math.abs(m) < 1e-6 ? 0 : Number(m.toFixed(2));
    const cR = Math.abs(c) < 1e-6 ? 0 : Number(c.toFixed(2));

    if (mR === 0) return `y = ${cR}`;
    const mStr = mR === 1 ? 'x' : mR === -1 ? '-x' : `${mR}x`;
    if (cR === 0) return `y = ${mStr}`;
    return cR > 0 ? `y = ${mStr} + ${cR}` : `y = ${mStr} - ${Math.abs(cR)}`;
  }

  window.TurunanApp.mathUtils = {
    renderMath,
    texToHtml,
    escapeHtml,
    normalizeExpr,
    isMathAnswerCorrect,
    shuffleArray,
    formatNum,
    formatLineEquation
  };
})();
