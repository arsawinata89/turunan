/**
 * js/data/chapters-1-5.js
 * Konten materi lengkap Bab 1 sampai Bab 5 dalam Bahasa Indonesia yang ramah siswa.
 * Setiap bab mencakup: tujuan belajar, penjelasan konsep, rumus penting, tips,
 * kesalahan umum, visualisasi interaktif tersemat, dan 3 contoh soal bertahap.
 */
(function () {
  window.TurunanApp = window.TurunanApp || {};
  window.TurunanApp.chaptersContent = window.TurunanApp.chaptersContent || {};

  // =========================================================================
  // BAB 1: PENGANTAR TURUNAN
  // =========================================================================
  window.TurunanApp.chaptersContent[1] = {
    id: 1,
    title: 'Bab 1: Pengantar Turunan',
    subtitle: 'Konsep limit singkat, laju perubahan rata-rata vs sesaat, dan kemiringan garis singgung',
    goals: [
      'Memahami ide dasar limit fungsi secara intuitif sebagai nilai yang didekati.',
      'Membedakan laju perubahan rata-rata (pada suatu selang) dan laju perubahan sesaat (di satu titik).',
      'Memahami hubungan antara garis sekan, garis singgung, dan kemiringan (gradien) kurva.'
    ],
    sections: [
      {
        heading: '1.1 Mengapa Kita Belajar Turunan?',
        body: `
          <p>Bayangkan kamu naik motor dari rumah ke sekolah sejauh <strong>12 km</strong> dalam waktu <strong>30 menit (0,5 jam)</strong>. Kecepatan rata-ratamu adalah $12 / 0{,}5 = 24\\text{ km/jam}$. Namun, apakah jarum speedometer selalu menunjuk angka 24? Tentu tidak! Kadang 0 km/jam saat lampu merah, kadang 45 km/jam di jalan kosong.</p>
          <p>Angka yang ditunjukkan speedometer pada <em>satu detik tertentu</em> itulah contoh nyata dari <strong>laju perubahan sesaat</strong> — dan alat matematika untuk menghitungnya adalah <strong>turunan (diferensial)</strong>.</p>
        `
      },
      {
        heading: '1.2 Konsep Limit Singkat',
        body: `
          <p>Sebelum menghitung laju sesaat, kita memerlukan konsep <strong>limit</strong>. Notasi $\\lim_{x \\to a} f(x) = L$ dibaca: <em>"ketika $x$ semakin dekat sekali ke $a$ (tanpa harus sama dengan $a$), nilai $f(x)$ semakin dekat ke $L$"</em>.</p>
          <p>Untuk fungsi yang mulus (seperti polinomial), menghitung limit cukup dengan substitusi langsung. Namun, jika substitusi menghasilkan bentuk tak tentu $\\frac{0}{0}$, kita harus <strong>menyederhanakan dulu</strong> (misalnya dengan pemfaktoran) sebelum menyubstitusi.</p>
        `
      },
      {
        heading: '1.3 Laju Perubahan Rata-rata vs Laju Perubahan Sesaat',
        body: `
          <p>Misalkan suatu besaran berubah mengikuti fungsi $y = f(x)$:</p>
          <ul>
            <li><strong>Laju perubahan rata-rata</strong> dari $x = a$ sampai $x = b$ (atau dari $x$ ke $x + h$) adalah perbandingan perubahan $y$ terhadap perubahan $x$:
              $$\\text{Laju rata-rata} = \\frac{f(b) - f(a)}{b - a} = \\frac{f(x + h) - f(x)}{h}$$
            </li>
            <li>Secara geometri, nilai ini sama dengan <strong>kemiringan garis sekan</strong> (garis yang memotong kurva di dua titik).</li>
            <li><strong>Laju perubahan sesaat</strong> di titik $x$ diperoleh dengan memperkecil jarak $h$ sampai mendekati $0$ ($h \\to 0$). Saat kedua titik berimpit, garis sekan berubah menjadi <strong>garis singgung</strong> kurva di titik $x$!</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$m_{\\text{sekan}} = \\frac{f(x_0 + h) - f(x_0)}{h} \\qquad \\Longrightarrow \\qquad m_{\\text{singgung}} = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$$
      </div>
      <ul>
        <li>Jika $m > 0$, kurva sedang <strong>naik</strong> di titik tersebut.</li>
        <li>Jika $m < 0$, kurva sedang <strong>turun</strong> di titik tersebut.</li>
        <li>Jika $m = 0$, garis singgungnya <strong>mendatar (horizontal)</strong>.</li>
      </ul>
    `,
    tipsBox: `
      <ul>
        <li>Coba geser slider $h$ mendekati $0$ pada visualisasi di bawah ini untuk melihat sendiri bagaimana garis sekan (oranye putus-putus) berubah menyatu dengan garis singgung (hijau).</li>
        <li>Ingat: kemiringan (gradien) garis lurus adalah $\\frac{\\Delta y}{\\Delta x} = \\frac{\\text{naik/turun}}{\\text{maju}}$. Turunan memperluas ide ini ke kurva yang melengkung!</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Langsung memasukkan $h = 0$ sebelum disederhanakan:</strong> ini selalu menghasilkan $\\frac{0}{0}$ yang tidak bermakna. Faktorkan dan coret $h$ dulu, baru masukkan $h = 0$.</li>
        <li><strong>Tertukar pembilang dan penyebut:</strong> kemiringan adalah $\\frac{\\Delta y}{\\Delta x}$, bukan $\\frac{\\Delta x}{\\Delta y}$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'secant',
      preset: 'x^2',
      title: 'Eksplorasi Interaktif: Garis Sekan Mendekati Garis Singgung'
    },
    examples: [
      {
        title: 'Contoh 1 — Menghitung Laju Perubahan Rata-rata',
        question: 'Sebuah benda jatuh bebas dengan jarak tempuh $s(t) = 5t^2$ meter, dengan $t$ dalam detik. Tentukan kecepatan rata-rata benda dari $t = 1$ detik sampai $t = 3$ detik.',
        steps: [
          {
            label: 'Langkah 1: Hitung posisi awal dan posisi akhir',
            math: '$$s(1) = 5(1)^2 = 5\\text{ m}, \\qquad s(3) = 5(3)^2 = 45\\text{ m}$$',
            note: 'Substitusikan nilai $t = 1$ dan $t = 3$ ke dalam fungsi jarak $s(t)$.'
          },
          {
            label: 'Langkah 2: Gunakan rumus laju perubahan rata-rata',
            math: '$$\\bar{v} = \\frac{s(3) - s(1)}{3 - 1} = \\frac{45 - 5}{2}$$',
            note: 'Selisih jarak dibagi dengan selisih waktu.'
          },
          {
            label: 'Langkah 3: Sederhanakan hasilnya',
            math: '$$\\bar{v} = \\frac{40}{2} = 20\\text{ m/s}$$',
            note: 'Jadi, kecepatan rata-rata benda pada selang $t = 1$ sampai $t = 3$ detik adalah $20\\text{ m/s}$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Dari Kemiringan Garis Sekan ke Garis Singgung',
        question: 'Diketahui kurva $f(x) = x^2$. Tentukan kemiringan garis sekan dari $x = 2$ ke $x = 2 + h$, lalu tentukan kemiringan garis singgung di $x = 2$.',
        steps: [
          {
            label: 'Langkah 1: Tentukan $f(2)$ dan $f(2 + h)$',
            math: '$$f(2) = 2^2 = 4, \\qquad f(2 + h) = (2 + h)^2 = 4 + 4h + h^2$$',
            note: 'Gunakan identitas kuadrat $(a + b)^2 = a^2 + 2ab + b^2$.'
          },
          {
            label: 'Langkah 2: Susun kemiringan garis sekan',
            math: '$$m_{\\text{sekan}} = \\frac{f(2 + h) - f(2)}{h} = \\frac{(4 + 4h + h^2) - 4}{h} = \\frac{4h + h^2}{h}$$',
            note: 'Suku $4$ dan $-4$ saling menghilangkan.'
          },
          {
            label: 'Langkah 3: Faktorkan $h$ dan sederhanakan ($h \\neq 0$)',
            math: '$$m_{\\text{sekan}} = \\frac{h(4 + h)}{h} = 4 + h$$',
            note: 'Karena $h$ mendekati $0$ tetapi belum sama dengan $0$, kita boleh mencoret $h$.'
          },
          {
            label: 'Langkah 4: Ambil limit $h \\to 0$ untuk garis singgung',
            math: '$$m_{\\text{singgung}} = \\lim_{h \\to 0} (4 + h) = 4 + 0 = 4$$',
            note: 'Kemiringan garis singgung kurva $f(x) = x^2$ di titik $x = 2$ adalah $4$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Menyelesaikan Limit Bentuk Tak Tentu 0/0',
        question: 'Hitunglah nilai limit berikut: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$$',
        steps: [
          {
            label: 'Langkah 1: Uji substitusi langsung',
            math: '$$\\frac{3^2 - 9}{3 - 3} = \\frac{0}{0} \\quad (\\text{bentuk tak tentu})$$',
            note: 'Karena hasilnya $0/0$, kita perlu menyederhanakan fungsinya terlebih dahulu.'
          },
          {
            label: 'Langkah 2: Faktorkan pembilang',
            math: '$$x^2 - 9 = (x - 3)(x + 3)$$',
            note: 'Gunakan sifat selisih dua kuadrat: $a^2 - b^2 = (a - b)(a + b)$.'
          },
          {
            label: 'Langkah 3: Coret faktor pembuat nol $(x - 3)$ lalu substitusi',
            math: '$$\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$$',
            note: 'Nilai limit yang didekati saat $x \\to 3$ adalah $6$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 2: DEFINISI TURUNAN (DARI LIMIT)
  // =========================================================================
  window.TurunanApp.chaptersContent[2] = {
    id: 2,
    title: 'Bab 2: Definisi Turunan (dari Limit)',
    subtitle: 'Menentukan fungsi turunan secara langsung dari rumus limit',
    goals: [
      'Menuliskan dan memahami makna definisi formal turunan menggunakan limit.',
      'Mengenal berbagai notasi turunan: $f\'(x)$, $y\'$, dan $\\frac{dy}{dx}$.',
      'Mampu mencari turunan fungsi linear, kuadrat, dan pecahan sederhana langsung dari definisi limit.'
    ],
    sections: [
      {
        heading: '2.1 Dari Satu Titik ke Fungsi Turunan',
        body: `
          <p>Pada Bab 1, kita mencari kemiringan garis singgung di satu titik tertentu, misalnya $x = 2$. Sekarang, bagaimana jika kita tidak mengganti $x$ dengan angka dulu, melainkan membiarkannya tetap sebagai variabel $x$?</p>
          <p>Hasilnya bukan lagi satu angka, melainkan sebuah <strong>fungsi baru</strong> yang disebut <strong>fungsi turunan</strong>, ditulis $f'(x)$ (dibaca: <em>"f aksen x"</em>). Dengan memiliki $f'(x)$, kita bisa langsung menghitung kemiringan garis singgung di titik $x$ mana pun hanya dengan memasukkan angkanya!</p>
        `
      },
      {
        heading: '2.2 Notasi-Notasi Turunan',
        body: `
          <p>Dalam buku Matematika dan Fisika, turunan fungsi $y = f(x)$ terhadap $x$ sering ditulis dengan beberapa simbol yang artinya sama:</p>
          <ul>
            <li><strong>Notasi Lagrange:</strong> $f'(x)$ atau $y'$ (paling ringkas untuk fungsi satu variabel).</li>
            <li><strong>Notasi Leibniz:</strong> $\\frac{dy}{dx}$ atau $\\frac{df}{dx}$ (sangat jelas menunjukkan variabel mana yang diturunkan terhadap variabel mana).</li>
            <li><strong>Notasi Operator:</strong> $\\frac{d}{dx}[f(x)]$ atau $D_x f(x)$ (artinya "turunkan ekspresi di dalam kurung terhadap $x$").</li>
          </ul>
        `
      },
      {
        heading: '2.3 Strategi 4 Langkah Memakai Definisi Limit',
        body: `
          <ol>
            <li>Tulis $f(x + h)$ dengan mengganti setiap huruf $x$ pada $f(x)$ menjadi $(x + h)$.</li>
            <li>Hitung selisih $f(x + h) - f(x)$ lalu sederhanakan (semua suku tanpa $h$ pasti akan habis!).</li>
            <li>Bagi hasilnya dengan $h$ sehingga faktor $h$ di penyebut dapat dicoret.</li>
            <li>Hitung limitnya dengan mengganti sisa $h$ menjadi $0$.</li>
          </ol>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$
      </div>
      <p style="margin:0;">Fungsi $f$ dikatakan <strong>terdiferensialkan</strong> di $x$ jika limit di atas ada dan bernilai hingga. Catatan: jika suatu fungsi terdiferensialkan di $x$, maka fungsi itu pasti kontinu di $x$ (tetapi fungsi kontinu belum tentu terdiferensialkan, misalnya pada sudut tajam seperti $|x|$ di $x=0$).</p>
    `,
    tipsBox: `
      <ul>
        <li><strong>Cek cepat aljabar:</strong> pada langkah $f(x+h) - f(x)$ untuk polinomial, semua suku yang <em>tidak mengandung $h$</em> WAJIB habis saling mengurangkan. Jika masih tersisa suku tanpa $h$, periksa lagi tanda kurung atau penjabarannya!</li>
        <li>Untuk fungsi berbentuk pecahan seperti $\\frac{1}{x}$, samakan penyebutnya terlebih dahulu di bagian pembilang.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Menulis $f(x + h)$ sebagai $f(x) + h$:</strong> SALAH! Jika $f(x) = x^2$, maka $f(x+h) = (x+h)^2 = x^2 + 2xh + h^2$, bukan $x^2 + h$.</li>
        <li><strong>Lupa tanda kurung saat mengurangkan $f(x)$:</strong> saat menghitung $f(x+h) - f(x)$, bungkus seluruh $f(x)$ dengan tanda kurung agar tanda minus masuk ke setiap suku.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'tangent',
      preset: 'x^3 - 3*x',
      title: 'Visualisasi Kemiringan Garis Singgung f\'(x) di Setiap Titik x'
    },
    examples: [
      {
        title: 'Contoh 1 — Turunan Fungsi Linear dari Definisi Limit',
        question: 'Gunakan definisi limit untuk menentukan turunan dari $f(x) = 3x - 5$.',
        steps: [
          {
            label: 'Langkah 1: Cari $f(x + h)$',
            math: '$$f(x + h) = 3(x + h) - 5 = 3x + 3h - 5$$',
            note: 'Ganti $x$ dengan $(x + h)$ lalu kalikan masuk angka $3$.'
          },
          {
            label: 'Langkah 2: Hitung $f(x + h) - f(x)$',
            math: '$$f(x + h) - f(x) = (3x + 3h - 5) - (3x - 5) = 3h$$',
            note: 'Perhatikan bahwa $3x - 3x = 0$ dan $-5 - (-5) = 0$.'
          },
          {
            label: 'Langkah 3: Bagi dengan $h$ lalu ambil limit $h \\to 0$',
            math: '$$f\'(x) = \\lim_{h \\to 0} \\frac{3h}{h} = \\lim_{h \\to 0} 3 = 3$$',
            note: 'Hasilnya konstanta $3$, sesuai dengan gradien garis lurus $y = 3x - 5$!'
          }
        ]
      },
      {
        title: 'Contoh 2 — Turunan Fungsi Kuadrat dari Definisi Limit',
        question: 'Gunakan definisi limit untuk menentukan $f\'(x)$ jika $f(x) = 2x^2 + x$.',
        steps: [
          {
            label: 'Langkah 1: Jabarkan $f(x + h)$',
            math: '$$f(x + h) = 2(x + h)^2 + (x + h) = 2(x^2 + 2xh + h^2) + x + h = 2x^2 + 4xh + 2h^2 + x + h$$',
            note: 'Kuadratkan $(x + h)$ dulu sebelum dikali $2$.'
          },
          {
            label: 'Langkah 2: Kurangkan dengan $f(x)$',
            math: '$$f(x + h) - f(x) = (2x^2 + 4xh + 2h^2 + x + h) - (2x^2 + x) = 4xh + 2h^2 + h$$',
            note: 'Semua suku tanpa $h$ ($2x^2$ dan $x$) habis tercoret.'
          },
          {
            label: 'Langkah 3: Keluarkan faktor $h$ dan bagi dengan $h$',
            math: '$$\\frac{f(x + h) - f(x)}{h} = \\frac{h(4x + 2h + 1)}{h} = 4x + 2h + 1$$',
            note: 'Faktor $h$ di pembilang dan penyebut dicoret.'
          },
          {
            label: 'Langkah 4: Ambil limit $h \\to 0$',
            math: '$$f\'(x) = \\lim_{h \\to 0} (4x + 2h + 1) = 4x + 2(0) + 1 = 4x + 1$$',
            note: 'Jadi, turunan dari $f(x) = 2x^2 + x$ adalah $f\'(x) = 4x + 1$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Turunan Fungsi Pecahan Sederhana dari Definisi Limit',
        question: 'Tentukan $f\'(x)$ untuk $f(x) = \\dfrac{1}{x}$ ($x \\neq 0$) menggunakan definisi limit.',
        steps: [
          {
            label: 'Langkah 1: Hitung $f(x + h) - f(x)$ dengan menyamakan penyebut',
            math: '$$f(x + h) - f(x) = \\frac{1}{x + h} - \\frac{1}{x} = \\frac{x - (x + h)}{x(x + h)} = \\frac{-h}{x(x + h)}$$',
            note: 'Penyebut bersama adalah $x(x + h)$.'
          },
          {
            label: 'Langkah 2: Bagi hasilnya dengan $h$',
            math: '$$\\frac{f(x + h) - f(x)}{h} = \\frac{-h}{x(x + h)} \\cdot \\frac{1}{h} = \\frac{-1}{x(x + h)}$$',
            note: 'Membagi dengan $h$ sama dengan mengalikan dengan $\\frac{1}{h}$, lalu coret $h$.'
          },
          {
            label: 'Langkah 3: Ambil limit $h \\to 0$',
            math: '$$f\'(x) = \\lim_{h \\to 0} \\frac{-1}{x(x + h)} = \\frac{-1}{x(x + 0)} = -\\frac{1}{x^2}$$',
            note: 'Jadi, turunan dari $\\frac{1}{x}$ adalah $-\\frac{1}{x^2}$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 3: ATURAN DASAR TURUNAN
  // =========================================================================
  window.TurunanApp.chaptersContent[3] = {
    id: 3,
    title: 'Bab 3: Aturan Dasar Turunan',
    subtitle: 'Aturan konstanta, aturan pangkat, kelipatan konstanta, serta jumlah dan selisih',
    goals: [
      'Menghitung turunan fungsi tanpa harus mengulang limit dari awal setiap kali.',
      'Menguasai 4 aturan dasar: konstanta, pangkat, kelipatan konstanta, dan jumlah/selisih.',
      'Menghitung nilai turunan di titik tertentu $f\'(a)$ dengan cepat dan tepat.'
    ],
    sections: [
      {
        heading: '3.1 Jalan Pintas yang Sah secara Matematis',
        body: `
          <p>Menghitung turunan dengan definisi limit untuk fungsi seperti $f(x) = x^7 - 5x^4 + 12$ tentu sangat panjang. Untungnya, dari definisi limit tersebut kita dapat membuktikan aturan-aturan praktis yang jauh lebih cepat!</p>
        `
      },
      {
        heading: '3.2 Empat Aturan Dasar yang Wajib Hafal',
        body: `
          <ol>
            <li><strong>Aturan Konstanta:</strong> Grafik $f(x) = c$ adalah garis mendatar dengan kemiringan $0$. Maka turunan konstanta selalu $0$. Contoh: $\\frac{d}{dx}(7) = 0$.</li>
            <li><strong>Aturan Pangkat (Power Rule):</strong> Untuk $f(x) = x^n$ ($n$ bilangan real), <em>turunkan pangkatnya ke depan, lalu kurangi pangkatnya dengan 1</em>:
              $$\\frac{d}{dx}(x^n) = n \\cdot x^{n-1}$$
              Contoh: $\\frac{d}{dx}(x^4) = 4x^3$, dan $\\frac{d}{dx}(x) = 1 \\cdot x^0 = 1$.</li>
            <li><strong>Aturan Kelipatan Konstanta:</strong> Konstanta pengali di depan fungsi cukup ikut dikalikan:
              $$\\frac{d}{dx}[c \\cdot f(x)] = c \\cdot f'(x)$$
              Contoh: $\\frac{d}{dx}(6x^3) = 6 \\cdot (3x^2) = 18x^2$.</li>
            <li><strong>Aturan Jumlah dan Selisih:</strong> Turunan dari penjumlahan/pengurangan fungsi dapat dikerjakan <em>suku demi suku</em>:
              $$\\frac{d}{dx}[f(x) \\pm g(x)] = f'(x) \\pm g'(x)$$</li>
          </ol>
        `
      }
    ],
    formulaBox: `
      <table class="cheat-table">
        <thead>
          <tr><th>Nama Aturan</th><th>Fungsi $f(x)$</th><th>Turunan $f'(x)$</th></tr>
        </thead>
        <tbody>
          <tr><td>Konstanta</td><td>$c$</td><td>$0$</td></tr>
          <tr><td>Identitas</td><td>$x$</td><td>$1$</td></tr>
          <tr><td>Pangkat</td><td>$x^n$</td><td>$n x^{n-1}$</td></tr>
          <tr><td>Kelipatan Konstanta</td><td>$c \\cdot u(x)$</td><td>$c \\cdot u'(x)$</td></tr>
          <tr><td>Jumlah &amp; Selisih</td><td>$u(x) \\pm v(x)$</td><td>$u'(x) \\pm v'(x)$</td></tr>
        </tbody>
      </table>
    `,
    tipsBox: `
      <ul>
        <li>Hafalkan kalimat kunci Aturan Pangkat: <strong>"Pangkat turun ke depan (dikali koefisien), lalu pangkat lama berkurang 1."</strong></li>
        <li>Untuk mencari $f'(2)$, <strong>turunkan dulu fungsinya</strong> untuk mendapat $f'(x)$, baru masukkan $x = 2$. Jangan memasukkan $x = 2$ sebelum diturunkan!</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Mengira turunan dari $5x$ adalah $0$:</strong> ingat, turunan dari $5$ (konstanta berdiri sendiri) adalah $0$, tetapi turunan dari $5x$ adalah $5 \\cdot 1 = 5$.</li>
        <li><strong>Lupa mengurangi pangkat untuk pangkat negatif:</strong> jika $x^{-2}$ diturunkan, pangkat barunya adalah $-2 - 1 = -3$ (bukan $-1$!).</li>
        <li><strong>Mengira aturan jumlah berlaku untuk perkalian:</strong> $(u \\cdot v)'$ <em>bukan</em> $u' \\cdot v'$. Perkalian memiliki aturan khusus di Bab 5!</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: 'x^3 - 3*x',
      title: 'Bandingkan Langsung Grafik f(x) dan Turunannya f\'(x)'
    },
    examples: [
      {
        title: 'Contoh 1 — Aturan Pangkat & Kelipatan Konstanta',
        question: 'Tentukan turunan pertama dari $f(x) = 5x^4$.',
        steps: [
          {
            label: 'Langkah 1: Pisahkan koefisien konstanta',
            math: '$$f\'(x) = 5 \\cdot \\frac{d}{dx}(x^4)$$',
            note: 'Gunakan aturan kelipatan konstanta.'
          },
          {
            label: 'Langkah 2: Terapkan aturan pangkat ($n = 4$)',
            math: '$$f\'(x) = 5 \\cdot (4x^{4-1}) = 5 \\cdot 4x^3$$',
            note: 'Turunkan pangkat $4$ ke depan, lalu kurangi pangkatnya menjadi $4 - 1 = 3$.'
          },
          {
            label: 'Langkah 3: Kalikan koefisiennya',
            math: '$$f\'(x) = 20x^3$$',
            note: 'Jadi, turunan dari $5x^4$ adalah $20x^3$.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Aturan Jumlah, Selisih, dan Konstanta',
        question: 'Tentukan $f\'(x)$ jika $f(x) = 3x^3 - 7x^2 + 4x - 12$.',
        steps: [
          {
            label: 'Langkah 1: Turunkan tiap suku secara terpisah',
            math: '$$\\frac{d}{dx}(3x^3) = 9x^2, \\quad \\frac{d}{dx}(-7x^2) = -14x, \\quad \\frac{d}{dx}(4x) = 4, \\quad \\frac{d}{dx}(-12) = 0$$',
            note: 'Gunakan aturan pangkat pada tiga suku pertama dan aturan konstanta pada $-12$.'
          },
          {
            label: 'Langkah 2: Gabungkan semua hasil',
            math: '$$f\'(x) = 9x^2 - 14x + 4$$',
            note: 'Suku konstanta $-12$ hilang karena turunannya $0$.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Menentukan Nilai Turunan di Satu Titik',
        question: 'Diketahui $g(x) = x^5 - 4x^2 + 9$. Hitunglah nilai $g\'(2)$.',
        steps: [
          {
            label: 'Langkah 1: Cari fungsi turunan $g\'(x)$ terlebih dahulu',
            math: '$$g\'(x) = 5x^4 - 8x + 0 = 5x^4 - 8x$$',
            note: 'Turunkan setiap suku terhadap $x$.'
          },
          {
            label: 'Langkah 2: Substitusikan $x = 2$ ke $g\'(x)$',
            math: '$$g\'(2) = 5(2)^4 - 8(2) = 5(16) - 16$$',
            note: 'Hitung $2^4 = 16$ terlebih dahulu.'
          },
          {
            label: 'Langkah 3: Sederhanakan',
            math: '$$g\'(2) = 80 - 16 = 64$$',
            note: 'Jadi, nilai turunan $g$ di $x = 2$ adalah $64$.'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 4: TURUNAN FUNGSI ALJABAR (POLINOMIAL, AKAR, PECAHAN)
  // =========================================================================
  window.TurunanApp.chaptersContent[4] = {
    id: 4,
    title: 'Bab 4: Turunan Fungsi Aljabar',
    subtitle: 'Mengubah bentuk akar dan pecahan aljabar menjadi bentuk pangkat sebelum diturunkan',
    goals: [
      'Mengubah bentuk akar ($\\sqrt{x}$, $\\sqrt[n]{x^m}$) ke bentuk pangkat pecahan $x^{m/n}$.',
      'Mengubah bentuk pecahan sederhana ($\\frac{a}{x^n}$) ke bentuk pangkat negatif $a x^{-n}$.',
      'Menurunkan fungsi aljabar campuran (polinomial, akar, dan pecahan) dengan rapi.'
    ],
    sections: [
      {
        heading: '4.1 Kunci Rahasia: Ubah Bentuk Dulu, Baru Turunkan!',
        body: `
          <p>Aturan pangkat $\\frac{d}{dx}(x^n) = nx^{n-1}$ ternyata berlaku tidak hanya untuk $n$ bilangan bulat positif, melainkan untuk <strong>semua bilangan real $n$</strong> — termasuk pangkat negatif dan pangkat pecahan!</p>
          <p>Oleh karena itu, ketika bertemu fungsi akar atau pecahan dengan penyebut satu suku, langkah paling cerdas adalah <strong>mengubahnya dulu ke bentuk $a \\cdot x^n$</strong>, baru kita turunkan dengan aturan pangkat.</p>
        `
      },
      {
        heading: '4.2 Pengingat Sifat Eksponen yang Sering Dipakai',
        body: `
          <ul>
            <li>Bentuk akar ke pangkat pecahan: $\\sqrt{x} = x^{1/2}$ dan $\\sqrt[n]{x^m} = x^{m/n}$.</li>
            <li>Pecahan ke pangkat negatif: $\\dfrac{1}{x^n} = x^{-n}$ dan $\\dfrac{1}{\\sqrt{x}} = x^{-1/2}$.</li>
            <li>Perkalian basis sama: $x^a \\cdot x^b = x^{a+b}$, contohnya $x \\sqrt{x} = x^1 \\cdot x^{1/2} = x^{3/2}$.</li>
            <li>Pembagian basis sama: $\\dfrac{x^a}{x^b} = x^{a-b}$.</li>
          </ul>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$\\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}, \\qquad \\frac{d}{dx}\\left(\\frac{1}{x}\\right) = -\\frac{1}{x^2}, \\qquad \\frac{d}{dx}\\left(\\frac{a}{x^n}\\right) = -\\frac{a \\cdot n}{x^{n+1}}$$
      </div>
      <p style="margin:0;">Rumus cepat di atas berasal langsung dari aturan pangkat setelah diubah ke $x^{1/2}$, $x^{-1}$, dan $a x^{-n}$.</p>
    `,
    tipsBox: `
      <ul>
        <li>Jika pembilang terdiri dari beberapa suku dan penyebutnya hanya <strong>satu suku</strong> (mis. $\\frac{2x^3 - 5x + 3}{x^2}$), pecah menjadi pecahan terpisah dulu! Cara ini jauh lebih singkat daripada aturan hasil bagi.</li>
        <li>Biasakan mengembalikan hasil akhir yang berpangkat negatif atau pecahan ke bentuk pecahan/akar positif agar mudah dicocokkan dengan pilihan ganda.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Salah mengurangkan pangkat pecahan:</strong> $\\frac{1}{2} - 1 = -\\frac{1}{2}$ (bukan $\\frac{1}{2}$), dan $\\frac{2}{3} - 1 = -\\frac{1}{3}$.</li>
        <li><strong>Mengira $\\frac{1}{3x^2} = 3x^{-2}$:</strong> SALAH! Angka $3$ tetap berada di penyebut, sehingga $\\frac{1}{3x^2} = \\frac{1}{3} x^{-2}$.</li>
        <li><strong>Menurunkan pembilang dan penyebut secara terpisah:</strong> $\\left(\\frac{u}{v}\\right)' \\neq \\frac{u'}{v'}$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'tangent',
      preset: 'sqrt(x)',
      title: 'Amati Kemiringan Kurva Akar f(x) = √x (Makin Curam Saat x Mendekati 0)'
    },
    examples: [
      {
        title: 'Contoh 1 — Turunan Fungsi Bentuk Akar',
        question: 'Tentukan turunan pertama dari $f(x) = 6\\sqrt{x} - 4\\sqrt[3]{x^2}$.',
        steps: [
          {
            label: 'Langkah 1: Ubah seluruh bentuk akar ke pangkat pecahan',
            math: '$$f(x) = 6x^{1/2} - 4x^{2/3}$$',
            note: 'Ingat $\\sqrt{x} = x^{1/2}$ dan $\\sqrt[3]{x^2} = x^{2/3}$.'
          },
          {
            label: 'Langkah 2: Terapkan aturan pangkat pada tiap suku',
            math: '$$f\'(x) = 6 \\cdot \\frac{1}{2} x^{\\frac{1}{2} - 1} - 4 \\cdot \\frac{2}{3} x^{\\frac{2}{3} - 1} = 3x^{-1/2} - \\frac{8}{3} x^{-1/3}$$',
            note: 'Hitung dengan teliti: $\\frac{1}{2} - 1 = -\\frac{1}{2}$ dan $\\frac{2}{3} - 1 = -\\frac{1}{3}$.'
          },
          {
            label: 'Langkah 3: Ubah kembali ke bentuk akar berpangkat positif',
            math: '$$f\'(x) = \\frac{3}{\\sqrt{x}} - \\frac{8}{3\\sqrt[3]{x}}$$',
            note: 'Pangkat negatif dipindahkan ke penyebut menjadi pangkat positif.'
          }
        ]
      },
      {
        title: 'Contoh 2 — Turunan Pecahan dengan Penyebut Tunggal',
        question: 'Tentukan $f\'(x)$ dari $f(x) = \\dfrac{2x^3 - 5x + 3}{x^2}$.',
        steps: [
          {
            label: 'Langkah 1: Pecah menjadi tiga suku dan sederhanakan pangkatnya',
            math: '$$f(x) = \\frac{2x^3}{x^2} - \\frac{5x}{x^2} + \\frac{3}{x^2} = 2x - 5x^{-1} + 3x^{-2}$$',
            note: 'Karena penyebutnya hanya satu suku ($x^2$), kita dapat membagi setiap suku pembilang.'
          },
          {
            label: 'Langkah 2: Turunkan suku demi suku',
            math: '$$f\'(x) = 2 - 5(-1)x^{-2} + 3(-2)x^{-3} = 2 + 5x^{-2} - 6x^{-3}$$',
            note: 'Hati-hati pada tanda: $-5 \\cdot (-1) = +5$ dan $+3 \\cdot (-2) = -6$.'
          },
          {
            label: 'Langkah 3: Tulis dalam pangkat positif',
            math: '$$f\'(x) = 2 + \\frac{5}{x^2} - \\frac{6}{x^3}$$',
            note: 'Bentuk ini lebih rapi dan mudah dibaca.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Menjabarkan Perkalian Aljabar Sebelum Menurunkan',
        question: 'Tentukan $y\'$ jika $y = (x + 2)\\sqrt{x}$.',
        steps: [
          {
            label: 'Langkah 1: Ubah $\\sqrt{x} = x^{1/2}$ lalu kalikan ke dalam kurung',
            math: '$$y = x \\cdot x^{1/2} + 2 \\cdot x^{1/2} = x^{3/2} + 2x^{1/2}$$',
            note: 'Jumlahkan pangkat saat mengalikan: $1 + \\frac{1}{2} = \\frac{3}{2}$.'
          },
          {
            label: 'Langkah 2: Terapkan aturan pangkat',
            math: '$$y\' = \\frac{3}{2} x^{\\frac{3}{2} - 1} + 2 \\cdot \\frac{1}{2} x^{\\frac{1}{2} - 1} = \\frac{3}{2} x^{1/2} + x^{-1/2}$$',
            note: 'Perhatikan bahwa $2 \\cdot \\frac{1}{2} = 1$.'
          },
          {
            label: 'Langkah 3: Nyatakan dalam bentuk akar',
            math: '$$y\' = \\frac{3}{2}\\sqrt{x} + \\frac{1}{\\sqrt{x}}$$',
            note: 'Kita juga bisa mengecek hasil ini nanti dengan aturan hasil kali di Bab 5!'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // BAB 5: ATURAN HASIL KALI DAN ATURAN HASIL BAGI
  // =========================================================================
  window.TurunanApp.chaptersContent[5] = {
    id: 5,
    title: 'Bab 5: Aturan Hasil Kali & Hasil Bagi',
    subtitle: 'Menurunkan perkalian u·v dan pembagian u/v dua fungsi',
    goals: [
      'Memahami mengapa turunan perkalian bukan sekadar $u\' \\cdot v\'$.',
      'Menerapkan aturan hasil kali $(u \\cdot v)\' = u\'v + uv\'$ dengan tepat.',
      'Menerapkan aturan hasil bagi $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ dan menyederhanakan hasilnya.'
    ],
    sections: [
      {
        heading: '5.1 Aturan Hasil Kali (Product Rule)',
        body: `
          <p>Bayangkan sebuah persegi panjang dengan panjang $u(x)$ dan lebar $v(x)$ yang keduanya bertambah seiring $x$. Luasnya adalah $L = u \\cdot v$. Saat $x$ berubah sedikit, luas bertambah di dua sisi sekaligus: tambahan dari perubahan panjang ($u' \\cdot v$) <em>ditambah</em> tambahan dari perubahan lebar ($u \\cdot v'$).</p>
          <p>Itulah sebabnya turunan perkalian dua fungsi adalah:</p>
          <div class="math-display-box">$$f(x) = u(x) \\cdot v(x) \\quad \\Longrightarrow \\quad f'(x) = u'(x)v(x) + u(x)v'(x)$$</div>
        `
      },
      {
        heading: '5.2 Aturan Hasil Bagi (Quotient Rule)',
        body: `
          <p>Untuk fungsi pecahan $\\frac{u(x)}{v(x)}$ di mana penyebutnya terdiri dari lebih dari satu suku (seperti $\\frac{3x - 1}{x + 2}$), kita tidak bisa memecah penyebutnya. Kita memakai <strong>Aturan Hasil Bagi</strong>:</p>
          <div class="math-display-box">$$f(x) = \\frac{u(x)}{v(x)} \\quad \\Longrightarrow \\quad f'(x) = \\frac{u'(x)v(x) - u(x)v'(x)}{[v(x)]^2}$$</div>
          <p>Perhatikan tanda <strong>kurang ($-$)</strong> di pembilang! Urutannya tidak boleh tertukar: selalu mulai dari <strong>turunan atas kali bawah</strong> ($u'v$), lalu <strong>dikurangi atas kali turunan bawah</strong> ($uv'$), lalu dibagi <strong>bawah kuadrat</strong> ($v^2$).</p>
        `
      }
    ],
    formulaBox: `
      <div class="math-display-box">
        $$\\text{Hasil Kali: } (u \\cdot v)' = u'v + uv'$$
        $$\\text{Hasil Bagi: } \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}, \\quad v \\neq 0$$
      </div>
      <p style="margin:0;"><strong>Kasus Khusus Rasional Linear:</strong> Untuk $f(x) = \\dfrac{ax + b}{cx + d}$, hasilnya selalu $f'(x) = \\dfrac{ad - bc}{(cx + d)^2}$.</p>
    `,
    tipsBox: `
      <ul>
        <li>Selalu tulis kotak persiapan kecil di kertas coretan sebelum memasukkan ke rumus: tulis <strong>$u = \\dots$, $u' = \\dots$, $v = \\dots$, $v' = \\dots$</strong>. Cara ini sangat mengurangi salah hitung!</li>
        <li>Pada aturan hasil bagi, <strong>biarkan penyebut tetap dalam bentuk $(v)^2$</strong> (tidak perlu dijabarkan) kecuali soal memintanya.</li>
      </ul>
    `,
    mistakesBox: `
      <ul>
        <li><strong>Tertukar urutan pengurangan di aturan hasil bagi:</strong> menulis $\\frac{uv' - u'v}{v^2}$ akan membuat tanda hasil akhirnya terbalik (plus jadi minus)!</li>
        <li><strong>Lupa tanda kurung setelah tanda minus:</strong> saat menghitung $u'v - uv'$, bungkus hasil $uv'$ dengan tanda kurung agar tanda negatif mengenai seluruh sukunya.</li>
        <li><strong>Mengira $(u \\cdot v)' = u' \\cdot v'$:</strong> ini adalah kesalahan paling populer! Contoh: $(x \\cdot x)' = (x^2)' = 2x$, sedangkan $1 \\cdot 1 = 1 \\neq 2x$.</li>
      </ul>
    `,
    embeddedViz: {
      mode: 'dual',
      preset: '(2*x + 1)/(x^2 + 1)',
      title: 'Visualisasi Fungsi Hasil Bagi f(x) = (2x+1)/(x²+1) dan Turunannya'
    },
    examples: [
      {
        title: 'Contoh 1 — Menerapkan Aturan Hasil Kali',
        question: 'Tentukan turunan pertama dari $f(x) = (2x + 3)(x^2 - 5)$ menggunakan aturan hasil kali.',
        steps: [
          {
            label: 'Langkah 1: Identifikasi $u, u\', v,$ dan $v\'$',
            math: '$$u = 2x + 3 \\Rightarrow u\' = 2, \\qquad v = x^2 - 5 \\Rightarrow v\' = 2x$$',
            note: 'Tuliskan masing-masing fungsi beserta turunannya.'
          },
          {
            label: 'Langkah 2: Masukkan ke rumus $f\'(x) = u\'v + uv\'$',
            math: '$$f\'(x) = 2(x^2 - 5) + (2x + 3)(2x)$$',
            note: 'Substitusikan dengan hati-hati memakai tanda kurung.'
          },
          {
            label: 'Langkah 3: Jabarkan dan gabungkan suku sejenis',
            math: '$$f\'(x) = (2x^2 - 10) + (4x^2 + 6x) = 6x^2 + 6x - 10$$',
            note: 'Jadi, $f\'(x) = 6x^2 + 6x - 10$. (Kamu bisa cek dengan menjabarkan $f(x)$ dulu: $2x^3 + 3x^2 - 10x - 15$, turunannya persis sama!)'
          }
        ]
      },
      {
        title: 'Contoh 2 — Menerapkan Aturan Hasil Bagi',
        question: 'Tentukan turunan pertama dari $f(x) = \\dfrac{3x - 1}{x + 2}$ ($x \\neq -2$).',
        steps: [
          {
            label: 'Langkah 1: Identifikasi pembilang ($u$) dan penyebut ($v$)',
            math: '$$u = 3x - 1 \\Rightarrow u\' = 3, \\qquad v = x + 2 \\Rightarrow v\' = 1$$',
            note: 'Pastikan $u$ adalah bagian atas dan $v$ adalah bagian bawah.'
          },
          {
            label: 'Langkah 2: Masukkan ke rumus $\\dfrac{u\'v - uv\'}{v^2}$',
            math: '$$f\'(x) = \\frac{3(x + 2) - (3x - 1)(1)}{(x + 2)^2}$$',
            note: 'Perhatikan tanda kurung pada $(3x - 1)$ setelah tanda minus.'
          },
          {
            label: 'Langkah 3: Sederhanakan pembilang',
            math: '$$f\'(x) = \\frac{3x + 6 - 3x + 1}{(x + 2)^2} = \\frac{7}{(x + 2)^2}$$',
            note: 'Suku $3x$ dan $-3x$ saling habis, menyisakan $6 + 1 = 7$. Penyebut dibiarkan dalam bentuk kuadrat.'
          }
        ]
      },
      {
        title: 'Contoh 3 — Menentukan Nilai Turunan Hasil Bagi di Satu Titik',
        question: 'Diketahui $g(x) = \\dfrac{x^2 + 1}{2x - 1}$. Tentukan nilai $g\'(1)$.',
        steps: [
          {
            label: 'Langkah 1: Tentukan $u, u\', v,$ dan $v\'$',
            math: '$$u = x^2 + 1 \\Rightarrow u\' = 2x, \\qquad v = 2x - 1 \\Rightarrow v\' = 2$$',
            note: 'Turunkan masing-masing bagian terhadap $x$.'
          },
          {
            label: 'Langkah 2: Hitung $g\'(x)$ dengan aturan hasil bagi',
            math: '$$g\'(x) = \\frac{(2x)(2x - 1) - (x^2 + 1)(2)}{(2x - 1)^2} = \\frac{4x^2 - 2x - 2x^2 - 2}{(2x - 1)^2} = \\frac{2x^2 - 2x - 2}{(2x - 1)^2}$$',
            note: 'Jabarkan pembilang lalu gabungkan $4x^2 - 2x^2 = 2x^2$.'
          },
          {
            label: 'Langkah 3: Substitusikan $x = 1$',
            math: '$$g\'(1) = \\frac{2(1)^2 - 2(1) - 2}{(2(1) - 1)^2} = \\frac{2 - 2 - 2}{1^2} = -2$$',
            note: 'Tip cepat: kamu juga bisa langsung substitusi $x = 1$ ke $u, u\', v, v\'$ setelah Langkah 1 ($u=2, u\'=2, v=1, v\'=2$), lalu hitung $\\frac{2(1)-2(2)}{1^2} = -2$!'
          }
        ]
      }
    ]
  };
})();
