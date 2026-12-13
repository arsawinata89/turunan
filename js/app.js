/**
 * js/app.js
 * Pengendali utama aplikasi TurunanKu:
 * - Hash routing (#beranda, #bab/:id, #latihan/:id, #kuis/:id, #visualisasi, #kalkulator, #ujian, #rangkuman, #progres)
 * - Mode gelap/terang & sinkronisasi ikon
 * - Drawer sidebar responsif di perangkat mobile/tablet
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  let activeCleanup = null;

  function cleanupActiveView() {
    if (activeCleanup && typeof activeCleanup.destroy === 'function') {
      try {
        activeCleanup.destroy();
      } catch (_) {}
    }
    activeCleanup = null;
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
  }

  function openMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('show');
  }

  function updateThemeUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function setBreadcrumb(text) {
    const el = document.getElementById('topbar-breadcrumb');
    if (el) el.textContent = text;
  }

  async function router() {
    cleanupActiveView();
    closeMobileSidebar();

    const hash = window.location.hash || '#beranda';
    const main = document.getElementById('app-main');
    if (!main) return;

    window.TurunanApp.sidebar.renderSidebar(hash);
    window.scrollTo({ top: 0, behavior: 'instant' });

    const parts = hash.replace(/^#/, '').split('/');
    const route = parts[0] || 'beranda';
    const param = parts[1];

    if (route === 'beranda' || route === '') {
      setBreadcrumb('Beranda');
      window.TurunanApp.home.renderHomePage(main);
    } else if (route === 'bab') {
      const id = Number(param) || 1;
      const meta = (window.TurunanApp.chaptersMeta || []).find((c) => c.id === id);
      setBreadcrumb(meta ? `Bab ${meta.id}: ${meta.title}` : `Bab ${id}`);
      activeCleanup = window.TurunanApp.chapterView.renderChapterPage(main, id);
    } else if (route === 'latihan') {
      const id = Number(param) || 1;
      setBreadcrumb(`Latihan Soal · Bab ${id}`);
      await window.TurunanApp.practice.renderPracticePage(main, id);
    } else if (route === 'kuis') {
      const id = Number(param) || 1;
      setBreadcrumb(`Kuis Akhir · Bab ${id}`);
      activeCleanup = await window.TurunanApp.quiz.renderChapterQuizPage(main, id);
    } else if (route === 'visualisasi') {
      setBreadcrumb('Visualisasi Interaktif');
      activeCleanup = window.TurunanApp.visualizer.renderVisualizerPage(main);
    } else if (route === 'kalkulator') {
      setBreadcrumb('Kalkulator Turunan');
      window.TurunanApp.calculator.renderCalculatorPage(main);
    } else if (route === 'ujian') {
      setBreadcrumb('Ujian Akhir');
      activeCleanup = await window.TurunanApp.quiz.renderFinalExamPage(main);
    } else if (route === 'rangkuman') {
      setBreadcrumb('Rangkuman Rumus (Cheat Sheet)');
      window.TurunanApp.cheatsheet.renderCheatSheetPage(main);
    } else if (route === 'progres') {
      setBreadcrumb('Papan Progres');
      window.TurunanApp.progressBoard.renderProgressPage(main);
    } else {
      window.location.hash = '#beranda';
    }
  }

  function init() {
    const st = window.TurunanApp.state;
    updateThemeUI(st.getState().theme);

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = st.toggleTheme();
        updateThemeUI(next);
        window.dispatchEvent(new CustomEvent('turunanku:themechange', { detail: next }));
      });
    }

    const openBtn = document.getElementById('open-sidebar-btn');
    const closeBtn = document.getElementById('close-sidebar-btn');
    const overlay = document.getElementById('sidebar-overlay');
    if (openBtn) openBtn.addEventListener('click', openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileSidebar);
    if (overlay) overlay.addEventListener('click', closeMobileSidebar);

    window.addEventListener('hashchange', router);
    router();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
