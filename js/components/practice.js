/**
 * js/components/practice.js
 * Halaman Latihan Soal per bab:
 * - Filter tingkat kesulitan: Semua, Mudah, Sedang, Sulit
 * - Soal diacak setiap kali dibuka atau saat tombol "Acak Ulang" diklik
 * - Mendukung Pilihan Ganda dan Isian Singkat (cek kesetaraan matematis)
 * - Petunjuk (hint) bertahap
 * - Umpan balik langsung benar/salah disertai pembahasan lengkap
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  async function renderPracticePage(container, chapterId) {
    const id = Number(chapterId);
    const { renderMath, shuffleArray, isMathAnswerCorrect, escapeHtml } = window.TurunanApp.mathUtils;
    const st = window.TurunanApp.state;

    container.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Memuat bank soal Bab ${id}...</p></div>`;

    const bank = await window.TurunanApp.questionLoader.loadChapterQuestions(id);
    if (!bank || !bank.questions || bank.questions.length === 0) {
      container.innerHTML = `
        <div class="card">
          <h2>Bank Soal Bab ${id} Belum Tersedia</h2>
          <p style="color:var(--text-secondary);">Soal untuk bab ini akan ditambahkan pada tahap berikutnya.</p>
          <a href="#beranda" class="btn btn-primary">Kembali ke Beranda</a>
        </div>
      `;
      return;
    }

    let currentDiff = 'semua';
    let deck = [];
    let currentIdx = 0;
    let sessionCorrect = 0;
    let sessionAnswered = 0;
    let hintStep = 0;
    let answeredCurrent = false;
    let selectedOption = null;

    function buildDeck(diff) {
      const filtered = diff === 'semua'
        ? bank.questions
        : bank.questions.filter((q) => q.difficulty === diff);
      deck = shuffleArray(filtered);
      currentIdx = 0;
      sessionCorrect = 0;
      sessionAnswered = 0;
      hintStep = 0;
      answeredCurrent = false;
      selectedOption = null;
    }

    function diffBadge(diff) {
      if (diff === 'mudah') return '<span class="badge badge-success">Mudah</span>';
      if (diff === 'sedang') return '<span class="badge badge-warning">Sedang</span>';
      return '<span class="badge badge-danger">Sulit</span>';
    }

    function renderView() {
      const total = deck.length;
      const finished = currentIdx >= total;

      container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <a href="#bab/${id}" style="font-size:0.86rem; font-weight:600;">← Kembali ke Materi Bab ${id}</a>
            <h1 style="margin:4px 0 0; font-size:1.5rem;">✏️ Latihan Soal — ${escapeHtml(bank.chapterTitle)}</h1>
          </div>
          <a href="#kuis/${id}" class="btn btn-soft btn-sm">⏱️ Lanjut ke Kuis Bab ${id}</a>
        </div>

        <div class="filter-bar">
          <div class="pill-group" role="group" aria-label="Filter tingkat kesulitan">
            ${[
              { key: 'semua', label: `Semua (${bank.questions.length})` },
              { key: 'mudah', label: 'Mudah' },
              { key: 'sedang', label: 'Sedang' },
              { key: 'sulit', label: 'Sulit' }
            ].map((f) => `<button type="button" class="pill-btn ${currentDiff === f.key ? 'active' : ''}" data-diff="${f.key}">${f.label}</button>`).join('')}
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:0.86rem; font-weight:700; color:var(--text-secondary);">Skor Sesi: ${sessionCorrect}/${sessionAnswered}</span>
            <button type="button" id="reshuffle-btn" class="btn btn-secondary btn-sm">🔀 Acak Ulang</button>
          </div>
        </div>

        <div id="practice-card-slot"></div>
      `;

      // Filter events
      container.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentDiff = btn.dataset.diff;
          buildDeck(currentDiff);
          renderView();
        });
      });

      document.getElementById('reshuffle-btn').addEventListener('click', () => {
        buildDeck(currentDiff);
        st.showToast('Urutan soal telah diacak ulang!');
        renderView();
      });

      const slot = document.getElementById('practice-card-slot');

      if (finished) {
        const pct = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
        slot.innerHTML = `
          <div class="card" style="text-align:center; padding:32px 20px;">
            <div style="font-size:2.6rem; margin-bottom:8px;">${pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '💪'}</div>
            <h2>Latihan Selesai!</h2>
            <p style="font-size:1.1rem; font-weight:700; color:var(--primary);">
              Kamu menjawab benar ${sessionCorrect} dari ${total} soal (${pct}%).
            </p>
            <p style="color:var(--text-secondary); max-width:520px; margin:0 auto 20px;">
              ${pct >= 75
                ? 'Mantap! Kamu sudah siap mencoba Kuis Akhir Bab untuk mengukur kecepatan dan ketepatanmu.'
                : 'Bagus sudah berlatih! Coba ulangi materi pada bagian yang masih keliru lalu acak ulang soalnya.'}
            </p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              <button type="button" id="practice-again-btn" class="btn btn-primary">🔀 Latihan Lagi (Acak Baru)</button>
              <a href="#kuis/${id}" class="btn btn-soft">⏱️ Ikuti Kuis Bab ${id}</a>
              <a href="#bab/${id}" class="btn btn-secondary">📖 Ulangi Materi</a>
            </div>
          </div>
        `;
        document.getElementById('practice-again-btn').addEventListener('click', () => {
          buildDeck(currentDiff);
          renderView();
        });
        return;
      }

      const q = deck[currentIdx];
      const letters = ['A', 'B', 'C', 'D', 'E'];

      slot.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-weight:800; color:var(--text-secondary);">Soal ${currentIdx + 1} dari ${total}</span>
              ${diffBadge(q.difficulty)}
              <span class="badge badge-muted">${q.type === 'mcq' ? 'Pilihan Ganda' : 'Isian Singkat'}</span>
            </div>
          </div>

          <div class="progress-track" style="height:6px; margin-bottom:18px;">
            <div class="progress-fill" style="width:${Math.round(((currentIdx + (answeredCurrent ? 1 : 0)) / total) * 100)}%;"></div>
          </div>

          <div style="font-size:1.05rem; font-weight:600; margin-bottom:14px;">${q.prompt}</div>

          ${q.type === 'mcq' ? `
            <div class="option-list">
              ${q.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (answeredCurrent) {
                  if (idx === q.answerIndex) cls += ' correct';
                  else if (idx === selectedOption) cls += ' wrong';
                } else if (idx === selectedOption) {
                  cls += ' selected';
                }
                return `
                  <button type="button" class="${cls}" data-opt="${idx}" ${answeredCurrent ? 'disabled' : ''}>
                    <span class="option-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>
          ` : `
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin:14px 0;">
              <input id="short-answer-input" type="text" class="input-field input-mono" style="flex:1; min-width:200px;" value="${answeredCurrent ? escapeHtml(selectedOption || '') : ''}" placeholder="${escapeHtml(q.placeholder || 'Ketik jawabanmu...')}" ${answeredCurrent ? 'disabled' : ''} />
              <button type="button" id="check-short-btn" class="btn btn-primary" ${answeredCurrent ? 'disabled' : ''}>Periksa Jawaban</button>
            </div>
          `}

          <!-- Tombol Petunjuk (Hint) Bertahap -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:10px;">
            ${q.hints && q.hints.length > 0 && !answeredCurrent ? `
              <button type="button" id="hint-btn" class="btn btn-secondary btn-sm" ${hintStep >= q.hints.length ? 'disabled' : ''}>
                💡 ${hintStep === 0 ? 'Lihat Petunjuk' : hintStep < q.hints.length ? `Petunjuk Berikutnya (${hintStep}/${q.hints.length})` : 'Semua petunjuk terbuka'}
              </button>
            ` : '<span></span>'}

            ${answeredCurrent ? `
              <button type="button" id="next-question-btn" class="btn btn-primary">
                ${currentIdx + 1 < total ? 'Soal Berikutnya →' : 'Lihat Ringkasan Hasil →'}
              </button>
            ` : ''}
          </div>

          ${hintStep > 0 ? `
            <div class="hint-box">
              <strong>💡 Petunjuk:</strong>
              <ul style="margin:6px 0 0; padding-left:18px;">
                ${q.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <div id="practice-feedback-slot"></div>
        </div>
      `;

      renderMath(slot);

      // Event Pilihan Ganda
      if (q.type === 'mcq' && !answeredCurrent) {
        slot.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedOption = Number(btn.dataset.opt);
            const isCorrect = selectedOption === q.answerIndex;
            finalizeAnswer(isCorrect);
          });
        });
      }

      // Event Isian Singkat
      if (q.type === 'short' && !answeredCurrent) {
        const inputEl = document.getElementById('short-answer-input');
        const checkBtn = document.getElementById('check-short-btn');
        const submitShort = () => {
          const val = inputEl.value.trim();
          if (!val) {
            st.showToast('Ketik jawabanmu terlebih dahulu.');
            return;
          }
          const isCorrect = isMathAnswerCorrect(val, q.acceptedAnswers);
          selectedOption = val;
          finalizeAnswer(isCorrect);
        };
        checkBtn.addEventListener('click', submitShort);
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submitShort();
        });
      }

      // Event Hint
      const hintBtn = document.getElementById('hint-btn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          if (hintStep < q.hints.length) {
            hintStep++;
            renderView();
          }
        });
      }

      // Jika sudah terjawab, tampilkan feedback + pembahasan
      if (answeredCurrent) {
        const fb = document.getElementById('practice-feedback-slot');
        const wasCorrect = q.type === 'mcq'
          ? selectedOption === q.answerIndex
          : isMathAnswerCorrect(selectedOption, q.acceptedAnswers);

        fb.innerHTML = `
          <div class="feedback-box ${wasCorrect ? 'correct' : 'wrong'}">
            <div style="font-weight:800; font-size:1rem; margin-bottom:6px; color:${wasCorrect ? 'var(--success)' : 'var(--danger)'};">
              ${wasCorrect ? '✅ Benar! Kerja bagus!' : '❌ Belum tepat — ayo lihat pembahasannya:'}
            </div>
            ${!wasCorrect && q.type === 'short' ? `<div style="margin-bottom:6px;"><strong>Jawabanmu:</strong> <code>${escapeHtml(selectedOption)}</code> · <strong>Kunci:</strong> ${q.displayAnswer}</div>` : ''}
            <div style="font-size:0.93rem;"><strong>Pembahasan:</strong> ${q.explanation}</div>
          </div>
        `;
        renderMath(fb);

        const nextBtn = document.getElementById('next-question-btn');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            currentIdx++;
            hintStep = 0;
            answeredCurrent = false;
            selectedOption = null;
            renderView();
          });
        }
      }
    }

    function finalizeAnswer(isCorrect) {
      const q = deck[currentIdx];
      answeredCurrent = true;
      sessionAnswered++;
      if (isCorrect) sessionCorrect++;
      st.recordPracticeAnswer(id, q.id, isCorrect);
      renderView();
    }

    buildDeck('semua');
    renderView();
  }

  window.TurunanApp.practice = {
    renderPracticePage
  };
})();
