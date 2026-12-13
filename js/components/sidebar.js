/**
 * js/components/sidebar.js
 * Navigasi sidebar daftar fitur utama dan seluruh 15 bab materi.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};

  function renderSidebar(currentRoute) {
    const container = document.getElementById('sidebar-content');
    if (!container) return;

    const chapters = window.TurunanApp.chaptersMeta || [];
    const st = window.TurunanApp.state;
    const progress = st.getOverallProgress();
    const { escapeHtml } = window.TurunanApp.mathUtils;

    const mainNav = [
      { hash: '#beranda', icon: '🏠', label: 'Beranda' },
      { hash: '#visualisasi', icon: '📈', label: 'Visualisasi Grafik' },
      { hash: '#kalkulator', icon: '🧮', label: 'Kalkulator Turunan' },
      { hash: '#ujian', icon: '📝', label: 'Ujian Akhir' },
      { hash: '#rangkuman', icon: '📄', label: 'Rangkuman Rumus' },
      { hash: '#progres', icon: '🏆', label: 'Papan Progres' }
    ];

    const isRouteActive = (hash) => {
      if (hash === '#beranda') return currentRoute === '' || currentRoute === '#beranda';
      return currentRoute.startsWith(hash);
    };

    container.innerHTML = `
      <div style="padding: 8px 10px 12px;">
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700; margin-bottom:6px; color:var(--text-secondary);">
          <span>Progres Bab Tersedia</span>
          <span style="color:var(--primary);">${progress.percentReady}%</span>
        </div>
        <div class="progress-track" style="height:8px;">
          <div class="progress-fill" style="width:${progress.percentReady}%;"></div>
        </div>
      </div>

      <div class="sidebar-section-title">Menu Utama</div>
      <nav aria-label="Menu utama">
        ${mainNav.map((item) => `
          <a href="${item.hash}" class="nav-item ${isRouteActive(item.hash) ? 'active' : ''}">
            <span aria-hidden="true">${item.icon}</span>
            <span>${item.label}</span>
          </a>
        `).join('')}
      </nav>

      <div class="sidebar-section-title">Daftar Materi (15 Bab)</div>
      <nav aria-label="Daftar bab">
        ${chapters.map((ch) => {
          const completed = st.isChapterCompleted(ch.id);
          const active = currentRoute === `#bab/${ch.id}` || currentRoute === `#latihan/${ch.id}` || currentRoute === `#kuis/${ch.id}`;
          const cls = [
            'nav-item',
            active ? 'active' : '',
            completed ? 'completed' : '',
            !ch.ready ? 'upcoming' : ''
          ].filter(Boolean).join(' ');

          return `
            <a href="${ch.ready ? `#bab/${ch.id}` : `#bab/${ch.id}`}" class="${cls}" title="Bab ${ch.id}: ${escapeHtml(ch.title)}">
              <span class="nav-chapter-num">${completed ? '✓' : ch.id}</span>
              <span class="nav-chapter-title">${escapeHtml(ch.title)}</span>
              ${!ch.ready ? '<span class="nav-tag-soon">Segera</span>' : ''}
            </a>
          `;
        }).join('')}
      </nav>
    `;
  }

  window.TurunanApp.sidebar = {
    renderSidebar
  };
})();
