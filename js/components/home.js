/**
 * js/components/home.js
 * Halaman Beranda: ringkasan progres belajar (persen), tombol "Lanjutkan belajar",
 * akses cepat fitur utama, dan daftar seluruh 15 bab materi.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function renderHomePage(container) {
    const st = window.TurunanApp.state;
    const chapters = window.TurunanApp.chaptersMeta || [];
    const progress = st.getOverallProgress();
    const continueId = st.getContinueChapterId();
    const continueChapter = chapters.find((c) => c.id === continueId) || chapters[0];
    const appState = st.getState();
    const { escapeHtml } = window.TurunanApp.mathUtils;

    container.innerHTML = `
      <section class="hero-card">
        <div class="hero-top">
          <div>
            <span class="badge badge-success" style="margin-bottom:10px;">✅ Lengkap: 15 Bab · 45 Contoh Bertahap · 150 Soal Interaktif</span>
            <h1 class="hero-title">Belajar Turunan Jadi Jelas, Visual, dan Terarah</h1>
            <p class="hero-desc">
              Pelajari materi turunan (diferensial) dari dasar sampai penerapan secara mandiri:
              baca penjelasan ringkas, buka contoh langkah demi langkah, geser grafik interaktif, lalu uji pemahamanmu.
            </p>
          </div>
        </div>

        <div class="hero-progress-box">
          <div class="hero-progress-header">
            <span>Progres Belajar Bab Tersedia (${progress.completedCount} dari ${progress.readyCount} bab selesai)</span>
            <span style="color:var(--primary); font-size:1.05rem;">${progress.percentReady}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${progress.percentReady}%;"></div>
          </div>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            Seluruh ${progress.totalChapters} bab materi turunan (dari dasar limit hingga penerapan optimasi &amp; laju berkaitan) siap dipelajari secara mandiri.
          </div>
        </div>

        <div class="hero-actions">
          <a href="#bab/${continueChapter.id}" class="btn btn-primary">
            ▶ Lanjutkan Belajar: Bab ${continueChapter.id} — ${escapeHtml(continueChapter.title)}
          </a>
          <a href="#visualisasi" class="btn btn-secondary">📈 Coba Visualisasi Garis Singgung</a>
          <a href="#kalkulator" class="btn btn-secondary">🧮 Kalkulator Turunan</a>
        </div>
      </section>

      <section class="quick-grid" aria-label="Fitur utama">
        <a href="#visualisasi" class="quick-card">
          <div class="quick-icon">📐</div>
          <div>
            <h3>Visualisasi Interaktif</h3>
            <p>Garis singgung, sekan h → 0, f(x) vs f'(x), &amp; titik ekstrem.</p>
          </div>
        </a>
        <a href="#kalkulator" class="quick-card">
          <div class="quick-icon">🧮</div>
          <div>
            <h3>Kalkulator Turunan</h3>
            <p>Hitung turunan simbolik lengkap dengan langkah ringkas &amp; grafik.</p>
          </div>
        </a>
        <a href="#ujian" class="quick-card">
          <div class="quick-icon">⏱️</div>
          <div>
            <h3>Ujian Akhir</h3>
            <p>Uji campuran berbatas waktu dengan skor &amp; ulasan pembahasan.</p>
          </div>
        </a>
        <a href="#rangkuman" class="quick-card">
          <div class="quick-icon">📄</div>
          <div>
            <h3>Rangkuman Rumus</h3>
            <p>Cheat sheet satu halaman yang rapi untuk dicetak atau PDF.</p>
          </div>
        </a>
      </section>

      <section style="margin-top:28px;">
        <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px;">
          <h2 style="margin:0;">📚 Daftar Bab Materi Turunan</h2>
          <a href="#progres" style="font-size:0.9rem; font-weight:600;">Lihat Papan Progres →</a>
        </div>

        <div class="chapter-grid">
          ${chapters.map((ch) => {
            const done = st.isChapterCompleted(ch.id);
            const quiz = appState.quizScores[String(ch.id)];
            const prac = st.getChapterPracticeSummary(ch.id, 10);

            const statusBadge = !ch.ready
              ? '<span class="badge badge-muted">Tahap Berikutnya</span>'
              : done
                ? '<span class="badge badge-success">✓ Selesai</span>'
                : '<span class="badge badge-primary">Siap Dipelajari</span>';

            return `
              <article class="chapter-card ${ch.ready ? 'ready' : 'upcoming'}">
                <div class="chapter-card-head">
                  <span style="font-size:0.8rem; font-weight:800; color:var(--primary);">BAB ${ch.id} · ${escapeHtml(ch.level)}</span>
                  ${statusBadge}
                </div>
                <h3>${escapeHtml(ch.title)}</h3>
                <p>${escapeHtml(ch.shortDesc)}</p>
                ${ch.ready ? `
                  <div style="font-size:0.8rem; color:var(--text-muted); display:flex; gap:12px; flex-wrap:wrap;">
                    <span>Latihan: ${prac.correct}/${prac.total} benar</span>
                    <span>Kuis: ${quiz ? quiz.bestScore + '%' : 'Belum'}</span>
                  </div>
                  <div class="chapter-card-footer">
                    <a href="#bab/${ch.id}" class="btn btn-primary btn-sm">Buka Materi</a>
                    <div style="display:flex; gap:6px;">
                      <a href="#latihan/${ch.id}" class="btn btn-soft btn-sm">Latihan</a>
                      <a href="#kuis/${ch.id}" class="btn btn-secondary btn-sm">Kuis</a>
                    </div>
                  </div>
                ` : `
                  <div class="chapter-card-footer">
                    <span style="font-size:0.8rem; color:var(--text-muted);">Akan ditambahkan di Tahap ${ch.stage}</span>
                    <a href="#bab/${ch.id}" class="btn btn-secondary btn-sm">Pratinjau</a>
                  </div>
                `}
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  window.TurunanApp.home = {
    renderHomePage
  };
})();
