/**
 * js/data/chapters-6-10.js
 * Konten materi lengkap Bab 6 sampai Bab 10 (Tahap 2) dalam Bahasa Indonesia yang ramah siswa.
 * Setiap bab mencakup: tujuan belajar, penjelasan konsep, rumus penting, tips,
 * kesalahan umum, visualisasi interaktif tersemat, dan 3 contoh soal langkah demi langkah.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};
  window.TurunanApp.chaptersContent = window.TurunanApp.chaptersContent || {};

  // =========================================================================
  // BAB 6: ATURAN RANTAI (FUNGSI KOMPOSISI)
  // =========================================================================
  window.TurunanApp.chaptersContent[6] = {
    id: 6,
    title: 'Bab 6: Aturan Rantai (Fungsi Komposisi)',
    subtitle: 'Menurunkan fungsi bersusun f(g(x)) menggunakan metode lapisan luar–dalam',
    goals: [
      'Mengenali fungsi komposisi (fungsi di dalam fungsi) seperti $(3x - 2)^5$ atau $\\sqrt{x^2 + 4x + 5}$.',
      'Menerapkan aturan rantai dalam notasi Lagrange maupun notasi Leibniz.',
      'Menggabungkan aturan rantai dengan aturan pangkat, akar, pecahan, dan hasil kali.'
    ],
    sections: [
      {
        heading: '6.1 Analogi Roda Gigi & Lapisan Bawang',
        body: `
          <p>Bayangkan tiga roda gigi yang saling terhubung: jika roda $x$ berputar 1 kali, roda tengah $u$ berputar 3 kali ($\\frac{du}{dx} = 3$). Lalu setiap roda $u$ berputar 1 kali, roda akhir $y$ berputar 5 kali ($\\frac{dy}{du} = 5$). Berapa kali roda $y$ berputar untuk 1 putaran roda $x$? Tentu $5 \\times 3 = 15$ kali!</p>
          <p>Itulah inti dari <strong>Aturan Rantai (Chain Rule)</strong>: ketika satu fungsi bersarang di dalam fungsi lain — seperti mengupas bawang dari <em>lapisan luar</em> ke <em>lapisan dalam</em> — kita cukup menurunkan lapisan luarnya (isi dalamnya tetap dibiarkan utuh dulu), lalu <strong>mengalikannya dengan turunan lapisan dalam</strong>.</p>
        `
      },
      {
        heading: '6.2 Dua Cara Menulis Aturan Rantai',
        body: `
          <ul>
            <li><strong>Notasi Lagrange (Luar–Dalam):</strong> Jika $h(x) = f(g(x))$, maka:
              $$h'(x) = \\underbrace{f'(g(x))}_{\\text{turunan luar}} \\cdot \\underbrace{g'(x)}_{\\text{turunan dalam}}$$
            </li>
            <li><strong>Notasi Leibniz (Substitusi $u$):</strong> Jika $y = f(u)$ dan $u = g(x)$, maka:
              $$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$$
            </li>
          </ul>
          <p>Bentuk paling sering muncul di SMA adalah <strong>Aturan Pangkat Diperumum</strong>: jika $y = [u(x)]^n$, maka $y' = n[u(x)]^{n-1} \\cdot u'(x)$.</p>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) \\qquad \\Longleftrightarrow \\qquad \\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$$
      </div>
      <div class="math-display-box">
        $$\\frac{d}{dx}\\left([u(x)]^n\\right) = n[u(x)]^{n-1} \\cdot u'(x), \\qquad \\frac{d}{dx}\\left(\\sqrt{u(x)}\\right) = \\frac{u'(x)}{2\\sqrt{u(x)}}$$
      </div>
    `,
    tipsBox: `
      <ul>
        <li>Gunakan mantra singkat: <strong>"Turunkan luarnya (isi tetap), lalu KALI turunan isinya!"</strong></li>
        <li>Jika ada akar atau pangkat di penyebut seperti $\\frac{4}{(2x+1)^3}$, ubah dulu ke bentuk pangkat $4(2x+1)^{-3}$ agar aturan rantai langsung mudah diterapkan.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Lupa mengalikan turunan isi $u'(x)$:</strong> kesalahan paling sering adalah menulis $\\frac{d}{dx}(3x-2)^5 = 5(3x-2)^4$ saja tanpa dikali $3$!</li>
        <li><strong>Menurunkan bagian dalam di dalam kurung sekaligus:</strong> jangan menulis $5(3)^4$. Isi di dalam kurung $(3x - 2)$ harus <em>tetap utuh</em> saat menurunkan lapisan luar, baru dikali $3$ di luar kurung.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: 'sin(2*x)',
      title: 'Amati Efek Faktor Pengali 2 pada Turunan Fungsi Komposisi f(x) = sin(2x)'
    },
    examples: [
      {
        title: 'Contoh 1 — Aturan Rantai pada Fungsi Pangkat',
        question: 'Tentukan turunan pertama dari $f(x) = (3x - 2)^5$.',
        steps: [
          {
            label: 'Langkah 1: Kenali lapisan dalam $u$ dan turunannya $u\'$',
            math: '$$u = 3x - 2 \\implies u\' = 3$$',
            note: 'Fungsi luar adalah $u^5$ dan fungsi dalam adalah $3x - 2$.'
          },
          {
            label: 'Langkah 2: Terapkan rumus $n u^{n-1} \\cdot u\'$',
            math: '$$f\'(x) = 5(3x - 2)^{5-1} \\cdot 3 = 5(3x - 2)^4 \\cdot 3$$',
            note: 'Biarkan isi $(3x - 2)$ tetap, lalu kalikan dengan $u\' = 3$.'
          },
          {
            label: 'Langkah 3: Sederhanakan koefisiennya',
            math: '$$f\'(x) = 15(3x - 2)^4$$',
            note: 'Bandingkan betapa cepatnya cara ini dibanding menjabarkan pangkat 5!'
          }
        ]
      },
      {
        title: 'Contoh 2 — Aturan Rantai pada Bentuk Akar',
        question: 'Tentukan turunan pertama dari $f(x) = \\sqrt{x^2 + 4x + 5}$.',
        steps: [
          {
            label: 'Langkah 1: Tentukan fungsi dalam $u$ dan ubah akar ke pangkat $\\frac{1}{2}$',
            math: '$$u = x^2 + 4x + 5 \\implies u\' = 2x + 4, \\qquad f(x) = u^{1/2}$$',
            note: 'Turunkan isi akar terhadap $x$.'
          },
          {
            label: 'Langkah 2: Gunakan aturan rantai',
            math: '$$f\'(x) = \\frac{1}{2}(x^2 + 4x + 5)^{-1/2} \\cdot (2x + 4) = \\frac{2x + 4}{2\\sqrt{x^2 + 4x + 5}}$$',
            note: 'Atau langsung pakai rumus cepat $\\frac{u\'}{2\\sqrt{u}}$.'
          },
          {
            label: 'Langkah 3: Sederhanakan faktor $2$ di pembilang dan penyebut',
            math: '$$f\'(x) = \\frac{2(x + 2)}{2\\sqrt{x^2 + 4x + 5}} = \\frac{x + 2}{\\sqrt{x^2 + 4x + 5}}$$',
            note: 'Hasil akhir sudah dalam bentuk paling sederhana.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Aturan Rantai pada Pecahan Berpangkat',
        question: 'Tentukan $y\'$ jika $y = \\dfrac{4}{(2x + 1)^3}$.',
        steps: [
          {
            label: 'Langkah 1: Ubah ke bentuk pangkat negatif',
            math: '$$y = 4(2x + 1)^{-3}$$',
            note: 'Cara ini jauh lebih ringkas daripada aturan hasil bagi.'
          },
          {
            label: 'Langkah 2: Turunkan lapisan luar lalu kali turunan isi ($u = 2x + 1 \\Rightarrow u\' = 2$)',
            math: '$$y\' = 4 \\cdot (-3)(2x + 1)^{-3-1} \\cdot 2 = -24(2x + 1)^{-4}$$',
            note: 'Perhatikan pangkat barunya: $-3 - 1 = -4$.'
          },
          {
            label: 'Langkah 3: Kembalikan ke bentuk pangkat positif',
            math: '$$y\' = -\\frac{24}{(2x + 1)^4}$$',
            note: 'Jadi, turunan pertama fungsi tersebut adalah $-\\frac{24}{(2x + 1)^4}$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 7: TURUNAN FUNGSI TRIGONOMETRI
  // =========================================================================
  window.TurunanApp.chaptersContent[7] = {
    id: 7,
    title: 'Bab 7: Turunan Fungsi Trigonometri',
    subtitle: 'Turunan sin x, cos x, tan x, cot x, sec x, csc x beserta aturan rantai dan hasil kali',
    goals: [
      'Mengingat dengan tepat 6 rumus dasar turunan fungsi trigonometri.',
      'Menurunkan fungsi trigonometri dengan sudut berbentuk fungsi lain, seperti $\\sin(4x - 1)$ atau $\\cos(x^2)$.',
      'Mengombinasikan turunan trigonometri dengan aturan hasil kali, hasil bagi, dan pangkat (mis. $\\sin^2 x$).'
    ],
    sections: [
      {
        heading: '7.1 Mengapa Turunan $\\sin x$ adalah $\\cos x$?',
        body: `
          <p>Perhatikan grafik $y = \\sin x$ pada visualisasi di bawah! Saat $x = 0$, kurva $\\sin x$ sedang naik dengan kemiringan tepat $1$ — dan nilai $\\cos(0) = 1$. Saat $x = \\frac{\\pi}{2}$ (puncak gelombang), garis singgungnya mendatar ($m = 0$) — dan tepat di sana $\\cos(\\frac{\\pi}{2}) = 0$. Saat $x = \\pi$, kurva sedang turun paling curam ($m = -1$) — dan $\\cos(\\pi) = -1$!</p>
          <p>Pola kemiringan kurva $\\sin x$ membentuk grafik $\\cos x$ secara sempurna. Catatan penting: semua rumus turunan trigonometri berlaku apabila sudut $x$ dinyatakan dalam <strong>radian</strong>.</p>
        `
      },
      {
        heading: '7.2 Keenam Rumus Dasar & Pola Tanda Minus',
        body: `
          <p>Ada pola hafalan yang sangat membantu: <strong>semua fungsi yang berawalan huruf "co-"</strong> ($\\cos, \\cot, \\csc$) memiliki turunan bertanda <strong>negatif ($-$)</strong>! Sementara tiga lainnya ($\\sin, \\tan, \\sec$) bertanda positif.</p>
          <p>Selain itu, untuk fungsi berpangkat seperti $\\sin^n(x)$, ingat bahwa $\\sin^n(x)$ artinya $[\\sin(x)]^n$, sehingga kita menurunkannya dengan <strong>aturan rantai</strong>: turunkan pangkatnya dulu, baru kalikan turunan $\\sin(x)$.</p>
        `
      }
    ],
    formulaBox: `
      <table class="cheat-table">
        <thead>
          <tr><th>Fungsi $f(x)$</th><th>Turunan $f'(x)$</th><th>Dengan Aturan Rantai $u(x)$</th></tr>
        </thead>
        <tbody>
          <tr><td>$\\sin x$</td><td>$\\cos x$</td><td>$\\cos(u) \\cdot u'$</td></tr>
          <tr><td>$\\cos x$</td><td>$-\\sin x$</td><td>$-\\sin(u) \\cdot u'$</td></tr>
          <tr><td>$\\tan x$</td><td>$\\sec^2 x$</td><td>$\\sec^2(u) \\cdot u'$</td></tr>
          <tr><td>$\\cot x$</td><td>$-\\csc^2 x$</td><td>$-\\csc^2(u) \\cdot u'$</td></tr>
          <tr><td>$\\sec x$</td><td>$\\sec x \\tan x$</td><td>$\\sec(u)\\tan(u) \\cdot u'$</td></tr>
          <tr><td>$\\csc x$</td><td>$-\\csc x \\cot x$</td><td>$-\\csc(u)\\cot(u) \\cdot u'$</td></tr>
        </tbody>
      </table>
    `,
    tipsBox: `
      <ul>
        <li><strong>Ingat aturan "Co = Minus":</strong> turunan $\\mathbf{c}$os, $\\mathbf{c}$ot, dan $\\mathbf{c}$sc semuanya bertanda negatif ($-$).</li>
        <li>Urutan menurunkan trigonometri berpangkat seperti $\\sin^3(2x)$: <strong>Pangkat $\\rightarrow$ Trigonometri $\\rightarrow$ Sudut</strong> (tiga lapisan rantai!).</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Tertukar tanda minus antara $\\sin$ dan $\\cos$:</strong> $(\\sin x)' = +\\cos x$, sedangkan $(\\cos x)' = -\\sin x$. (Jangan terbalik dengan integral!)</li>
        <li><strong>Lupa mengalikan turunan sudut:</strong> turunan dari $\\sin(4x)$ adalah $4\\cos(4x)$, <em>bukan</em> sekadar $\\cos(4x)$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: 'sin(x)',
      title: 'Lihat Sendiri: Grafik Turunan f(x) = sin(x) Membentuk Kurva cos(x)!'
    },
    examples: [
      {
        title: 'Contoh 1 — Kombinasi Linear Fungsi Trigonometri',
        question: 'Tentukan turunan pertama dari $f(x) = 3\\sin x - 2\\cos x + \\tan x$.',
        steps: [
          {
            label: 'Langkah 1: Turunkan tiap suku dengan rumus dasar trigonometri',
            math: '$$\\frac{d}{dx}(3\\sin x) = 3\\cos x, \\quad \\frac{d}{dx}(-2\\cos x) = -2(-\\sin x) = +2\\sin x, \\quad \\frac{d}{dx}(\\tan x) = \\sec^2 x$$',
            note: 'Perhatikan tanda negatif ganda pada $-2(-\\sin x)$ menjadi $+2\\sin x$.'
          },
          {
            label: 'Langkah 2: Gabungkan semua suku',
            math: '$$f\'(x) = 3\\cos x + 2\\sin x + \\sec^2 x$$',
            note: 'Selesai! Pastikan tanda $+$ dan $-$ sudah benar.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Trigonometri dengan Aturan Rantai',
        question: 'Tentukan turunan pertama dari $f(x) = \\sin(4x - 1)$.',
        steps: [
          {
            label: 'Langkah 1: Identifikasi sudut sebagai fungsi dalam $u$',
            math: '$$u = 4x - 1 \\implies u\' = 4$$',
            note: 'Fungsi luar adalah $\\sin(u)$.'
          },
          {
            label: 'Langkah 2: Terapkan $\\frac{d}{dx}(\\sin u) = \\cos(u) \\cdot u\'$',
            math: '$$f\'(x) = \\cos(4x - 1) \\cdot 4$$',
            note: 'Sudut $(4x - 1)$ di dalam kosinus tidak berubah.'
          },
          {
            label: 'Langkah 3: Rapikan penulisan koefisien di depan',
            math: '$$f\'(x) = 4\\cos(4x - 1)$$',
            note: 'Menulis angka $4$ di depan menghindari kebingungan dengan $\\cos((4x - 1)\\cdot 4)$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Gabungan Aturan Hasil Kali dan Trigonometri',
        question: 'Tentukan $g\'(x)$ jika $g(x) = x^2 \\cos x$.',
        steps: [
          {
            label: 'Langkah 1: Tentukan $u, u\', v,$ dan $v\'$',
            math: '$$u = x^2 \\Rightarrow u\' = 2x, \\qquad v = \\cos x \\Rightarrow v\' = -\\sin x$$',
            note: 'Karena perkalian dua fungsi $x$, kita pakai aturan hasil kali.'
          },
          {
            label: 'Langkah 2: Masukkan ke rumus $u\'v + uv\'$',
            math: '$$g\'(x) = (2x)(\\cos x) + (x^2)(-\\sin x)$$',
            note: 'Jangan lupa tanda minus dari turunan $\\cos x$.'
          },
          {
            label: 'Langkah 3: Sederhanakan penulisannya',
            math: '$$g\'(x) = 2x\\cos x - x^2\\sin x$$',
            note: 'Boleh juga difaktorkan menjadi $x(2\\cos x - x\\sin x)$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 8: TURUNAN FUNGSI EKSPONEN DAN LOGARITMA
  // =========================================================================
  window.TurunanApp.chaptersContent[8] = {
    id: 8,
    title: 'Bab 8: Turunan Eksponen & Logaritma',
    subtitle: 'Turunan e^x, a^x, ln x, dan logaritma basis a beserta kombinasinya',
    goals: [
      'Memahami keistimewaan bilangan Euler $e \\approx 2{,}71828$ sehingga $(e^x)\' = e^x$.',
      'Menurunkan fungsi eksponen umum $a^x$, $e^{u(x)}$, dan $a^{u(x)}$.',
      'Menurunkan fungsi logaritma natural $\\ln x$, $\\ln(u(x))$, dan logaritma basis umum $\\log_a x$.'
    ],
    sections: [
      {
        heading: '8.1 Keajaiban Bilangan $e$ dan Fungsi $e^x$',
        body: `
          <p>Dalam matematika, bilangan $e \\approx 2{,}71828\\dots$ dipilih secara khusus sehingga kurva $f(x) = e^x$ memiliki sifat luar biasa: <strong>kemiringan garis singgung di setiap titik sama persis dengan tinggi kurvanya sendiri!</strong> Artinya, turunan dari $e^x$ adalah $e^x$ itu sendiri.</p>
          <p>Untuk basis positif lain $a^x$ ($a > 0, a \\neq 1$), muncul faktor pengali $\\ln a$: yaitu $(a^x)' = a^x \\ln a$. Perhatikan bahwa saat $a = e$, $\\ln e = 1$, sehingga kembali menjadi $e^x$!</p>
        `
      },
      {
        heading: '8.2 Turunan Logaritma Natural ($\\ln x$) dan $\\log_a x$',
        body: `
          <p>Logaritma natural $\\ln x = \\log_e x$ (dengan syarat $x > 0$) adalah kebalikan dari $e^x$. Turunannya sangat sederhana:</p>
          <div class="math-display-box">$$\\frac{d}{dx}(\\ln x) = \\frac{1}{x} \\qquad \\text{dan dengan aturan rantai:} \\qquad \\frac{d}{dx}[\\ln u(x)] = \\frac{u'(x)}{u(x)}$$</div>
          <p>Sedangkan untuk basis umum $a$, karena $\\log_a x = \\frac{\\ln x}{\\ln a}$, maka turunannya adalah $\\frac{1}{x \\ln a}$.</p>
        `
      }
    ],
    formulaBox: `
      <table class="cheat-table">
        <thead>
          <tr><th>Fungsi $f(x)$</th><th>Turunan Dasar</th><th>Dengan Aturan Rantai $u(x)$</th></tr>
        </thead>
        <tbody>
          <tr><td>$e^x$</td><td>$e^x$</td><td>$e^{u(x)} \\cdot u'(x)$</td></tr>
          <tr><td>$a^x$ ($a > 0$)</td><td>$a^x \\ln a$</td><td>$a^{u(x)} \\ln(a) \\cdot u'(x)$</td></tr>
          <tr><td>$\\ln x$ ($x > 0$)</td><td>$\\dfrac{1}{x}$</td><td>$\\dfrac{u'(x)}{u(x)}$</td></tr>
          <tr><td>$\\log_a x$</td><td>$\\dfrac{1}{x \\ln a}$</td><td>$\\dfrac{u'(x)}{u(x) \\ln a}$</td></tr>
        </tbody>
      </table>
    `,
    tipsBox: `
      <ul>
        <li>Gunakan sifat logaritma <strong>sebelum</strong> menurunkan jika isinya rumit! Contoh: $\\ln(x^3) = 3\\ln x$, atau $\\ln(AB) = \\ln A + \\ln B$, sehingga turunannya jauh lebih sederhana.</li>
        <li>Rumus $\\frac{d}{dx}[\\ln u] = \\frac{u'}{u}$ sangat mudah diingat: <strong>"turunan isinya per isinya sendiri"</strong>.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Menggunakan aturan pangkat pada $e^x$:</strong> SALAH jika menulis $(e^x)' = x e^{x-1}$! Aturan pangkat hanya untuk $x^{\\text{konstanta}}$, sedangkan $e^x$ adalah $\\text{konstanta}^x$.</li>
        <li><strong>Lupa faktor $\\ln a$ pada $a^x$:</strong> turunan $2^x$ adalah $2^x \\ln 2$, bukan $2^x$ saja.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: 'e^x',
      title: 'Bandingkan Grafik f(x) = eˣ dan f\'(x) = eˣ — Keduanya Identik!'
    },
    examples: [
      {
        title: 'Contoh 1 — Turunan Fungsi Eksponen $e^{u(x)}$',
        question: 'Tentukan turunan pertama dari $f(x) = e^{3x^2 - 1}$.',
        steps: [
          {
            label: 'Langkah 1: Identifikasi pangkat $u$ dan turunannya $u\'$',
            math: '$$u = 3x^2 - 1 \\implies u\' = 6x$$',
            note: 'Bagian pangkat dari $e$ berperan sebagai fungsi dalam.'
          },
          {
            label: 'Langkah 2: Terapkan rumus $(e^u)\' = e^u \\cdot u\'$',
            math: '$$f\'(x) = e^{3x^2 - 1} \\cdot 6x$$',
            note: 'Tulis kembali $e^{3x^2 - 1}$ utuh, lalu kalikan turunan pangkatnya.'
          },
          {
            label: 'Langkah 3: Rapikan penulisannya',
            math: '$$f\'(x) = 6x e^{3x^2 - 1}$$',
            note: 'Meletakkan faktor aljabar $6x$ di depan membuat hasil lebih mudah dibaca.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Turunan Eksponen Basis Umum $a^{u(x)}$',
        question: 'Tentukan turunan pertama dari $f(x) = 5^{2x}$.',
        steps: [
          {
            label: 'Langkah 1: Kenali basis $a = 5$ dan pangkat $u = 2x$',
            math: '$$a = 5, \\qquad u = 2x \\implies u\' = 2$$',
            note: 'Karena basisnya $5$ (bukan $e$), jangan lupa menyertakan $\\ln 5$.'
          },
          {
            label: 'Langkah 2: Masukkan ke rumus $(a^u)\' = a^u \\ln(a) \\cdot u\'$',
            math: '$$f\'(x) = 5^{2x} \\cdot \\ln(5) \\cdot 2 = 2 \\cdot 5^{2x} \\ln 5$$',
            note: 'Bisa juga ditulis sebagai $(2\\ln 5) \\cdot 5^{2x}$ atau $5^{2x} \\ln 25$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Turunan Logaritma Natural $\\ln(u(x))$',
        question: 'Tentukan turunan pertama dari $f(x) = \\ln(x^2 + 3x)$ untuk $x^2 + 3x > 0$.',
        steps: [
          {
            label: 'Langkah 1: Tentukan fungsi di dalam logaritma $u$ dan turunannya $u\'$',
            math: '$$u = x^2 + 3x \\implies u\' = 2x + 3$$',
            note: 'Cukup turunkan ekspresi di dalam tanda kurung $\\ln$.'
          },
          {
            label: 'Langkah 2: Terapkan rumus $(\\ln u)\' = \\dfrac{u\'}{u}$',
            math: '$$f\'(x) = \\frac{2x + 3}{x^2 + 3x}$$',
            note: 'Perhatikan bahwa setelah diturunkan, simbol $\\ln$ hilang dan berubah menjadi fungsi rasional!'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 9: TURUNAN TINGKAT TINGGI
  // =========================================================================
  window.TurunanApp.chaptersContent[9] = {
    id: 9,
    title: 'Bab 9: Turunan Tingkat Tinggi',
    subtitle: 'Turunan kedua, ketiga, hingga turunan ke-n beserta makna fisisnya',
    goals: [
      'Memahami bahwa turunan kedua adalah turunan dari turunan pertama, dan seterusnya.',
      'Mengenal berbagai notasi turunan tingkat tinggi: $f\'\'(x)$, $f^{(n)}(x)$, dan $\\frac{d^n y}{dx^n}$.',
      'Menghubungkan turunan pertama dan kedua dengan kecepatan dan percepatan benda.'
    ],
    sections: [
      {
        heading: '9.1 Menurunkan Secara Berulang',
        body: `
          <p>Karena turunan pertama $f'(x)$ juga merupakan sebuah fungsi, kita bisa menurunkannya lagi untuk memperoleh <strong>turunan kedua</strong> $f''(x)$. Jika diturunkan sekali lagi, diperoleh <strong>turunan ketiga</strong> $f'''(x)$, lalu turunan keempat $f^{(4)}(x)$, dan seterusnya hingga turunan ke-$n$, yaitu $f^{(n)}(x)$.</p>
          <p>Pada polinomial berderajat $n$ (seperti $x^3 + 2x^2 - 5$), setiap kali diturunkan derajatnya berkurang 1. Artinya, setelah diturunkan $(n+1)$ kali, hasilnya pasti menjadi <strong>$0$</strong>!</p>
        `
      },
      {
        heading: '9.2 Makna Nyata dalam Fisika & Grafik',
        body: `
          <ul>
            <li><strong>Kinematika (Gerak Benda):</strong> Jika $s(t)$ menyatakan <em>posisi</em> benda pada waktu $t$, maka turunan pertama $v(t) = s'(t)$ adalah <strong>kecepatan</strong>, dan turunan kedua $a(t) = v'(t) = s''(t)$ adalah <strong>percepatan</strong> (seberapa cepat kecepatan berubah).</li>
            <li><strong>Bentuk Grafik:</strong> Turunan pertama $f'(x)$ memberi tahu apakah kurva <em>naik atau turun</em>, sedangkan turunan kedua $f''(x)$ memberi tahu <em>kecekungan</em> kurva (cekung ke atas seperti mangkuk atau cekung ke bawah seperti kubah) — yang akan kita dalami di Bab 13–14!</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <table class="cheat-table">
        <thead>
          <tr><th>Tingkat</th><th>Notasi Lagrange</th><th>Notasi Leibniz</th><th>Makna Gerak</th></tr>
        </thead>
        <tbody>
          <tr><td>Fungsi Asal</td><td>$f(x)$ atau $y$</td><td>$y$</td><td>Posisi $s(t)$</td></tr>
          <tr><td>Turunan ke-1</td><td>$f'(x)$ atau $y'$</td><td>$\\dfrac{dy}{dx}$</td><td>Kecepatan $v(t) = s'(t)$</td></tr>
          <tr><td>Turunan ke-2</td><td>$f''(x)$ atau $y''$</td><td>$\\dfrac{d^2 y}{dx^2}$</td><td>Percepatan $a(t) = s''(t)$</td></tr>
          <tr><td>Turunan ke-3</td><td>$f'''(x)$ atau $y'''$</td><td>$\\dfrac{d^3 y}{dx^3}$</td><td>Sentakan (<em>jerk</em>)</td></tr>
          <tr><td>Turunan ke-$n$</td><td>$f^{(n)}(x)$</td><td>$\\dfrac{d^n y}{dx^n}$</td><td>Turunan berulang ke-$n$</td></tr>
        </tbody>
      </table>
    `,
    tipsBox: `
      <ul>
        <li>Selalu <strong>sederhanakan dulu</strong> hasil $f'(x)$ sebelum menghitung $f''(x)$, agar tidak kerepotan menurunkan bentuk yang panjang.</li>
        <li>Amati pola pada fungsi berulang seperti $\\sin x$, $\\cos x$, dan $e^{kx}$: turunan ke-$n$ dari $e^{kx}$ selalu $k^n e^{kx}$!</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Mengira $f^{(4)}(x)$ artinya $[f(x)]^4$:</strong> tanda kurung kecil di atas seperti $f^{(4)}(x)$ selalu berarti <em>turunan ke-4</em>, bukan pangkat 4!</li>
        <li><strong>Mengira $\\frac{d^2 y}{dx^2} = \\left(\\frac{dy}{dx}\\right)^2$:</strong> SALAH! $\\frac{d^2y}{dx^2}$ berarti $\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)$, bukan kuadrat dari turunan pertama.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'extrema',
      preset: 'x^3 - 3*x',
      title: 'Amati Peran Turunan Kedua f\'\'(x) pada Titik Belok Kurva x³ − 3x'
    },
    examples: [
      {
        title: 'Contoh 1 — Turunan Pertama, Kedua, dan Ketiga Polinomial',
        question: 'Diketahui $f(x) = x^4 - 3x^3 + 5x^2 - 2x + 7$. Tentukan $f\'(x)$, $f\'\'(x)$, dan $f\'\'\'(x)$.',
        steps: [
          {
            label: 'Langkah 1: Hitung turunan pertama $f\'(x)$',
            math: '$$f\'(x) = 4x^3 - 9x^2 + 10x - 2$$',
            note: 'Turunkan setiap suku polinomial dengan aturan pangkat.'
          },
          {
            label: 'Langkah 2: Turunkan $f\'(x)$ untuk memperoleh $f\'\'(x)$',
            math: '$$f\'\'(x) = 12x^2 - 18x + 10$$',
            note: 'Konstanta $-2$ hilang menjadi $0$.'
          },
          {
            label: 'Langkah 3: Turunkan $f\'\'(x)$ untuk memperoleh $f\'\'\'(x)$',
            math: '$$f\'\'\'(x) = 24x - 18$$',
            note: 'Jika dilanjutkan sekali lagi, $f^{(4)}(x) = 24$, dan $f^{(5)}(x) = 0$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Turunan Tingkat Tinggi Fungsi Trigonometri',
        question: 'Diketahui $y = \\sin(2x)$. Tentukan $y\'\'$ dan $y\'\'\'$.',
        steps: [
          {
            label: 'Langkah 1: Hitung turunan pertama $y\'$',
            math: '$$y\' = 2\\cos(2x)$$',
            note: 'Gunakan aturan rantai: turunan $\\sin(2x)$ adalah $\\cos(2x) \\cdot 2$.'
          },
          {
            label: 'Langkah 2: Hitung turunan kedua $y\'\'$',
            math: '$$y\'\' = 2 \\cdot (-\\sin(2x)) \\cdot 2 = -4\\sin(2x)$$',
            note: 'Faktor $2$ muncul lagi dari aturan rantai pada sudut $2x$.'
          },
          {
            label: 'Langkah 3: Hitung turunan ketiga $y\'\'\'$',
            math: '$$y\'\'\' = -4 \\cdot (\\cos(2x)) \\cdot 2 = -8\\cos(2x)$$',
            note: 'Perhatikan pola koefisiennya: $2, -4, -8, +16, \\dots$'
          }
        ]
      },
      {
        title: 'Contoh 3 — Kecepatan dan Percepatan Benda',
        question: 'Posisi sebuah benda pada garis lurus adalah $s(t) = t^3 - 6t^2 + 9t + 2$ meter ($t$ dalam detik). Tentukan kecepatan dan percepatan benda saat $t = 2$ detik.',
        steps: [
          {
            label: 'Langkah 1: Cari fungsi kecepatan $v(t) = s\'(t)$ dan hitung $v(2)$',
            math: '$$v(t) = 3t^2 - 12t + 9 \\implies v(2) = 3(2)^2 - 12(2) + 9 = 12 - 24 + 9 = -3\\text{ m/s}$$',
            note: 'Tanda minus berarti saat $t = 2$ detik benda sedang bergerak mundur (ke arah negatif).'
          },
          {
            label: 'Langkah 2: Cari fungsi percepatan $a(t) = v\'(t) = s\'\'(t)$',
            math: '$$a(t) = 6t - 12$$',
            note: 'Turunkan fungsi kecepatan $v(t)$ terhadap $t$.'
          },
          {
            label: 'Langkah 3: Hitung percepatan saat $t = 2$ detik',
            math: '$$a(2) = 6(2) - 12 = 0\\text{ m/s}^2$$',
            note: 'Tepat pada $t = 2$ detik, percepatan benda bernilai $0\\text{ m/s}^2$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 10: TURUNAN IMPLISIT
  // =========================================================================
  window.TurunanApp.chaptersContent[10] = {
    id: 10,
    title: 'Bab 10: Turunan Implisit',
    subtitle: 'Menentukan dy/dx pada persamaan yang mencampur x dan y tanpa memisahkan y dulu',
    goals: [
      'Membedakan persamaan eksplisit ($y = f(x)$) dan persamaan implisit ($F(x, y) = 0$).',
      'Menerapkan aturan rantai terhadap variabel $y$ sehingga setiap turunan suku $y$ memunculkan faktor $\\frac{dy}{dx}$.',
      'Menentukan $\\frac{dy}{dx}$ dan kemiringan garis singgung kurva implisit di titik $(x_0, y_0)$.'
    ],
    sections: [
      {
        heading: '10.1 Apa Itu Fungsi Implisit?',
        body: `
          <p>Selama ini kita selalu menurunkan fungsi berbentuk <strong>eksplisit</strong> seperti $y = x^2 + 3x$, di mana $y$ sudah berdiri sendiri di ruas kiri. Namun banyak kurva penting — misalnya lingkaran $x^2 + y^2 = 25$ atau kurva $y^3 - 2x^2y = 4$ — mencampur $x$ dan $y$ bersama-sama sehingga sulit (atau mustahil) dipisahkan menjadi $y = \\dots$</p>
          <p>Dengan <strong>diferensiasi implisit</strong>, kita tidak perlu memisahkan $y$ dulu! Cukup ingat satu hal penting: <strong>$y$ adalah fungsi dari $x$</strong>, sehingga setiap kali kita menurunkan ekspresi yang mengandung $y$ terhadap $x$, kita wajib menerapkan aturan rantai dan mengalikannya dengan $\\frac{dy}{dx}$ (atau $y'$).</p>
        `
      },
      {
        heading: '10.2 Langkah Sistematis Diferensiasi Implisit',
        body: `
          <ol>
            <li><strong>Turunkan kedua ruas terhadap $x$:</strong> suku yang hanya berisi $x$ diturunkan seperti biasa; setiap suku berisi $y$ diturunkan terhadap $y$ lalu <strong>dikalikan $\\frac{dy}{dx}$</strong>.</li>
            <li><strong>Kumpulkan semua suku yang memuat $\\frac{dy}{dx}$</strong> di ruas kiri, dan pindahkan suku lainnya ke ruas kanan.</li>
            <li><strong>Faktorkan $\\frac{dy}{dx}$</strong> di ruas kiri, lalu bagi untuk mendapatkan $\\frac{dy}{dx} = \\dots$</li>
          </ol>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$\\frac{d}{dx}(y^n) = n y^{n-1} \\frac{dy}{dx}, \\qquad \\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}, \\qquad \\frac{d}{dx}(\\sin y) = \\cos(y) \\frac{dy}{dx}$$
      </div>
      <p style="margin:0;">Hasil turunan implisit $\\frac{dy}{dx}$ umumnya memuat kedua variabel $x$ dan $y$ sekaligus — itu hal yang wajar!</p>
    `,
    tipsBox: `
      <ul>
        <li>Jika soal hanya meminta <strong>nilai $\\frac{dy}{dx}$ di satu titik $(x_0, y_0)$</strong>, kamu boleh langsung menyubstitusi angka $x_0$ dan $y_0$ <em>tepat setelah Langkah 1</em>! Perhitungannya menjadi jauh lebih cepat dan minim salah aljabar.</li>
        <li>Hati-hati dengan suku campuran seperti $xy$ atau $x^2 y$: selalu perlakukan sebagai <strong>aturan hasil kali</strong>!</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Lupa mengalikan $\\frac{dy}{dx}$ saat menurunkan suku $y$:</strong> $\\frac{d}{dx}(y^2)$ adalah $2y \\frac{dy}{dx}$, <em>bukan</em> $2y$ saja!</li>
        <li><strong>Lupa menurunkan ruas kanan yang berupa konstanta menjadi $0$:</strong> pada $x^2 + y^2 = 25$, turunan $25$ adalah $0$ (bukan tetap $25$).</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'tangent',
      preset: 'sqrt(9 - x^2)',
      title: 'Garis Singgung pada Setengah Lingkaran x² + y² = 9 (Gradien = −x/y)'
    },
    examples: [
      {
        title: 'Contoh 1 — Turunan Implisit pada Persamaan Lingkaran',
        question: 'Diketahui persamaan lingkaran $x^2 + y^2 = 25$. Tentukan $\\dfrac{dy}{dx}$ dan kemiringan garis singgungnya di titik $(3, 4)$.',
        steps: [
          {
            label: 'Langkah 1: Turunkan kedua ruas terhadap $x$',
            math: '$$\\frac{d}{dx}(x^2) + \\frac{d}{dx}(y^2) = \\frac{d}{dx}(25) \\implies 2x + 2y\\frac{dy}{dx} = 0$$',
            note: 'Suku $y^2$ memunculkan $\\frac{dy}{dx}$, sedangkan konstanta $25$ turunannya $0$.'
          },
          {
            label: 'Langkah 2: Pisahkan $\\frac{dy}{dx}$',
            math: '$$2y\\frac{dy}{dx} = -2x \\implies \\frac{dy}{dx} = -\\frac{2x}{2y} = -\\frac{x}{y}$$',
            note: 'Bagi kedua ruas dengan $2y$ ($y \\neq 0$).'
          },
          {
            label: 'Langkah 3: Substitusikan titik $(3, 4)$',
            math: '$$\\left.\\frac{dy}{dx}\\right|_{(3,4)} = -\\frac{3}{4}$$',
            note: 'Kemiringan garis singgung lingkaran di $(3, 4)$ adalah $-\\frac{3}{4}$ (tegak lurus dengan jari-jari yang bergradien $\\frac{4}{3}$!).'
          }
        ]
      },
      {
        title: 'Contoh 2 — Persamaan Implisit dengan Suku Perkalian $xy$',
        question: 'Tentukan $\\dfrac{dy}{dx}$ jika diketahui $x^2 + xy + y^2 = 7$.',
        steps: [
          {
            label: 'Langkah 1: Turunkan tiap suku terhadap $x$ (pakai aturan hasil kali pada $xy$)',
            math: '$$2x + \\left(1 \\cdot y + x\\frac{dy}{dx}\\right) + 2y\\frac{dy}{dx} = 0$$',
            note: 'Ingat: $\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}$.'
          },
          {
            label: 'Langkah 2: Kelompokkan suku yang memuat $\\frac{dy}{dx}$ di kiri',
            math: '$$(x + 2y)\\frac{dy}{dx} = -(2x + y)$$',
            note: 'Pindahkan $2x + y$ ke ruas kanan menjadi negatif.'
          },
          {
            label: 'Langkah 3: Bagi dengan $(x + 2y)$',
            math: '$$\\frac{dy}{dx} = -\\frac{2x + y}{x + 2y}$$',
            note: 'Berlaku selama $x + 2y \\neq 0$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Menentukan Nilai $\\frac{dy}{dx}$ di Titik Tertentu',
        question: 'Diketahui kurva $y^3 - 2x^2y = 4$. Tentukan nilai $\\dfrac{dy}{dx}$ di titik $(1, 2)$.',
        steps: [
          {
            label: 'Langkah 1: Turunkan kedua ruas terhadap $x$',
            math: '$$3y^2\\frac{dy}{dx} - \\left(4xy + 2x^2\\frac{dy}{dx}\\right) = 0$$',
            note: 'Bungkus turunan $2x^2y$ dalam tanda kurung karena didahului tanda minus!'
          },
          {
            label: 'Langkah 2: Buka kurung dan kelompokkan $\\frac{dy}{dx}$',
            math: '$$(3y^2 - 2x^2)\\frac{dy}{dx} = 4xy \\implies \\frac{dy}{dx} = \\frac{4xy}{3y^2 - 2x^2}$$',
            note: 'Pindahkan $-4xy$ ke ruas kanan menjadi $+4xy$.'
          },
          {
            label: 'Langkah 3: Substitusikan $x = 1$ dan $y = 2$',
            math: '$$\\left.\\frac{dy}{dx}\\right|_{(1,2)} = \\frac{4(1)(2)}{3(2)^2 - 2(1)^2} = \\frac{8}{12 - 2} = \\frac{8}{10} = \\frac{4}{5}$$',
            note: 'Jadi, nilai $\\frac{dy}{dx}$ di titik $(1, 2)$ adalah $\\frac{4}{5} = 0{,}8$.'
          }
        ]
      }
    ]
  };
})();
