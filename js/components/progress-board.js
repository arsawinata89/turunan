/**
 * js/components/progress-board.js
 * Papan Progres: menampilkan bab selesai, skor kuis & ujian,
 * deteksi topik yang masih lemah beserta saran mengulang, dan opsi reset.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function renderProgressPage(container) {
    const st = window.TurunanApp.state;
    const appState = st.getState();
    const chapters = (window.TurunanApp.chaptersMeta || []).filter((c) => c.ready);
    const progress = st.getOverallProgress();
    const weakTopics = st.getWeakTopics();
    const { escapeHtml } = window.TurunanApp.mathUtils;

    const quizEntries = Object.values(appState.quizScores || {});
    const avgQuiz = quizEntries.length > 0
      ? Math.round(quizEntries.reduce((acc, q) => acc + q.bestScore, 0) / quizEntries.length)
      : null;

    const bestExam = appState.examHistory && appState.examHistory.length > 0
      ? Math.max(...appState.examHistory.map((e) => e.score))
      : null;

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
        <div>
          <h1 style="margin-bottom:4px;">🏆 Papan Progres Belajar</h1>
          <p style="color:var(--text-secondary); margin:0;">Pantau perkembangan belajarmu, nilai kuis, dan topik yang perlu diulang.</p>
        </div>
        <button type="button" id="reset-progress-btn" class="btn btn-danger-outline btn-sm">🗑️ Reset Progres</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${progress.percentReady}%</div>
          <div class="stat-label">Progres Bab (${progress.completedCount}/${progress.readyCount} selesai)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${avgQuiz !== null ? avgQuiz + '%' : '—'}</div>
          <div class="stat-label">Rata-rata Kuis Terbaik</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${bestExam !== null ? bestExam + '%' : '—'}</div>
          <div class="stat-label">Skor Ujian Akhir Terbaik</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${weakTopics.length}</div>
          <div class="stat-label">Topik Perlu Diulang</div>
        </div>
      </div>

      <!-- Topik yang Masih Lemah & Saran Mengulang -->
      <section class="card section-gap">
        <h2 style="font-size:1.18rem; margin-bottom:10px;">🎯 Topik yang Perlu Diperkuat</h2>
        ${weakTopics.length === 0 ? `
          <div class="callout callout-tip" style="margin:0;">
            <div class="callout-title">✅ Tidak Ada Topik Lemah Terdeteksi</div>
            <div>
              ${quizEntries.length === 0
                ? 'Kamu belum mengerjakan kuis bab. Mulailah belajar dari Bab 1 dan coba kuisnya untuk memetakan kekuatan dan kelemahanmu!'
                : 'Semua bab yang sudah kamu kerjakan memiliki skor dan akurasi yang baik (≥ 75%). Pertahankan!'}
            </div>
          </div>
        ` : `
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${weakTopics.map((item) => `
              <div class="callout callout-mistake" style="margin:0;">
                <div class="callout-title">Bab ${item.chapter.id}: ${escapeHtml(item.chapter.title)}</div>
                <ul style="margin-bottom:10px;">
                  ${item.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
                  <li><strong>Saran:</strong> Baca ulang kotak "Rumus Penting" dan "Kesalahan Umum", lalu kerjakan kembali latihan soalnya.</li>
                </ul>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <a href="#bab/${item.chapter.id}" class="btn btn-secondary btn-sm">📖 Ulangi Materi</a>
                  <a href="#latihan/${item.chapter.id}" class="btn btn-primary btn-sm">✏️ Latihan Lagi</a>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </section>

      <!-- Rincian Per Bab -->
      <section class="card section-gap">
        <h2 style="font-size:1.18rem; margin-bottom:12px;">📊 Rincian Pencapaian Per Bab</h2>
        <div style="overflow-x:auto;">
          <table class="cheat-table">
            <thead>
              <tr>
                <th>Bab</th>
                <th>Status</th>
                <th>Latihan Soal</th>
                <th>Skor Kuis Terbaik</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${chapters.map((ch) => {
                const done = st.isChapterCompleted(ch.id);
                const prac = st.getChapterPracticeSummary(ch.id, 10);
                const quiz = appState.quizScores[String(ch.id)];
                return `
                  <tr>
                    <td><strong>Bab ${ch.id}:</strong> ${escapeHtml(ch.title)}</td>
                    <td>${done ? '<span class="badge badge-success">✓ Selesai</span>' : '<span class="badge badge-muted">Belum</span>'}</td>
                    <td>${prac.attempted > 0 ? `${prac.correct}/${prac.attempted} benar (${prac.accuracy}%)` : 'Belum dicoba'}</td>
                    <td>${quiz ? `<strong>${quiz.bestScore}%</strong> (${quiz.attempts}x)` : 'Belum'}</td>
                    <td>
                      <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <a href="#bab/${ch.id}" class="btn btn-secondary btn-sm">Materi</a>
                        <a href="#kuis/${ch.id}" class="btn btn-soft btn-sm">Kuis</a>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Riwayat Ujian Akhir -->
      <section class="card section-gap">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <h2 style="font-size:1.18rem; margin:0;">📝 Riwayat Ujian Akhir</h2>
          <a href="#ujian" class="btn btn-primary btn-sm">Mulai Ujian Akhir</a>
        </div>
        ${(!appState.examHistory || appState.examHistory.length === 0) ? `
          <p style="color:var(--text-muted); margin:0;">Belum ada riwayat Ujian Akhir. Selesaikan materi yang tersedia lalu tantang dirimu di Ujian Akhir!</p>
        ` : `
          <table class="cheat-table">
            <thead><tr><th>Tanggal</th><th>Skor</th><th>Benar / Total</th><th>Keterangan</th></tr></thead>
            <tbody>
              ${appState.examHistory.slice(0, 8).map((ex) => {
                const d = new Date(ex.date);
                const dateStr = isNaN(d.getTime()) ? '-' : d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
                return `
                  <tr>
                    <td>${dateStr}</td>
                    <td><strong>${ex.score}%</strong></td>
                    <td>${ex.correct} / ${ex.total}</td>
                    <td>${ex.score >= 75 ? '<span class="badge badge-success">Lulus</span>' : '<span class="badge badge-warning">Perlu Latihan</span>'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        `}
      </section>
    `;

    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.confirm('Yakin ingin menghapus seluruh progres belajar, skor latihan, dan riwayat kuis?')) {
          st.resetAllProgress();
          st.showToast('Seluruh progres belajar telah direset.');
          window.TurunanApp.sidebar.renderSidebar(window.location.hash);
          renderProgressPage(container);
        }
      });
    }
  }

  window.TurunanApp.progressBoard = {
    renderProgressPage
  };
})();
