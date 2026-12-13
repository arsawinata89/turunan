/**
 * js/data/chapters-11-15.js
 * Konten materi lengkap Bab 11 sampai Bab 15 (Tahap 3 — Penerapan Turunan)
 * dalam Bahasa Indonesia yang sederhana dan ramah siswa.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};
  window.TurunanApp.chaptersContent = window.TurunanApp.chaptersContent || {};

  // =========================================================================
  // BAB 11: PERSAMAAN GARIS SINGGUNG DAN GARIS NORMAL
  // =========================================================================
  window.TurunanApp.chaptersContent[11] = {
    id: 11,
    title: 'Bab 11: Persamaan Garis Singgung & Garis Normal',
    subtitle: 'Menentukan gradien serta persamaan garis singgung dan garis tegak lurus pada kurva',
    goals: [
      'Menentukan gradien garis singgung kurva di titik $(x_0, y_0)$ menggunakan $m_s = f\'(x_0)$.',
      'Menyusun persamaan garis singgung dan garis normal (garis yang tegak lurus garis singgung di titik singgung).',
      'Menentukan persamaan garis singgung yang sejajar atau tegak lurus dengan garis tertentu.'
    ],
    sections: [
      {
        heading: '11.1 Garis Singgung vs Garis Normal',
        body: `
          <p>Untuk menyusun persamaan garis lurus apa pun, kita hanya butuh dua informasi: <strong>satu titik yang dilalui $(x_0, y_0)$</strong> dan <strong>gradien (kemiringan) $m$</strong>.</p>
          <ul>
            <li><strong>Garis Singgung:</strong> menyentuh kurva di $(x_0, y_0)$ dengan gradien $m_s = f'(x_0)$.</li>
            <li><strong>Garis Normal:</strong> melewati titik singgung yang sama $(x_0, y_0)$, tetapi <strong>tegak lurus</strong> terhadap garis singgung. Karena dua garis saling tegak lurus memenuhi $m_s \\cdot m_n = -1$, maka gradien garis normal adalah $m_n = -\\dfrac{1}{m_s}$ (untuk $m_s \\neq 0$).</li>
          </ul>
        `
      },
      {
        heading: '11.2 Hubungan Dua Garis (Sejajar & Tegak Lurus)',
        body: `
          <p>Sering kali soal tidak langsung memberi titik singgungnya, melainkan memberi petunjuk berupa garis lain $y = m_1 x + c$:</p>
          <ul>
            <li>Jika garis singgung <strong>sejajar</strong> garis tersebut $\\implies m_s = m_1 \\implies$ selesaikan $f'(x) = m_1$ untuk menemukan $x_0$.</li>
            <li>Jika garis singgung <strong>tegak lurus</strong> garis tersebut $\\implies m_s = -\\dfrac{1}{m_1} \\implies$ selesaikan $f'(x) = -\\dfrac{1}{m_1}$ untuk menemukan $x_0$.</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$\\text{Garis Singgung: } y - y_0 = m_s (x - x_0), \\quad m_s = f'(x_0)$$
        $$\\text{Garis Normal: } y - y_0 = -\\frac{1}{m_s}(x - x_0), \\quad (m_s \\neq 0)$$
      </div>
      <p style="margin:0;">Kasus khusus: jika $m_s = 0$, garis singgungnya mendatar ($y = y_0$) dan garis normalnya tegak ($x = x_0$).</p>
    `,
    tipsBox: `
      <ul>
        <li>Selalu pastikan kamu punya <strong>tiga angka lengkap</strong> sebelum menulis persamaan garis: <strong>$x_0$, $y_0 = f(x_0)$, dan $m = f'(x_0)$</strong>.</li>
        <li>Jika garis pembanding berbentuk $Ax + By + C = 0$, ubah dulu ke $y = mx + c$ (atau pakai rumus cepat $m = -\\frac{A}{B}$).</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Memasukkan fungsi $f'(x)$ langsung sebagai gradien $m$:</strong> gradien garis lurus harus berupa <em>bilangan tetap</em> $f'(x_0)$, bukan ekspresi bervariabel $x$!</li>
        <li><strong>Lupa mencari $y_0$:</strong> jika soal baru menyebut "di $x = 2$", hitung dulu $y_0 = f(2)$ dari fungsi asal $f(x)$ (bukan dari $f'(x)$!).</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'tangent',
      preset: 'x^2 - 4*x + 3',
      title: 'Geser Titik x₀ untuk Melihat Persamaan Garis Singgung Secara Langsung'
    },
    examples: [
      {
        title: 'Contoh 1 — Persamaan Garis Singgung di Absis Tertentu',
        question: 'Tentukan persamaan garis singgung kurva $f(x) = x^2 - 3x + 4$ di titik berabsis $x = 2$.',
        steps: [
          {
            label: 'Langkah 1: Cari ordinat $y_0 = f(2)$',
            math: '$$y_0 = f(2) = 2^2 - 3(2) + 4 = 4 - 6 + 4 = 2 \\implies \\text{titik } (2, 2)$$',
            note: 'Masukkan $x = 2$ ke fungsi asal $f(x)$ untuk mendapatkan koordinat titik singgung.'
          },
          {
            label: 'Langkah 2: Hitung gradien $m_s = f\'(2)$',
            math: '$$f\'(x) = 2x - 3 \\implies m_s = f\'(2) = 2(2) - 3 = 1$$',
            note: 'Turunkan $f(x)$ lalu substitusikan $x = 2$.'
          },
          {
            label: 'Langkah 3: Susun persamaan garis singgung',
            math: '$$y - 2 = 1(x - 2) \\implies y = x$$',
            note: 'Jadi, persamaan garis singgungnya adalah $y = x$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Persamaan Garis Singgung dan Garis Normal',
        question: 'Tentukan persamaan garis singgung dan garis normal kurva $y = x^3 - x + 2$ di titik $(1, 2)$.',
        steps: [
          {
            label: 'Langkah 1: Cari gradien garis singgung $m_s$',
            math: '$$y\' = 3x^2 - 1 \\implies m_s = 3(1)^2 - 1 = 2$$',
            note: 'Pastikan titik $(1, 2)$ ada pada kurva: $1^3 - 1 + 2 = 2$ (cocok!).'
          },
          {
            label: 'Langkah 2: Susun persamaan garis singgung',
            math: '$$y - 2 = 2(x - 1) \\implies y = 2x$$',
            note: 'Garis singgung di $(1, 2)$ memiliki persamaan $y = 2x$.'
          },
          {
            label: 'Langkah 3: Hitung $m_n = -\\frac{1}{m_s}$ dan susun garis normal',
            math: '$$m_n = -\\frac{1}{2} \\implies y - 2 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{5}{2}$$',
            note: 'Jika dikali $2$ semua ruas, dapat ditulis $x + 2y - 5 = 0$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Garis Singgung Sejajar Garis Lain',
        question: 'Tentukan persamaan garis singgung kurva $y = x^2 - 4x + 5$ yang sejajar dengan garis $2x - y + 7 = 0$.',
        steps: [
          {
            label: 'Langkah 1: Cari gradien garis pembanding',
            math: '$$2x - y + 7 = 0 \\iff y = 2x + 7 \\implies m = 2$$',
            note: 'Karena sejajar, gradien garis singgung juga harus $m_s = 2$.'
          },
          {
            label: 'Langkah 2: Cari titik singgung dari syarat $y\' = 2$',
            math: '$$y\' = 2x - 4 = 2 \\implies 2x = 6 \\implies x = 3$$',
            note: 'Hitung ordinatnya: $y(3) = 3^2 - 4(3) + 5 = 2$, sehingga titik singgungnya $(3, 2)$.'
          },
          {
            label: 'Langkah 3: Tulis persamaan garis singgung',
            math: '$$y - 2 = 2(x - 3) \\implies y = 2x - 4$$',
            note: 'Garis $y = 2x - 4$ sejajar $y = 2x + 7$ dan tepat menyinggung kurva di $(3, 2)$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 12: FUNGSI NAIK DAN TURUN, TITIK STASIONER, TITIK BALIK
  // =========================================================================
  window.TurunanApp.chaptersContent[12] = {
    id: 12,
    title: 'Bab 12: Fungsi Naik, Turun & Titik Stasioner',
    subtitle: 'Menentukan interval naik/turun, titik stasioner, dan jenis titik balik dengan garis bilangan',
    goals: [
      'Menentukan interval tempat fungsi $f(x)$ naik ($f\'(x) > 0$) dan turun ($f\'(x) < 0$).',
      'Menemukan seluruh titik stasioner dengan menyelesaikan persamaan $f\'(x) = 0$.',
      'Membedakan titik balik maksimum, titik balik minimum, dan titik belok horizontal dari perubahan tanda $f\'(x)$.'
    ],
    sections: [
      {
        heading: '12.1 Membaca Arah Kurva dari Tanda $f\'(x)$',
        body: `
          <p>Bayangkan kamu berjalan menyusuri grafik $y = f(x)$ dari <strong>kiri ke kanan</strong>:</p>
          <ul>
            <li>Jika $f'(x) > 0$, garis singgungnya menanjak $\\implies$ fungsi sedang <strong>naik</strong>.</li>
            <li>Jika $f'(x) < 0$, garis singgungnya menurun $\\implies$ fungsi sedang <strong>turun</strong>.</li>
            <li>Jika $f'(x) = 0$, garis singgungnya mendatar $\\implies$ titik tersebut disebut <strong>titik stasioner</strong> (tempat kurva berhenti naik/turun sejenak).</li>
          </ul>
        `
      },
      {
        heading: '12.2 Tiga Jenis Titik Stasioner (Garis Bilangan $f\'$)',
        body: `
          <p>Setelah menemukan semua pembuat nol $f'(x) = 0$, gambarlah <strong>garis bilangan tanda $f'(x)$</strong> dan uji satu angka di tiap selang:</p>
          <ul>
            <li>Tanda berubah <strong>$+$ menjadi $-$</strong> (naik lalu turun): <strong>Titik Balik Maksimum</strong> (puncak bukit).</li>
            <li>Tanda berubah <strong>$-$ menjadi $+$</strong> (turun lalu naik): <strong>Titik Balik Minimum</strong> (dasar lembah).</li>
            <li>Tanda <strong>tidak berubah</strong> ($+$ ke $+$ atau $-$ ke $-$): <strong>Titik Belok Horizontal</strong> (kurva hanya mendatar sesaat lalu melanjutkan arah yang sama).</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$f'(x) > 0 \\iff f \\text{ naik}, \\qquad f'(x) < 0 \\iff f \\text{ turun}, \\qquad f'(x) = 0 \\iff \\text{titik stasioner}$$
      </div>
      <p style="margin:0;">Perubahan tanda $f'$ di sekitar $x = c$: $(+ \\to -)$ = balik maksimum, $(- \\to +)$ = balik minimum, $(+ \\to +)$ atau $(- \\to -)$ = titik belok horizontal.</p>
    `,
    tipsBox: `
      <ul>
        <li>Setelah menemukan $f'(x)$, <strong>faktorkan</strong> dulu (mis. $3x^2 - 6x - 9 = 3(x+1)(x-3)$) supaya akar-akar $f'(x) = 0$ langsung terlihat dan uji tandanya sangat cepat!</li>
        <li>Gunakan $x = 0$ sebagai titik uji jika $0$ bukan pembuat nol — substitusi $0$ paling jarang salah hitung.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Mengira setiap titik stasioner pasti titik balik:</strong> belum tentu! Pada $f(x) = x^3$, $f'(0) = 0$ tetapi kurva tidak berbalik (tetap naik sebelum dan sesudah $0$).</li>
        <li><strong>Lupa mengalikan tanda minus saat membagi pertidaksamaan dengan bilangan negatif:</strong> saat menyelesaikan $-2x + 4 > 0$, ingat membagi dengan $-2$ membalik tanda menjadi $x < 2$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: 'x^3 - 3*x',
      title: 'Bandingkan Grafik f(x) dan f\'(x): Saat f\'(x) > 0, f(x) Pasti Naik!'
    },
    examples: [
      {
        title: 'Contoh 1 — Interval Naik dan Turun Fungsi Kuadrat',
        question: 'Tentukan interval di mana fungsi $f(x) = x^2 - 6x + 5$ naik dan turun.',
        steps: [
          {
            label: 'Langkah 1: Cari turunan pertama $f\'(x)$ dan pembuat nolnya',
            math: '$$f\'(x) = 2x - 6 = 2(x - 3) = 0 \\implies x = 3$$',
            note: 'Titik $x = 3$ membagi garis bilangan menjadi $x < 3$ dan $x > 3$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'(x)$ di kiri dan kanan $x = 3$',
            math: '$$\\text{Untuk } x < 3 \\; (\\text{mis. } 0): f\'(0) = -6 < 0 \\qquad \\text{Untuk } x > 3 \\; (\\text{mis. } 4): f\'(4) = +2 > 0$$',
            note: 'Di kiri $3$ bertanda negatif, di kanan $3$ bertanda positif.'
          },
          {
            label: 'Langkah 3: Simpulkan interval naik dan turun',
            math: '$$f \\text{ turun pada } x < 3 \\quad \\text{dan} \\quad f \\text{ naik pada } x > 3$$',
            note: 'Karena berubah $- \\to +$, titik $(3, -4)$ adalah titik balik minimum.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Interval Naik/Turun dan Titik Balik Fungsi Kubik',
        question: 'Tentukan interval naik, interval turun, serta koordinat titik balik dari $f(x) = x^3 - 3x^2 - 9x + 5$.',
        steps: [
          {
            label: 'Langkah 1: Cari $f\'(x)$ dan faktorkan untuk menemukan titik stasioner',
            math: '$$f\'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3) = 0 \\implies x = -1 \\text{ atau } x = 3$$',
            note: 'Ada dua nilai $x$ stasioner, yaitu $-1$ dan $3$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'(x)$ pada tiga selang',
            math: '$$x < -1: (+) \\;\\text{naik}, \\qquad -1 < x < 3: (-) \\;\\text{turun}, \\qquad x > 3: (+) \\;\\text{naik}$$',
            note: 'Contoh uji: $f\'(0) = -9 < 0$, sehingga selang tengah $(-1, 3)$ bertanda negatif.'
          },
          {
            label: 'Langkah 3: Hitung koordinat titik balik dari fungsi asal $f(x)$',
            math: '$$f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = 10 \\implies (-1, 10) \\text{ titik balik maksimum}$$ $$f(3) = 3^3 - 3(3)^2 - 9(3) + 5 = -22 \\implies (3, -22) \\text{ titik balik minimum}$$',
            note: 'Jadi fungsi naik pada $x < -1$ atau $x > 3$, dan turun pada $-1 < x < 3$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Mengenali Titik Belok Horizontal',
        question: 'Tentukan titik stasioner fungsi $f(x) = x^3 + 2$ beserta jenisnya.',
        steps: [
          {
            label: 'Langkah 1: Selesaikan $f\'(x) = 0$',
            math: '$$f\'(x) = 3x^2 = 0 \\implies x = 0, \\quad f(0) = 2 \\implies \\text{titik } (0, 2)$$',
            note: 'Satu-satunya titik stasioner adalah $(0, 2)$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'(x) = 3x^2$ di kiri dan kanan $0$',
            math: '$$f\'(-1) = 3(-1)^2 = +3 > 0, \\qquad f\'(1) = 3(1)^2 = +3 > 0$$',
            note: 'Karena kuadrat selalu positif, tanda $f\'$ tidak berubah ($+ \\to +$).'
          },
          {
            label: 'Langkah 3: Simpulkan jenis titik stasioner',
            math: '$$(0, 2) \\text{ adalah titik belok horizontal (bukan titik balik)}$$',
            note: 'Kurva selalu naik, hanya mendatar sejenak tepat di $(0, 2)$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 13: NILAI MAKSIMUM DAN MINIMUM (UJI TURUNAN PERTAMA & KEDUA)
  // =========================================================================
  window.TurunanApp.chaptersContent[13] = {
    id: 13,
    title: 'Bab 13: Nilai Maksimum & Minimum',
    subtitle: 'Menentukan ekstrem lokal dan ekstrem mutlak dengan uji turunan pertama dan kedua',
    goals: [
      'Membedakan ekstrem lokal (puncak/lembah setempat) dan ekstrem mutlak (tertinggi/terendah menyeluruh pada interval tertutup).',
      'Menggunakan Uji Turunan Kedua ($f\'\'(c) < 0$ maks, $f\'\'(c) > 0$ min) secara cepat dan tepat.',
      'Menentukan nilai maksimum dan minimum mutlak pada interval tertutup $[a, b]$.'
    ],
    sections: [
      {
        heading: '13.1 Uji Turunan Pertama vs Uji Turunan Kedua',
        body: `
          <p>Untuk memeriksa apakah titik stasioner $x = c$ (di mana $f'(c) = 0$) merupakan maksimum lokal atau minimum lokal, kita memiliki dua alat:</p>
          <ul>
            <li><strong>Uji Turunan Pertama:</strong> periksa perubahan tanda $f'(x)$ di kiri dan kanan $c$ (selalu berhasil!).</li>
            <li><strong>Uji Turunan Kedua:</strong> hitung $f''(c)$.
              <ul>
                <li>Jika $f''(c) < 0$, kurva melengkung ke bawah seperti payung $\\implies$ <strong>Maksimum Lokal</strong>.</li>
                <li>Jika $f''(c) > 0$, kurva melengkung ke atas seperti mangkuk $\\implies$ <strong>Minimum Lokal</strong>.</li>
                <li>Jika $f''(c) = 0$, <strong>uji gagal</strong> (belum bisa disimpulkan) $\\implies$ kembali ke Uji Turunan Pertama!</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        heading: '13.2 Mencari Ekstrem Mutlak pada Interval Tertutup $[a, b]$',
        body: `
          <p>Jika fungsi kontinu dibatasi pada interval tertutup $[a, b]$, nilai tertinggi atau terendah bisa muncul di titik kritis di dalam interval <strong>atau tepat di ujung-ujung interval $x = a$ dan $x = b$</strong>! Caranya sangat praktis:</p>
          <ol>
            <li>Cari semua titik kritis $c$ di dalam $(a, b)$ (yang memenuhi $f'(c) = 0$).</li>
            <li>Hitung nilai fungsi asal $f(x)$ di semua titik kritis tersebut <strong>dan di kedua ujung</strong> $f(a), f(b)$.</li>
            <li>Nilai terbesar adalah <strong>maksimum mutlak</strong>; nilai terkecil adalah <strong>minimum mutlak</strong>.</li>
          </ol>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$f'(c) = 0 \\text{ dan } f''(c) < 0 \\implies \\text{Maksimum Lokal di } x = c$$
        $$f'(c) = 0 \\text{ dan } f''(c) > 0 \\implies \\text{Minimum Lokal di } x = c$$
      </div>
      <p style="margin:0;">Pada interval tertutup $[a, b]$: bandingkan nilai $f(a)$, $f(b)$, dan semua $f(c)$ untuk titik kritis $c \\in (a, b)$.</p>
    `,
    tipsBox: `
      <ul>
        <li><strong>Ingat gambar wajah tersenyum:</strong> $f''(c) > 0$ (positif = senyum 😊 berbentuk <strong>U</strong>) $\\rightarrow$ titiknya di bawah = <strong>Minimum</strong>! $f''(c) < 0$ (negatif = cemberut ☹️ berbentuk <strong>∩</strong>) $\\rightarrow$ titiknya di puncak = <strong>Maksimum</strong>!</li>
        <li>Perhatikan pertanyaan soal: <em>"nilai maksimum"</em> artinya nilai $y = f(c)$, sedangkan <em>"titik maksimum"</em> artinya pasangan koordinat $(c, f(c))$.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Lupa mengecek ujung interval $a$ dan $b$:</strong> pada interval tertutup $[a, b]$, nilai maksimum/minimum mutlak sering kali terjadi di ujung interval, bukan di titik stasioner!</li>
        <li><strong>Mengikutsertakan titik kritis di luar interval:</strong> jika intervalnya $[0, 2]$ dan $f'(x) = 0$ di $x = -1$ dan $x = 1$, maka $x = -1$ <em>tidak boleh</em> diikutsertakan.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'extrema',
      preset: '0.25*x^4 - 2*x^2 + 2',
      title: 'Amati Penanda Titik Maksimum Lokal (Hijau) dan Minimum Lokal (Merah)'
    },
    examples: [
      {
        title: 'Contoh 1 — Menentukan Ekstrem Lokal dengan Uji Turunan Kedua',
        question: 'Gunakan uji turunan kedua untuk menentukan nilai maksimum lokal dan minimum lokal dari $f(x) = x^3 - 3x + 2$.',
        steps: [
          {
            label: 'Langkah 1: Cari titik stasioner dari $f\'(x) = 0$',
            math: '$$f\'(x) = 3x^2 - 3 = 3(x - 1)(x + 1) = 0 \\implies x = -1 \\text{ atau } x = 1$$',
            note: 'Kita punya dua kandidat titik ekstrem: $x = -1$ dan $x = 1$.'
          },
          {
            label: 'Langkah 2: Hitung $f\'\'(x)$ dan uji masing-masing titik',
            math: '$$f\'\'(x) = 6x \\implies f\'\'(-1) = -6 < 0 \\; (\\text{maksimum}), \\qquad f\'\'(1) = 6 > 0 \\; (\\text{minimum})$$',
            note: 'Negatif berarti maksimum lokal, positif berarti minimum lokal.'
          },
          {
            label: 'Langkah 3: Hitung nilainya pada fungsi asal $f(x)$',
            math: '$$\\text{Maksimum lokal: } f(-1) = (-1)^3 - 3(-1) + 2 = 4, \\qquad \\text{Minimum lokal: } f(1) = 1^3 - 3(1) + 2 = 0$$',
            note: 'Maksimum lokal $= 4$ di $(-1, 4)$ dan minimum lokal $= 0$ di $(1, 0)$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Ekstrem Mutlak pada Interval Tertutup',
        question: 'Tentukan nilai maksimum mutlak dan minimum mutlak dari $f(x) = x^3 - 6x^2 + 9x + 1$ pada interval $[0, 4]$.',
        steps: [
          {
            label: 'Langkah 1: Cari titik kritis di dalam $(0, 4)$',
            math: '$$f\'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \\implies x = 1, \\; x = 3$$',
            note: 'Keduanya ($1$ dan $3$) berada di dalam interval $[0, 4]$.'
          },
          {
            label: 'Langkah 2: Hitung $f(x)$ di semua titik kritis dan kedua ujung interval',
            math: '$$f(0) = 1, \\quad f(1) = 1 - 6 + 9 + 1 = 5, \\quad f(3) = 27 - 54 + 27 + 1 = 1, \\quad f(4) = 64 - 96 + 36 + 1 = 5$$',
            note: 'Bandingkan seluruh empat nilai tersebut.'
          },
          {
            label: 'Langkah 3: Ambil nilai terbesar dan terkecil',
            math: '$$\\text{Maksimum mutlak} = 5 \\; (\\text{di } x = 1 \\text{ dan } x = 4), \\qquad \\text{Minimum mutlak} = 1 \\; (\\text{di } x = 0 \\text{ dan } x = 3)$$',
            note: 'Perhatikan bahwa ekstrem mutlak bisa tercapai di lebih dari satu titik!'
          }
        ]
      },
      {
        title: 'Contoh 3 — Saat Uji Turunan Kedua Menghasilkan 0',
        question: 'Tentukan jenis ekstrem dari fungsi $f(x) = x^4$ pada titik stasionernya.',
        steps: [
          {
            label: 'Langkah 1: Cari titik stasioner dan cek $f\'\'(0)$',
            math: '$$f\'(x) = 4x^3 = 0 \\implies x = 0; \\qquad f\'\'(x) = 12x^2 \\implies f\'\'(0) = 0$$',
            note: 'Karena $f\'\'(0) = 0$, uji turunan kedua tidak memberi kesimpulan.'
          },
          {
            label: 'Langkah 2: Gunakan Uji Turunan Pertama',
            math: '$$x < 0: f\'(-1) = -4 < 0 \\; (\\text{turun}), \\qquad x > 0: f\'(1) = +4 > 0 \\; (\\text{naik})$$',
            note: 'Tanda $f\'(x)$ berubah dari negatif ke positif saat melewati $x = 0$.'
          },
          {
            label: 'Langkah 3: Simpulkan',
            math: '$$\\text{Di } (0, 0), \\text{ fungsi mencapai nilai minimum lokal (dan mutlak) sebesar } 0$$',
            note: 'Ingat: saat $f\'\'(c) = 0$, jangan langsung menyimpulkan bukan ekstrem — cek dulu dengan $f\'(x)$!'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 14: KECEKUNGAN DAN TITIK BELOK
  // =========================================================================
  window.TurunanApp.chaptersContent[14] = {
    id: 14,
    title: 'Bab 14: Kecekungan & Titik Belok',
    subtitle: 'Menganalisis arah lengkungan kurva dengan turunan kedua f\'\'(x)',
    goals: [
      'Menentukan interval tempat kurva cekung ke atas ($f\'\'(x) > 0$) dan cekung ke bawah ($f\'\'(x) < 0$).',
      'Menentukan koordinat titik belok kurva dengan memeriksa perubahan tanda $f\'\'(x)$.',
      'Menghindari jebakan umum bahwa setiap solusi $f\'\'(x) = 0$ otomatis menjadi titik belok.'
    ],
    sections: [
      {
        heading: '14.1 Apa Makna Kecekungan Kurva?',
        body: `
          <p>Dua kurva bisa sama-sama sedang naik, tetapi bentuk lengkungannya berbeda! Yang satu melengkung terbuka ke atas (seperti mangkuk penampung air), dan yang lain melengkung terbuka ke bawah (seperti payung):</p>
          <ul>
            <li><strong>Cekung ke atas</strong> jika $f''(x) > 0$: gradien $f'(x)$ makin besar, dan garis singgung selalu berada <em>di bawah</em> kurva.</li>
            <li><strong>Cekung ke bawah</strong> jika $f''(x) < 0$: gradien $f'(x)$ makin kecil, dan garis singgung selalu berada <em>di atas</em> kurva.</li>
          </ul>
        `
      },
      {
        heading: '14.2 Titik Belok (Inflection Point)',
        body: `
          <p><strong>Titik belok</strong> adalah titik pada kurva tempat kecekungan <strong>berubah</strong> — dari cekung ke atas menjadi cekung ke bawah, atau sebaliknya. Pada titik belok, garis singgung memotong menembus kurva!</p>
          <p>Untuk mencarinya: selesaikan $f''(x) = 0$ (atau $f''(x)$ tak terdefinisi), lalu <strong>wajib uji tanda $f''(x)$ di kiri dan kanan</strong> titik tersebut untuk memastikan tandanya benar-benar berubah.</p>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$f''(x) > 0 \\implies \\text{Cekung ke atas } (\\cup), \\qquad f''(x) < 0 \\implies \\text{Cekung ke bawah } (\\cap)$$
      </div>
      <p style="margin:0;">Titik $(c, f(c))$ adalah <strong>titik belok</strong> jika $f$ kontinu di $c$ dan tanda $f''(x)$ <strong>berubah</strong> saat melewati $x = c$.</p>
    `,
    tipsBox: `
      <ul>
        <li>Setiap fungsi kubik $f(x) = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) <strong>selalu memiliki tepat satu titik belok</strong>, yaitu di $x = -\\dfrac{b}{3a}$ (dan kurvanya simetris putar terhadap titik belok tersebut!).</li>
        <li>Koordinat titik belok selalu $(c, f(c))$ — substitusikan $c$ ke fungsi asal $f(x)$, bukan ke $f'(x)$ atau $f''(x)$!</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Menganggap $f''(c) = 0$ langsung berarti titik belok:</strong> SALAH! Pada $f(x) = x^4 + 2$, $f''(0) = 0$, tetapi $f''(x) = 12x^2 \\ge 0$ di kedua sisi (tidak berubah tanda), sehingga tidak ada titik belok.</li>
        <li><strong>Tertukar peran $f'$ dan $f''$:</strong> $f'$ mengatur <em>naik/turun</em>, sedangkan $f''$ mengatur <em>kecekungan</em>.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'extrema',
      preset: 'x^4 - 6*x^2 + 4',
      title: 'Amati Dua Titik Belok (Ungu) pada Kurva f(x) = x⁴ − 6x² + 4'
    },
    examples: [
      {
        title: 'Contoh 1 — Kecekungan dan Titik Belok Fungsi Kubik',
        question: 'Tentukan interval cekung ke atas, cekung ke bawah, dan titik belok dari $f(x) = x^3 - 6x^2 + 9x + 2$.',
        steps: [
          {
            label: 'Langkah 1: Hitung $f\'(x)$ lalu $f\'\'(x)$',
            math: '$$f\'(x) = 3x^2 - 12x + 9 \\implies f\'\'(x) = 6x - 12 = 6(x - 2)$$',
            note: 'Selesaikan $f\'\'(x) = 0$ untuk mendapat kandidat $x = 2$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'\'(x)$ di kiri dan kanan $x = 2$',
            math: '$$x < 2: f\'\'(0) = -12 < 0 \\; (\\text{cekung ke bawah}), \\qquad x > 2: f\'\'(3) = +6 > 0 \\; (\\text{cekung ke atas})$$',
            note: 'Karena tanda berubah dari $-$ menjadi $+$, $x = 2$ benar merupakan absis titik belok.'
          },
          {
            label: 'Langkah 3: Hitung ordinat $f(2)$ untuk koordinat titik belok',
            math: '$$f(2) = 2^3 - 6(2)^2 + 9(2) + 2 = 8 - 24 + 18 + 2 = 4 \\implies \\text{Titik belok: } (2, 4)$$',
            note: 'Kurva cekung ke bawah pada $x < 2$ dan cekung ke atas pada $x > 2$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Menemukan Dua Titik Belok pada Fungsi Derajat 4',
        question: 'Tentukan semua koordinat titik belok dari $f(x) = x^4 - 6x^2 + 4$.',
        steps: [
          {
            label: 'Langkah 1: Cari $f\'\'(x)$ dan faktorkan',
            math: '$$f\'(x) = 4x^3 - 12x \\implies f\'\'(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$$',
            note: 'Kandidat titik belok adalah $x = -1$ dan $x = 1$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'\'(x)$ di ketiga selang',
            math: '$$x < -1: (+) \\;\\text{atas}, \\qquad -1 < x < 1: (-) \\;\\text{bawah}, \\qquad x > 1: (+) \\;\\text{atas}$$',
            note: 'Tanda berubah di kedua titik ($-1$ dan $1$), sehingga keduanya titik belok.'
          },
          {
            label: 'Langkah 3: Hitung $f(-1)$ dan $f(1)$',
            math: '$$f(-1) = 1 - 6 + 4 = -1, \\qquad f(1) = 1 - 6 + 4 = -1 \\implies (-1, -1) \\text{ dan } (1, -1)$$',
            note: 'Coba cocokkan dengan dua titik ungu pada grafik interaktif di atas!'
          }
        ]
      },
      {
        title: 'Contoh 3 — Memeriksa Kasus $f\'\'(c) = 0$ Tanpa Titik Belok',
        question: 'Apakah kurva $f(x) = x^4 + 2$ memiliki titik belok di $x = 0$?',
        steps: [
          {
            label: 'Langkah 1: Hitung $f\'\'(x)$ dan cari pembuat nolnya',
            math: '$$f\'(x) = 4x^3 \\implies f\'\'(x) = 12x^2 = 0 \\implies x = 0$$',
            note: 'Satu-satunya kandidat adalah $x = 0$.'
          },
          {
            label: 'Langkah 2: Uji tanda $f\'\'(x) = 12x^2$ di kiri dan kanan $0$',
            math: '$$f\'\'(-1) = 12 > 0, \\qquad f\'\'(1) = 12 > 0$$',
            note: 'Di kedua sisi $x = 0$, kurva sama-sama cekung ke atas ($+ \\to +$).'
          },
          {
            label: 'Langkah 3: Simpulkan',
            math: '$$\\text{Kurva } f(x) = x^4 + 2 \\text{ TIDAK memiliki titik belok}$$',
            note: 'Karena tidak terjadi perubahan kecekungan di $x = 0$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 15: PENERAPAN TURUNAN (OPTIMASI, KINEMATIKA & LAJU BERKAITAN)
  // =========================================================================
  window.TurunanApp.chaptersContent[15] = {
    id: 15,
    title: 'Bab 15: Penerapan Turunan',
    subtitle: 'Masalah optimasi (luas, volume, biaya, keuntungan), kecepatan–percepatan, dan laju yang berkaitan',
    goals: [
      'Memodelkan soal cerita optimasi (luas, volume, biaya minimum, keuntungan maksimum) menjadi fungsi satu variabel lalu menyelesaikannya dengan turunan.',
      'Menyelesaikan masalah gerak lurus menggunakan hubungan $v(t) = s\'(t)$ dan $a(t) = v\'(t)$.',
      'Menyelesaikan masalah laju yang berkaitan (related rates) memakai aturan rantai terhadap waktu $t$.'
    ],
    sections: [
      {
        heading: '15.1 Masalah Optimasi (Terbesar / Terkecil / Paling Hemat)',
        body: `
          <p>Dalam kehidupan nyata dan industri, turunan dipakai untuk mencari nilai terbaik: pagar terluas, kotak bervolume terbesar, biaya produksi terendah, atau keuntungan tertinggi. Ikuti <strong>5 langkah emas optimasi</strong>:</p>
          <ol>
            <li>Pahami besaran yang ingin dimaksimumkan/diminimumkan (<strong>fungsi tujuan</strong>) dan syarat batasnya (<strong>kendala</strong>).</li>
            <li>Gunakan kendala untuk mengubah fungsi tujuan menjadi <strong>satu variabel saja</strong> (mis. hanya dalam $x$).</li>
            <li>Turunkan fungsi tujuan dan selesaikan $f'(x) = 0$.</li>
            <li>Pastikan jenisnya (maksimum atau minimum) dengan uji turunan kedua $f''(x)$ atau uji tanda.</li>
            <li>Jawab tepat sesuai yang ditanyakan soal (ukuran, nilai maksimumnya, beserta satuannya!).</li>
          </ol>
        `
      },
      {
        heading: '15.2 Kecepatan, Percepatan, dan Laju yang Berkaitan',
        body: `
          <ul>
            <li><strong>Kinematika (Gerak):</strong> Jika posisi benda $s(t)$, maka kecepatan $v(t) = s'(t)$ dan percepatan $a(t) = v'(t) = s''(t)$. Benda <em>berhenti sesaat</em> (atau mencapai tinggi maksimum saat dilempar ke atas) ketika $v(t) = 0$.</li>
            <li><strong>Laju yang Berkaitan (Related Rates):</strong> Ketika dua besaran saling terhubung oleh sebuah rumus (mis. luas lingkaran $L = \\pi r^2$ atau volume kubus $V = s^3$) dan keduanya berubah seiring waktu $t$, kita menurunkan <strong>kedua ruas terhadap $t$</strong> memakai aturan rantai! Contoh: $\\dfrac{dL}{dt} = 2\\pi r \\dfrac{dr}{dt}$.</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <table class="cheat-table">
        <thead><tr><th>Bidang Penerapan</th><th>Rumus Kunci</th></tr></thead>
        <tbody>
          <tr><td>Optimasi (Ekonomi)</td><td>Keuntungan $P(x) = R(x) - C(x)$; optimum saat $P'(x) = 0$ (atau $R'(x) = C'(x)$)</td></tr>
          <tr><td>Kinematika</td><td>$v(t) = \\dfrac{ds}{dt}$, &nbsp; $a(t) = \\dfrac{dv}{dt} = \\dfrac{d^2s}{dt^2}$; berhenti sesaat saat $v(t) = 0$</td></tr>
          <tr><td>Laju Berkaitan</td><td>Jika $y = f(u)$ dengan $u(t)$, maka $\\dfrac{dy}{dt} = f'(u) \\cdot \\dfrac{du}{dt}$</td></tr>
        </tbody>
      </table>
    `,
    tipsBox: `
      <ul>
        <li>Pada soal optimasi, selalu cek kewajaran jawaban: panjang, lebar, jari-jari, dan jumlah barang harus bernilai <strong>positif</strong> ($> 0$).</li>
        <li>Pada soal <strong>laju berkaitan</strong>, <strong>JANGAN</strong> masukkan angka yang berubah-ubah (seperti $r = 5$ cm) sebelum menurunkan! Turunkan rumusnya terhadap $t$ dulu, baru substitusikan angka pada saat tertentu.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Langsung memasukkan $r = 5$ sebelum diturunkan di soal laju berkaitan:</strong> jika $r = 5$ dimasukkan dulu, $L = 25\\pi$ menjadi konstanta dan turunannya jadi $0$ — padahal $r$ sedang berubah!</li>
        <li><strong>Lupa tanda kurung saat menghitung $P(x) = R(x) - C(x)$:</strong> tanda minus harus mengenai seluruh suku biaya $C(x)$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'extrema',
      preset: 'x^2 - 4*x + 3',
      title: 'Visualisasi Titik Optimum (Minimum/Maksimum) pada Fungsi Kuadrat'
    },
    examples: [
      {
        title: 'Contoh 1 — Optimasi Luas Kebun',
        question: 'Seorang petani memiliki kawat pagar sepanjang $80\\text{ m}$ untuk memagari kebun berbentuk persegi panjang. Tentukan ukuran kebun agar luasnya maksimum, serta luas maksimumnya!',
        steps: [
          {
            label: 'Langkah 1: Tulis kendala keliling dan nyatakan $l$ dalam $p$',
            math: '$$2p + 2l = 80 \\implies p + l = 40 \\implies l = 40 - p$$',
            note: 'Misalkan panjang $= p$ dan lebar $= l$ (dengan $0 < p < 40$).'
          },
          {
            label: 'Langkah 2: Bentuk fungsi luas satu variabel $L(p)$',
            math: '$$L(p) = p \\cdot l = p(40 - p) = 40p - p^2$$',
            note: 'Sekarang fungsi tujuan hanya bergantung pada satu variabel $p$.'
          },
          {
            label: 'Langkah 3: Cari titik stasioner $L\'(p) = 0$ dan verifikasi maksimum',
            math: '$$L\'(p) = 40 - 2p = 0 \\implies p = 20\\text{ m}; \\qquad L\'\'(p) = -2 < 0 \\; (\\text{maksimum!})$$',
            note: 'Diperoleh $l = 40 - 20 = 20\\text{ m}$ (berbentuk persegi!).'
          },
          {
            label: 'Langkah 4: Hitung luas maksimumnya',
            math: '$$L_{\\max} = 20 \\times 20 = 400\\text{ m}^2$$',
            note: 'Jadi ukuran kebun adalah $20\\text{ m} \\times 20\\text{ m}$ dengan luas maksimum $400\\text{ m}^2$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Optimasi Keuntungan Produksi',
        question: 'Sebuah pabrik memproduksi $x$ unit barang dengan total biaya $C(x) = x^2 + 20x + 100$ (ribu rupiah) dan seluruh produk terjual dengan harga $80$ ribu rupiah per unit ($R(x) = 80x$). Berapa unit harus diproduksi agar keuntungan maksimum, dan berapa keuntungan maksimumnya?',
        steps: [
          {
            label: 'Langkah 1: Susun fungsi keuntungan $P(x) = R(x) - C(x)$',
            math: '$$P(x) = 80x - (x^2 + 20x + 100) = -x^2 + 60x - 100$$',
            note: 'Hati-hati saat membuka tanda kurung pada $C(x)$.'
          },
          {
            label: 'Langkah 2: Cari $P\'(x) = 0$ dan uji $P\'\'(x)$',
            math: '$$P\'(x) = -2x + 60 = 0 \\implies x = 30\\text{ unit}; \\qquad P\'\'(x) = -2 < 0 \\; (\\text{maksimum!})$$',
            note: 'Keuntungan tertinggi tercapai pada produksi $30$ unit.'
          },
          {
            label: 'Langkah 3: Hitung keuntungan maksimum $P(30)$',
            math: '$$P(30) = -(30)^2 + 60(30) - 100 = -900 + 1800 - 100 = 800\\text{ ribu rupiah}$$',
            note: 'Jadi keuntungan maksimumnya adalah <strong>Rp800.000</strong> saat memproduksi $30$ unit.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Laju yang Berkaitan (Related Rates)',
        question: 'Sebuah balon berbentuk bola ditiup sehingga jari-jarinya bertambah dengan laju tetap $\\dfrac{dr}{dt} = 2\\text{ cm/detik}$. Berapakah laju pertambahan luas permukaan bola ($L = 4\\pi r^2$) tepat saat jari-jarinya $r = 5\\text{ cm}$?',
        steps: [
          {
            label: 'Langkah 1: Tulis rumus penghubung $L$ dan $r$',
            math: '$$L = 4\\pi r^2$$',
            note: 'Ingat: jangan memasukkan $r = 5$ sebelum diturunkan!'
          },
          {
            label: 'Langkah 2: Turunkan kedua ruas terhadap waktu $t$ memakai aturan rantai',
            math: '$$\\frac{dL}{dt} = 4\\pi \\cdot 2r \\frac{dr}{dt} = 8\\pi r \\frac{dr}{dt}$$',
            note: 'Karena $r$ berubah terhadap waktu $t$, muncul faktor $\\frac{dr}{dt}$.'
          },
          {
            label: 'Langkah 3: Substitusikan $r = 5$ dan $\\frac{dr}{dt} = 2$',
            math: '$$\\frac{dL}{dt} = 8\\pi (5)(2) = 80\\pi\\text{ cm}^2/\\text{detik}$$',
            note: 'Jadi saat jari-jari $5\\text{ cm}$, luas permukaan bola bertambah sebesar $80\\pi \\approx 251{,}3\\text{ cm}^2/\\text{detik}$.'
          }
        ]
      }
    ]
  };
})();
