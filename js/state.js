/**
 * js/state.js
 * Pengelola state & penyimpanan progres belajar di localStorage.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  const STORAGE_KEY = 'turunanku_state_v1';

  const DEFAULT_STATE = {
    theme: 'light',
    lastVisitedChapter: 1,
    completedChapters: [],        // daftar id bab selesai, mis. [1, 2]
    practiceStats: {},            // { [chapterId]: { answered: { [qId]: { correct, attempts } } } }
    quizScores: {},               // { [chapterId]: { bestScore, lastScore, attempts, lastDate } }
    examHistory: []               // [{ score, correct, total, date, byChapter }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredCloneSafe(DEFAULT_STATE), parsed);
    } catch (e) {
      console.warn('Gagal membaca localStorage, memakai state bawaan:', e);
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Gagal menyimpan ke localStorage:', e);
    }
  }

  function getState() {
    return state;
  }

  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    saveState();
  }

  function toggleTheme() {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
    return state.theme;
  }

  function setLastVisitedChapter(chapterId) {
    state.lastVisitedChapter = Number(chapterId);
    saveState();
  }

  function toggleChapterCompleted(chapterId) {
    const id = Number(chapterId);
    const idx = state.completedChapters.indexOf(id);
    if (idx === -1) {
      state.completedChapters.push(id);
      state.completedChapters.sort((a, b) => a - b);
    } else {
      state.completedChapters.splice(idx, 1);
    }
    saveState();
    return state.completedChapters.includes(id);
  }

  function isChapterCompleted(chapterId) {
    return state.completedChapters.includes(Number(chapterId));
  }

  function recordPracticeAnswer(chapterId, questionId, isCorrect) {
    const cid = String(chapterId);
    if (!state.practiceStats[cid]) {
      state.practiceStats[cid] = { answered: {} };
    }
    const prev = state.practiceStats[cid].answered[questionId] || { correct: false, attempts: 0 };
    state.practiceStats[cid].answered[questionId] = {
      correct: isCorrect,
      attempts: prev.attempts + 1,
      everCorrect: prev.everCorrect || isCorrect
    };
    saveState();
  }

  function getChapterPracticeSummary(chapterId, totalQuestions) {
    const cid = String(chapterId);
    const data = state.practiceStats[cid];
    if (!data || !data.answered) {
      return { attempted: 0, correct: 0, accuracy: null, total: totalQuestions || 10 };
    }
    const entries = Object.values(data.answered);
    const attempted = entries.length;
    const correct = entries.filter((e) => e.correct).length;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : null;
    return { attempted, correct, accuracy, total: totalQuestions || 10 };
  }

  function recordQuizScore(chapterId, scorePercent, correctCount, totalCount) {
    const cid = String(chapterId);
    const prev = state.quizScores[cid] || { bestScore: 0, attempts: 0 };
    state.quizScores[cid] = {
      bestScore: Math.max(prev.bestScore, scorePercent),
      lastScore: scorePercent,
      lastCorrect: correctCount,
      lastTotal: totalCount,
      attempts: prev.attempts + 1,
      lastDate: new Date().toISOString()
    };
    // Otomatis tandai bab selesai jika nilai kuis >= 75
    if (scorePercent >= 75 && !state.completedChapters.includes(Number(chapterId))) {
      state.completedChapters.push(Number(chapterId));
      state.completedChapters.sort((a, b) => a - b);
    }
    saveState();
  }

  function recordExamResult(result) {
    state.examHistory.unshift({
      score: result.score,
      correct: result.correct,
      total: result.total,
      byChapter: result.byChapter || {},
      date: new Date().toISOString()
    });
    if (state.examHistory.length > 20) {
      state.examHistory = state.examHistory.slice(0, 20);
    }
    saveState();
  }

  function getOverallProgress() {
    const chapters = window.TurunanApp.chaptersMeta || [];
    const readyChapters = chapters.filter((c) => c.ready);
    const completedReady = readyChapters.filter((c) => state.completedChapters.includes(c.id)).length;
    const percentReady = readyChapters.length > 0
      ? Math.round((completedReady / readyChapters.length) * 100)
      : 0;
    const percentAll = chapters.length > 0
      ? Math.round((state.completedChapters.length / chapters.length) * 100)
      : 0;

    return {
      completedCount: completedReady,
      readyCount: readyChapters.length,
      totalChapters: chapters.length,
      percentReady,
      percentAll
    };
  }

  function getWeakTopics() {
    const chapters = (window.TurunanApp.chaptersMeta || []).filter((c) => c.ready);
    const weak = [];
    for (const ch of chapters) {
      const practice = getChapterPracticeSummary(ch.id, 10);
      const quiz = state.quizScores[String(ch.id)];
      const reasons = [];

      if (quiz && quiz.bestScore < 75) {
        reasons.push(`Skor kuis terbaik masih ${quiz.bestScore}% (target minimal 75%).`);
      }
      if (practice.attempted >= 3 && practice.accuracy !== null && practice.accuracy < 75) {
        reasons.push(`Akurasi latihan soal ${practice.accuracy}% (${practice.correct}/${practice.attempted} benar).`);
      }

      if (reasons.length > 0) {
        weak.push({
          chapter: ch,
          reasons,
          quizScore: quiz ? quiz.bestScore : null,
          practiceAccuracy: practice.accuracy
        });
      }
    }
    return weak;
  }

  function getContinueChapterId() {
    const chapters = (window.TurunanApp.chaptersMeta || []).filter((c) => c.ready);
    // Jika bab terakhir yang dikunjungi belum selesai, lanjutkan itu
    const last = chapters.find((c) => c.id === state.lastVisitedChapter);
    if (last && !state.completedChapters.includes(last.id)) {
      return last.id;
    }
    // Jika tidak, cari bab tersedia pertama yang belum selesai
    const nextIncomplete = chapters.find((c) => !state.completedChapters.includes(c.id));
    if (nextIncomplete) return nextIncomplete.id;
    return last ? last.id : 1;
  }

  function resetAllProgress() {
    const keepTheme = state.theme;
    state = structuredCloneSafe(DEFAULT_STATE);
    state.theme = keepTheme;
    saveState();
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  window.TurunanApp.state = {
    getState,
    setTheme,
    toggleTheme,
    setLastVisitedChapter,
    toggleChapterCompleted,
    isChapterCompleted,
    recordPracticeAnswer,
    getChapterPracticeSummary,
    recordQuizScore,
    recordExamResult,
    getOverallProgress,
    getWeakTopics,
    getContinueChapterId,
    resetAllProgress,
    showToast
  };
})();
