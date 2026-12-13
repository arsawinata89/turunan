/**
 * js/components/chapter-view.js
 * Menampilkan halaman materi bab:
 * - Tujuan belajar, penjelasan konsep, Rumus Penting, Tips, Kesalahan Umum
 * - Visualisasi interaktif tersemat
 * - Contoh soal langkah demi langkah (buka satu langkah per klik)
 * - Latihan singkat + tautan ke Latihan Soal & Kuis Akhir Bab
 * - Navigasi Sebelumnya / Berikutnya
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function renderChapterPage(container, chapterId) {
    const id = Number(chapterId);
    const metaList = window.TurunanApp.chaptersMeta || [];
    const meta = metaList.find((c) => c.id === id);
    const content = window.TurunanApp.chaptersContent && window.TurunanApp.chaptersContent[id];
    const st = window.TurunanApp.state;
    const { renderMath, escapeHtml } = window.TurunanApp.mathUtils;

    if (!meta) {
      container.innerHTML = `<div class="card"><h2>Bab tidak ditemukan</h2><a href="#beranda" class="btn btn-primary">Kembali ke Beranda</a></div>`;
      return null;
    }

    // Jika bab tahap berikutnya (Bab 6–15)
    if (!meta.ready || !content) {
      const prevMeta = metaList.find((c) => c.id === id - 1);
      const nextMeta = metaList.find((c) => c.id === id + 1);
      container.innerHTML = `
        <div class="card">
          <span class="badge badge-muted" style="margin-bottom:10px;">Tahap ${meta.stage} — Menunggu Konfirmasi Lanjutan</span>
          <h1 style="margin-bottom:8px;">Bab ${meta.id}: ${escapeHtml(meta.title)}</h1>
          <p style="color:var(--text-secondary);">${escapeHtml(meta.shortDesc)}</p>
          <div class="callout callout-formula">
            <div class="callout-title">🗺️ Peta Belajar Bertahap</div>
            <div>
              Saat ini <strong>Bab 1 sampai Bab 10</strong> beserta visualisasi interaktif, kalkulator turunan, 100 soal latihan, kuis bab, ujian akhir, dan rangkuman rumus sudah siap digunakan.
              Bab ${meta.id} akan diisi penuh pada Tahap 3 (Penerapan Turunan: Bab 11–15) setelah kamu mengonfirmasi!
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
            <a href="#beranda" class="btn btn-primary">🏠 Kembali ke Beranda</a>
            <a href="#rangkuman" class="btn btn-secondary">📄 Lihat Rumus Ringkas di Cheat Sheet</a>
            <a href="#kalkulator" class="btn btn-soft">🧮 Coba di Kalkulator Turunan</a>
          </div>
        </div>
        <div class="chapter-nav-footer">
          ${prevMeta ? `<a href="#bab/${prevMeta.id}" class="btn btn-secondary">← Bab ${prevMeta.id}: ${escapeHtml(prevMeta.title)}</a>` : '<span></span>'}
          ${nextMeta ? `<a href="#bab/${nextMeta.id}" class="btn btn-secondary">Bab ${nextMeta.id}: ${escapeHtml(nextMeta.title)} →</a>` : '<span></span>'}
        </div>
      `;
      return null;
    }

    st.setLastVisitedChapter(id);
    const isDone = st.isChapterCompleted(id);
    const prevMeta = metaList.find((c) => c.id === id - 1);
    const nextMeta = metaList.find((c) => c.id === id + 1);

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
        <div>
          <span class="badge badge-primary" style="margin-bottom:8px;">BAB ${content.id} · Tingkat ${escapeHtml(meta.level)}</span>
          <h1 style="margin-bottom:6px;">${escapeHtml(content.title)}</h1>
          <p style="color:var(--text-secondary); margin:0;">${escapeHtml(content.subtitle)}</p>
        </div>
        <button id="toggle-complete-btn" type="button" class="btn ${isDone ? 'btn-success' : 'btn-secondary'}">
          ${isDone ? '✓ Bab Selesai' : '○ Tandai Selesai'}
        </button>
      </div>

      <!-- Tujuan Belajar -->
      <div class="callout callout-goal">
        <div class="callout-title">🎯 Tujuan Belajar</div>
        <ul>
          ${content.goals.map((g) => `<li>${g}</li>`).join('')}
        </ul>
      </div>

      <!-- Penjelasan Konsep -->
      <article class="card">
        ${content.sections.map((sec) => `
          <section style="margin-bottom:20px;">
            <h2 style="font-size:1.22rem; margin-bottom:8px; color:var(--text-primary);">${sec.heading}</h2>
            <div>${sec.body}</div>
          </section>
        `).join('')}

        <!-- Rumus Penting -->
        <div class="callout callout-formula">
          <div class="callout-title">📌 Rumus Penting</div>
          <div>${content.formulaBox}</div>
        </div>

        <!-- Tips -->
        <div class="callout callout-tip">
          <div class="callout-title">💡 Tips Cepat &amp; Mudah Diingat</div>
          <div>${content.tipsBox}</div>
        </div>

        <!-- Kesalahan Umum -->
        <div class="callout callout-mistake">
          <div class="callout-title">⚠️ Kesalahan Umum yang Perlu Dihindari</div>
          <div>${content.mistakesBox}</div>
        </div>
      </article>

      <!-- Visualisasi Interaktif Tersemat -->
      ${content.embeddedViz ? `<div id="chapter-embedded-viz" class="section-gap"></div>` : ''}

      <!-- Contoh Soal Langkah demi Langkah -->
      <section class="section-gap">
        <div style="margin-bottom:10px;">
          <h2 style="margin-bottom:4px;">🪜 Contoh Soal Langkah demi Langkah</h2>
          <p style="color:var(--text-secondary); margin:0; font-size:0.92rem;">
            Klik <strong>"Langkah berikutnya"</strong> untuk membuka penyelesaian secara bertahap agar kamu bisa mencoba menebak langkah selanjutnya terlebih dahulu.
          </p>
        </div>

        ${content.examples.map((ex, exIdx) => `
          <div class="example-card" data-example-index="${exIdx}">
            <div class="example-header">
              <span class="badge badge-primary">${escapeHtml(ex.title)}</span>
              <span class="step-counter" style="font-size:0.82rem; color:var(--text-muted); font-weight:600;">
                Terbuka: <span class="opened-count">0</span> / ${ex.steps.length} langkah
              </span>
            </div>
            <div class="example-question">${ex.question}</div>
            <div class="steps-list" id="example-steps-${exIdx}"></div>
            <div class="example-controls">
              <button type="button" class="btn btn-primary btn-sm next-step-btn" data-ex="${exIdx}">
                👉 Langkah berikutnya
              </button>
              <button type="button" class="btn btn-secondary btn-sm show-all-btn" data-ex="${exIdx}">
                Tampilkan semua
              </button>
              <button type="button" class="btn btn-secondary btn-sm reset-steps-btn" data-ex="${exIdx}">
                ↺ Ulangi
              </button>
            </div>
          </div>
        `).join('')}
      </section>

      <!-- Ajakan Latihan & Kuis Akhir Bab -->
      <section class="card section-gap" style="background:linear-gradient(135deg, var(--primary-soft), var(--accent-soft)); border-color:var(--primary-border);">
        <h2 style="margin-bottom:6px; font-size:1.2rem;">🚀 Siap Menguji Pemahaman Bab ${content.id}?</h2>
        <p style="color:var(--text-secondary); margin-top:0;">
          Kerjakan 10 soal latihan bertingkat (Mudah, Sedang, Sulit) lengkap dengan petunjuk bertahap, atau langsung ikut Kuis Akhir Bab berbatas waktu.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="#latihan/${content.id}" class="btn btn-primary">✏️ Latihan Soal Bab ${content.id} (10 Soal)</a>
          <a href="#kuis/${content.id}" class="btn btn-secondary">⏱️ Kuis Akhir Bab ${content.id}</a>
        </div>
      </section>

      <!-- Navigasi Sebelumnya / Berikutnya -->
      <nav class="chapter-nav-footer" aria-label="Navigasi antar bab">
        ${prevMeta
          ? `<a href="#bab/${prevMeta.id}" class="btn btn-secondary">← Bab ${prevMeta.id}: ${escapeHtml(prevMeta.title)}</a>`
          : `<a href="#beranda" class="btn btn-secondary">← Kembali ke Beranda</a>`}
        ${nextMeta
          ? `<a href="#bab/${nextMeta.id}" class="btn btn-primary">Bab ${nextMeta.id}: ${escapeHtml(nextMeta.title)} →</a>`
          : `<a href="#ujian" class="btn btn-primary">Lanjut ke Ujian Akhir →</a>`}
      </nav>
    `;

    // Render rumus KaTeX
    renderMath(container);

    // Tombol Tandai Bab Selesai
    const toggleBtn = document.getElementById('toggle-complete-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nowDone = st.toggleChapterCompleted(id);
        toggleBtn.className = `btn ${nowDone ? 'btn-success' : 'btn-secondary'}`;
        toggleBtn.textContent = nowDone ? '✓ Bab Selesai' : '○ Tandai Selesai';
        st.showToast(nowDone ? `Bab ${id} ditandai selesai!` : `Status selesai Bab ${id} dibatalkan.`);
        window.TurunanApp.sidebar.renderSidebar(window.location.hash);
      });
    }

    // Interaksi contoh soal langkah demi langkah
    const openedSteps = content.examples.map(() => 0);

    function renderExampleSteps(exIdx) {
      const ex = content.examples[exIdx];
      const count = openedSteps[exIdx];
      const listEl = document.getElementById(`example-steps-${exIdx}`);
      const cardEl = container.querySelector(`.example-card[data-example-index="${exIdx}"]`);
      if (!listEl || !cardEl) return;

      listEl.innerHTML = ex.steps.slice(0, count).map((step) => `
        <div class="step-item">
          <div class="step-label">${step.label}</div>
          <div class="step-math">${step.math}</div>
          <p class="step-note">${step.note}</p>
        </div>
      `).join('');

      cardEl.querySelector('.opened-count').textContent = String(count);
      const nextBtn = cardEl.querySelector('.next-step-btn');
      if (nextBtn) {
        nextBtn.disabled = count >= ex.steps.length;
        nextBtn.textContent = count >= ex.steps.length ? '✓ Semua langkah terbuka' : '👉 Langkah berikutnya';
      }
      renderMath(listEl);
    }

    container.querySelectorAll('.next-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.ex);
        if (openedSteps[exIdx] < content.examples[exIdx].steps.length) {
          openedSteps[exIdx]++;
          renderExampleSteps(exIdx);
        }
      });
    });

    container.querySelectorAll('.show-all-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.ex);
        openedSteps[exIdx] = content.examples[exIdx].steps.length;
        renderExampleSteps(exIdx);
      });
    });

    container.querySelectorAll('.reset-steps-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.ex);
        openedSteps[exIdx] = 0;
        renderExampleSteps(exIdx);
      });
    });

    // Pasang visualisasi interaktif tersemat jika ada
    let vizHandle = null;
    if (content.embeddedViz) {
      const vizMount = document.getElementById('chapter-embedded-viz');
      if (vizMount) {
        vizHandle = window.TurunanApp.visualizer.mountVisualizer(vizMount, {
          mode: content.embeddedViz.mode,
          preset: content.embeddedViz.preset,
          title: content.embeddedViz.title,
          embedded: true
        });
      }
    }

    return vizHandle;
  }

  window.TurunanApp.chapterView = {
    renderChapterPage
  };
})();
