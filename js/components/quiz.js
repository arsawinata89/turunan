/**
 * js/components/quiz.js
 * Mesin Kuis Akhir Bab (6 soal, 8 menit) & Ujian Akhir (15 soal campuran, 20 menit)
 * dengan batas waktu mundur, navigasi nomor soal, skor otomatis, dan ulasan jawaban lengkap.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /**
   * Mesin kuis umum yang dipakai baik untuk Kuis Akhir Bab maupun Ujian Akhir.
   */
  function mountTimedAssessment(container, config) {
    const { renderMath, isMathAnswerCorrect, escapeHtml } = window.TurunanApp.mathUtils;
    const st = window.TurunanApp.state;

    const questions = config.questions;
    const totalSeconds = config.durationSeconds;
    let remaining = totalSeconds;
    let timerInterval = null;
    let phase = 'intro'; // 'intro' | 'running' | 'review'
    let currentIdx = 0;
    const userAnswers = new Array(questions.length).fill(null);

    function clearTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function startAssessment() {
      phase = 'running';
      remaining = totalSeconds;
      currentIdx = 0;
      userAnswers.fill(null);
      render();

      clearTimer();
      timerInterval = setInterval(() => {
        remaining--;
        const timerEl = document.getElementById('quiz-timer-badge');
        if (timerEl) {
          timerEl.textContent = `⏱️ ${formatTime(Math.max(0, remaining))}`;
          timerEl.classList.toggle('warning', remaining <= 60);
        }
        if (remaining <= 0) {
          clearTimer();
          st.showToast('Waktu habis! Jawabanmu otomatis dikumpulkan.');
          finishAssessment();
        }
      }, 1000);
    }

    function evaluateQuestion(q, ans) {
      if (ans === null || ans === undefined || ans === '') return false;
      if (q.type === 'mcq') return Number(ans) === q.answerIndex;
      return isMathAnswerCorrect(ans, q.acceptedAnswers);
    }

    function finishAssessment() {
      clearTimer();
      phase = 'review';

      let correctCount = 0;
      const byChapter = {};

      questions.forEach((q, idx) => {
        const ok = evaluateQuestion(q, userAnswers[idx]);
        if (ok) correctCount++;
        const cid = q.chapterId || config.chapterId || 0;
        if (!byChapter[cid]) byChapter[cid] = { correct: 0, total: 0 };
        byChapter[cid].total++;
        if (ok) byChapter[cid].correct++;
      });

      const scorePercent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

      if (config.isFinalExam) {
        st.recordExamResult({
          score: scorePercent,
          correct: correctCount,
          total: questions.length,
          byChapter
        });
      } else {
        st.recordQuizScore(config.chapterId, scorePercent, correctCount, questions.length);
      }

      window.TurunanApp.sidebar.renderSidebar(window.location.hash);
      render({ correctCount, scorePercent, byChapter });
    }

    function render(reviewData) {
      if (phase === 'intro') {
        container.innerHTML = `
          <div class="card" style="max-width:680px; margin:0 auto;">
            <span class="badge badge-primary" style="margin-bottom:10px;">${config.isFinalExam ? 'Ujian Akhir' : 'Kuis Akhir Bab'}</span>
            <h1 style="margin-bottom:8px;">${escapeHtml(config.title)}</h1>
            <p style="color:var(--text-secondary);">${escapeHtml(config.description)}</p>

            <div class="stats-grid" style="margin-top:18px;">
              <div class="stat-card">
                <div class="stat-value">${questions.length}</div>
                <div class="stat-label">Jumlah Soal Acak</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">${Math.round(totalSeconds / 60)} mnt</div>
                <div class="stat-label">Batas Waktu</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">75%</div>
                <div class="stat-label">Target Tuntas</div>
              </div>
            </div>

            <div class="callout callout-tip" style="margin-top:0;">
              <div class="callout-title">📌 Aturan Pengerjaan</div>
              <ul>
                <li>Kamu dapat berpindah antar nomor soal sebelum menekan tombol <strong>Kumpulkan</strong>.</li>
                <li>Timer berjalan otomatis. Jika waktu habis, jawaban yang sudah diisi langsung dinilai.</li>
                <li>Setelah selesai, kamu akan langsung melihat skor beserta ulasan pembahasan tiap soal.</li>
              </ul>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:18px;">
              <button type="button" id="start-quiz-btn" class="btn btn-primary">🚀 Mulai Sekarang</button>
              <a href="${config.backHref}" class="btn btn-secondary">← Kembali</a>
            </div>
          </div>
        `;
        document.getElementById('start-quiz-btn').addEventListener('click', startAssessment);
        return;
      }

      if (phase === 'running') {
        const q = questions[currentIdx];
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const answeredCount = userAnswers.filter((a) => a !== null && a !== '').length;

        container.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <div>
              <h1 style="margin:0; font-size:1.35rem;">${escapeHtml(config.title)}</h1>
              <span style="font-size:0.84rem; color:var(--text-muted);">Terjawab: ${answeredCount} / ${questions.length}</span>
            </div>
            <div id="quiz-timer-badge" class="quiz-timer ${remaining <= 60 ? 'warning' : ''}">⏱️ ${formatTime(remaining)}</div>
          </div>

          <div class="quiz-dots" aria-label="Navigasi nomor soal">
            ${questions.map((_, idx) => {
              const isAns = userAnswers[idx] !== null && userAnswers[idx] !== '';
              const cls = ['quiz-dot', idx === currentIdx ? 'current' : '', isAns ? 'answered' : ''].filter(Boolean).join(' ');
              return `<button type="button" class="${cls}" data-goto="${idx}">${idx + 1}</button>`;
            }).join('')}
          </div>

          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px; flex-wrap:wrap;">
              <span style="font-weight:800; color:var(--primary);">Soal ${currentIdx + 1} dari ${questions.length}</span>
              ${q.chapterId ? `<span class="badge badge-muted">Bab ${q.chapterId}</span>` : ''}
            </div>

            <div style="font-size:1.05rem; font-weight:600; margin-bottom:16px;">${q.prompt}</div>

            ${q.type === 'mcq' ? `
              <div class="option-list">
                ${q.options.map((opt, idx) => `
                  <button type="button" class="option-btn ${userAnswers[currentIdx] === idx ? 'selected' : ''}" data-opt="${idx}">
                    <span class="option-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `).join('')}
              </div>
            ` : `
              <div style="margin:16px 0;">
                <input id="quiz-short-input" type="text" class="input-field input-mono" value="${escapeHtml(userAnswers[currentIdx] || '')}" placeholder="${escapeHtml(q.placeholder || 'Ketik jawabanmu...')}" />
              </div>
            `}

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:20px; padding-top:16px; border-top:1px solid var(--border-color);">
              <button type="button" id="quiz-prev-btn" class="btn btn-secondary" ${currentIdx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                ${currentIdx < questions.length - 1
                  ? `<button type="button" id="quiz-next-btn" class="btn btn-primary">Berikutnya →</button>`
                  : `<button type="button" id="quiz-submit-btn" class="btn btn-success">✓ Kumpulkan &amp; Nilai</button>`}
              </div>
            </div>
          </div>

          <div style="margin-top:12px; text-align:right;">
            <button type="button" id="quiz-submit-early-btn" class="btn btn-secondary btn-sm">Selesai &amp; Kumpulkan Sekarang</button>
          </div>
        `;

        renderMath(container);

        // Navigasi nomor
        container.querySelectorAll('.quiz-dot').forEach((dot) => {
          dot.addEventListener('click', () => {
            currentIdx = Number(dot.dataset.goto);
            render();
          });
        });

        // Pilihan ganda
        container.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            userAnswers[currentIdx] = Number(btn.dataset.opt);
            render();
          });
        });

        // Isian singkat
        const shortInput = document.getElementById('quiz-short-input');
        if (shortInput) {
          shortInput.addEventListener('input', () => {
            userAnswers[currentIdx] = shortInput.value;
            const dot = container.querySelector(`.quiz-dot[data-goto="${currentIdx}"]`);
            if (dot) dot.classList.toggle('answered', shortInput.value.trim().length > 0);
          });
        }

        const prevBtn = document.getElementById('quiz-prev-btn');
        if (prevBtn) prevBtn.addEventListener('click', () => { if (currentIdx > 0) { currentIdx--; render(); } });

        const nextBtn = document.getElementById('quiz-next-btn');
        if (nextBtn) nextBtn.addEventListener('click', () => { if (currentIdx < questions.length - 1) { currentIdx++; render(); } });

        const confirmAndFinish = () => {
          const unanswered = userAnswers.filter((a) => a === null || String(a).trim() === '').length;
          if (unanswered > 0) {
            if (!window.confirm(`Masih ada ${unanswered} soal yang belum diisi. Yakin ingin mengumpulkan sekarang?`)) {
              return;
            }
          }
          finishAssessment();
        };

        const submitBtn = document.getElementById('quiz-submit-btn');
        if (submitBtn) submitBtn.addEventListener('click', confirmAndFinish);
        const submitEarly = document.getElementById('quiz-submit-early-btn');
        if (submitEarly) submitEarly.addEventListener('click', confirmAndFinish);
        return;
      }

      // Phase: review
      const { correctCount, scorePercent } = reviewData;
      const passed = scorePercent >= 75;
      const letters = ['A', 'B', 'C', 'D', 'E'];

      container.innerHTML = `
        <div class="card" style="text-align:center; margin-bottom:20px;">
          <div style="font-size:2.6rem; margin-bottom:6px;">${passed ? '🏆' : '📘'}</div>
          <h1 style="margin-bottom:6px;">Skor Kamu: <span style="color:${passed ? 'var(--success)' : 'var(--warning)'};">${scorePercent}%</span></h1>
          <p style="font-weight:700; margin:0 0 8px;">Benar ${correctCount} dari ${questions.length} soal</p>
          <p style="color:var(--text-secondary); max-width:560px; margin:0 auto 18px;">
            ${passed
              ? (config.isFinalExam ? 'Luar biasa! Kamu menguasai seluruh materi yang tersedia dengan sangat baik.' : 'Selamat! Bab ini otomatis ditandai selesai. Kamu siap melanjutkan ke bab berikutnya!')
              : 'Belum mencapai target 75%. Perhatikan ulasan pembahasan di bawah lalu coba lagi — kamu pasti bisa!'}
          </p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" id="retry-quiz-btn" class="btn btn-primary">🔄 Coba Lagi</button>
            <a href="#progres" class="btn btn-soft">🏆 Lihat Papan Progres</a>
            <a href="${config.backHref}" class="btn btn-secondary">← Kembali</a>
          </div>
        </div>

        <h2 style="margin-bottom:12px;">📋 Ulasan Jawaban &amp; Pembahasan</h2>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${questions.map((q, idx) => {
            const ans = userAnswers[idx];
            const ok = evaluateQuestion(q, ans);
            const userDisplay = ans === null || String(ans).trim() === ''
              ? '<em>Tidak dijawab</em>'
              : q.type === 'mcq'
                ? `${letters[ans]}. ${q.options[ans]}`
                : `<code>${escapeHtml(ans)}</code>`;
            const keyDisplay = q.type === 'mcq'
              ? `${letters[q.answerIndex]}. ${q.options[q.answerIndex]}`
              : q.displayAnswer;

            return `
              <div class="card" style="border-left:5px solid ${ok ? 'var(--success)' : 'var(--danger)'};">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                  <strong>Soal ${idx + 1} ${q.chapterId ? `(Bab ${q.chapterId})` : ''}</strong>
                  <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? '✓ Benar' : '✕ Salah'}</span>
                </div>
                <div style="margin-bottom:10px; font-weight:600;">${q.prompt}</div>
                <div style="font-size:0.9rem; margin-bottom:4px;"><strong>Jawabanmu:</strong> ${userDisplay}</div>
                ${!ok ? `<div style="font-size:0.9rem; margin-bottom:8px;"><strong>Jawaban Benar:</strong> ${keyDisplay}</div>` : ''}
                <div style="font-size:0.9rem; color:var(--text-secondary); background:var(--bg-surface-soft); padding:10px 12px; border-radius:var(--radius-sm); margin-top:8px;">
                  <strong>Pembahasan:</strong> ${q.explanation}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      renderMath(container);
      document.getElementById('retry-quiz-btn').addEventListener('click', () => {
        if (config.onRetry) config.onRetry();
      });
    }

    render();

    return {
      destroy() {
        clearTimer();
      }
    };
  }

  /**
   * Kuis Akhir Bab (#kuis/:id)
   */
  async function renderChapterQuizPage(container, chapterId) {
    const id = Number(chapterId);
    const { shuffleArray } = window.TurunanApp.mathUtils;

    container.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Menyiapkan kuis Bab ${id}...</p></div>`;
    const bank = await window.TurunanApp.questionLoader.loadChapterQuestions(id);

    if (!bank || !bank.questions || bank.questions.length === 0) {
      container.innerHTML = `<div class="card"><h2>Kuis Bab ${id} belum tersedia</h2><a href="#beranda" class="btn btn-primary">Kembali ke Beranda</a></div>`;
      return null;
    }

    const picked = shuffleArray(bank.questions).slice(0, 6).map((q) => Object.assign({}, q, { chapterId: id }));
    return mountTimedAssessment(container, {
      isFinalExam: false,
      chapterId: id,
      title: `Kuis Akhir — ${bank.chapterTitle}`,
      description: 'Uji penguasaanmu pada bab ini dengan 6 soal acak berbatas waktu 8 menit. Raih skor minimal 75% untuk menuntaskan bab!',
      questions: picked,
      durationSeconds: 8 * 60,
      backHref: `#bab/${id}`,
      onRetry: () => renderChapterQuizPage(container, id)
    });
  }

  /**
   * Ujian Akhir (#ujian) — mengambil campuran acak dari seluruh bab yang sudah aktif.
   */
  async function renderFinalExamPage(container) {
    const { shuffleArray } = window.TurunanApp.mathUtils;
    container.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Menyiapkan soal Ujian Akhir...</p></div>`;

    const allBanks = await window.TurunanApp.questionLoader.loadAllReadyQuestions();
    const readyCount = allBanks.length;
    const perChapter = readyCount <= 5 ? 3 : 2;
    const pool = [];
    allBanks.forEach((b) => {
      const sample = shuffleArray(b.questions || []).slice(0, perChapter).map((q) => Object.assign({}, q, { chapterId: b.chapterId }));
      pool.push(...sample);
    });

    const examQuestions = shuffleArray(pool);
    const durationMinutes = readyCount >= 15 ? 40 : Math.max(20, Math.round(examQuestions.length * 1.25));
    return mountTimedAssessment(container, {
      isFinalExam: true,
      title: `Ujian Akhir Turunan (Bab 1–${readyCount})`,
      description: `Ujian komprehensif berisi ${examQuestions.length} soal acak (${perChapter} soal dari setiap bab 1–${readyCount}) dengan batas waktu ${durationMinutes} menit untuk menguji pemahaman menyeluruh.`,
      questions: examQuestions,
      durationSeconds: durationMinutes * 60,
      backHref: '#beranda',
      onRetry: () => renderFinalExamPage(container)
    });
  }

  window.TurunanApp.quiz = {
    renderChapterQuizPage,
    renderFinalExamPage
  };
})();
