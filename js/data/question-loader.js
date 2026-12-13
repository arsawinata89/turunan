/**
 * js/data/question-loader.js
 * Memuat bank soal dari file JSON terpisah (data/questions/bab{id}.json).
 * Jika dibuka langsung via file:// (CORS diblokir browser), otomatis memakai
 * salinan cadangan di window.TurunanApp.fallbackQuestions agar aplikasi tetap berjalan.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  const cache = {};

  async function loadChapterQuestions(chapterId) {
    const id = Number(chapterId);
    if (cache[id]) return cache[id];

    // Utamakan fetch dari file JSON terpisah saat dijalankan lewat HTTP/HTTPS
    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch(`data/questions/bab${id}.json`, { cache: 'no-cache' });
        if (res.ok) {
          const data = await res.json();
          cache[id] = data;
          return data;
        }
      } catch (err) {
        console.warn(`Gagal fetch data/questions/bab${id}.json, memakai cadangan lokal:`, err);
      }
    }

    const fallback = window.TurunanApp.fallbackQuestions && window.TurunanApp.fallbackQuestions[id];
    if (fallback) {
      cache[id] = fallback;
      return fallback;
    }

    return { chapterId: id, chapterTitle: `Bab ${id}`, questions: [] };
  }

  async function loadAllReadyQuestions() {
    const readyChapters = (window.TurunanApp.chaptersMeta || []).filter((c) => c.ready);
    const results = await Promise.all(readyChapters.map((c) => loadChapterQuestions(c.id)));
    return results;
  }

  window.TurunanApp.questionLoader = {
    loadChapterQuestions,
    loadAllReadyQuestions
  };
})();
